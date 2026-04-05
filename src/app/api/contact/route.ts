import { NextResponse, type NextRequest } from 'next/server';
import nodemailer from 'nodemailer';
import { ZodError } from 'zod';
import { CONTACT_SERVICE_LABELS, contactFormSchema } from '@/lib/validation';

export const runtime = 'nodejs';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.error('contact API: SMTP 환경 변수가 설정되지 않았습니다.');
      return NextResponse.json(
        {
          success: false,
          message: '메일 서버가 설정되지 않았습니다. 관리자에게 문의해 주세요.',
        },
        { status: 503 },
      );
    }

    const formData = await request.formData();

    const rawFile = formData.get('attachment');
    const file =
      rawFile instanceof File && rawFile.size > 0 ? rawFile : undefined;

    const body = {
      name: formData.get('name')?.toString() ?? '',
      phone: formData.get('phone')?.toString() ?? '',
      company: formData.get('company')?.toString() ?? '',
      service: formData.get('service')?.toString() ?? '',
      message: formData.get('message')?.toString() ?? '',
      privacy: formData.get('privacy') === 'true',
      attachment: file,
    };

    const validated = contactFormSchema.parse(body);

    const toAddress = process.env.CONTACT_EMAIL ?? process.env.SMTP_USER;
    if (!toAddress) {
      return NextResponse.json(
        { success: false, message: '수신 메일이 설정되지 않았습니다.' },
        { status: 503 },
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const serviceLabel = CONTACT_SERVICE_LABELS[validated.service];
    const companyLine = validated.company.trim() ? validated.company.trim() : '-';

    const mailOptions: nodemailer.SendMailOptions = {
      from: process.env.SMTP_FROM ?? process.env.SMTP_USER,
      to: toAddress,
      subject: `[문의] ${serviceLabel} - ${validated.name}`,
      html: `
        <h2>새로운 프로젝트 문의</h2>
        <table style="border-collapse: collapse; width: 100%;">
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">성함</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(validated.name)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">연락처</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(validated.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">회사명</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(companyLine)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">서비스</td>
            <td style="padding: 10px; border: 1px solid #ddd;">${escapeHtml(serviceLabel)}</td>
          </tr>
          <tr>
            <td style="padding: 10px; border: 1px solid #ddd; font-weight: bold;">문의 내용</td>
            <td style="padding: 10px; border: 1px solid #ddd; white-space: pre-wrap;">${escapeHtml(validated.message)}</td>
          </tr>
        </table>
        <p style="margin-top: 20px; color: #666;">
          접수 시간: ${escapeHtml(new Date().toLocaleString('ko-KR'))}
        </p>
      `,
      attachments: file
        ? [
            {
              filename: file.name,
              content: Buffer.from(await file.arrayBuffer()),
            },
          ]
        : [],
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({
      success: true,
      message: '문의가 접수되었습니다',
    });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: '입력 값을 확인해 주세요.',
          errors: error.flatten().fieldErrors,
        },
        { status: 400 },
      );
    }

    console.error('Contact form error:', error);
    return NextResponse.json(
      {
        success: false,
        message: '문의 전송에 실패했습니다',
      },
      { status: 500 },
    );
  }
}
