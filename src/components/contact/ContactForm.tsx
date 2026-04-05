'use client';

import { useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, Phone, Send, Upload } from 'lucide-react';
import Link from 'next/link';
import {
  contactFormSchema,
  type ContactFormData,
  type ContactFormInput,
} from '@/lib/validation';
import { companyInfo } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function ContactForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [fileLabel, setFileLabel] = useState('파일 선택');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormInput, unknown, ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      phone: '',
      company: '',
      service: '',
      message: '',
      privacy: false,
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(null);
    try {
      const formData = new FormData();
      formData.append('name', data.name);
      formData.append('phone', data.phone);
      formData.append('company', data.company ?? '');
      formData.append('service', data.service);
      formData.append('message', data.message);
      formData.append('privacy', data.privacy ? 'true' : 'false');

      if (data.attachment instanceof File) {
        formData.append('attachment', data.attachment);
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      const payload = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok) {
        throw new Error(payload.message || '문의 전송에 실패했습니다');
      }

      window.alert('문의가 성공적으로 접수되었습니다.\n빠른 시일 내에 연락드리겠습니다.');
      reset({
        name: '',
        phone: '',
        company: '',
        service: '',
        message: '',
        privacy: false,
      });
      setValue('attachment', undefined);
      setFileLabel('파일 선택');
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e) {
      console.error(e);
      const msg = e instanceof Error ? e.message : '문의 전송 중 오류가 발생했습니다.';
      setSubmitError(msg);
      window.alert(`${msg}\n다시 시도해주세요.`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-2xl bg-white p-8 shadow-xl"
      noValidate
    >
      <div className="mb-6">
        <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-gray-700">
          성함 <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          placeholder="홍길동"
          className={cn(
            'w-full rounded-lg border border-gray-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-primary-500',
            errors.name && 'border-red-400 focus:ring-red-400',
          )}
          {...register('name')}
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
      </div>

      <div className="mb-6">
        <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-gray-700">
          연락처 <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          autoComplete="tel"
          placeholder="010-1234-5678"
          className={cn(
            'w-full rounded-lg border border-gray-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-primary-500',
            errors.phone && 'border-red-400 focus:ring-red-400',
          )}
          {...register('phone')}
        />
        {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone.message}</p>}
      </div>

      <div className="mb-6">
        <label htmlFor="contact-company" className="mb-2 block text-sm font-medium text-gray-700">
          회사명
        </label>
        <input
          id="contact-company"
          type="text"
          autoComplete="organization"
          placeholder="(주)영남엔지니어링"
          className={cn(
            'w-full rounded-lg border border-gray-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-primary-500',
            errors.company && 'border-red-400 focus:ring-red-400',
          )}
          {...register('company')}
        />
        {errors.company && <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>}
      </div>

      <div className="mb-6">
        <label htmlFor="contact-service" className="mb-2 block text-sm font-medium text-gray-700">
          서비스 <span className="text-red-500">*</span>
        </label>
        <select
          id="contact-service"
          className={cn(
            'w-full appearance-none rounded-lg border border-gray-300 bg-white px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-primary-500',
            errors.service && 'border-red-400 focus:ring-red-400',
          )}
          {...register('service')}
        >
          <option value="">선택해주세요</option>
          <option value="civil">토목설계</option>
          <option value="structure">구조설계</option>
          <option value="water">상하수도</option>
          <option value="traffic">교통 & 도로</option>
          <option value="environment">환경영향평가</option>
          <option value="supervision">감리 & 안전진단</option>
          <option value="etc">기타</option>
        </select>
        {errors.service && <p className="mt-1 text-sm text-red-600">{errors.service.message}</p>}
      </div>

      <div className="mb-6">
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-gray-700">
          문의 내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          placeholder="프로젝트에 대해 상세히 설명해주세요"
          className={cn(
            'w-full resize-none rounded-lg border border-gray-300 px-4 py-3 transition-all focus:border-transparent focus:ring-2 focus:ring-primary-500',
            errors.message && 'border-red-400 focus:ring-red-400',
          )}
          {...register('message')}
        />
        {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
      </div>

      <div className="mb-6">
        <span className="mb-2 block text-sm font-medium text-gray-700">
          첨부파일 <span className="text-gray-400">(10MB 이하)</span>
        </span>
        <div className="relative">
          <input
            ref={fileInputRef}
            id="contact-file-upload"
            type="file"
            accept=".pdf,.doc,.docx,.hwp,.zip,.jpg,.jpeg,.png"
            className="sr-only"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setValue('attachment', file, { shouldValidate: true });
                setFileLabel(file.name);
              } else {
                setValue('attachment', undefined, { shouldValidate: true });
                setFileLabel('파일 선택');
              }
            }}
          />
          <label
            htmlFor="contact-file-upload"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-gray-300 px-4 py-3 transition-colors hover:border-primary-500"
          >
            <Upload className="h-5 w-5 text-gray-400" aria-hidden />
            <span className="truncate text-gray-600">{fileLabel}</span>
          </label>
        </div>
        <p className="mt-2 text-xs text-gray-500">
          허용 파일: PDF, DOC, DOCX, HWP, ZIP, JPG, PNG (최대 10MB)
        </p>
        {errors.attachment && (
          <p className="mt-1 text-sm text-red-600">{errors.attachment.message as string}</p>
        )}
      </div>

      <div className="mb-6">
        <label className="flex cursor-pointer items-start gap-2">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
            {...register('privacy')}
          />
          <span className="text-sm text-gray-600">
            <span className="text-red-500">*</span> 개인정보 수집 및 이용에 동의합니다{' '}
            <Link href="/privacy" className="text-primary-600 underline" target="_blank" rel="noopener noreferrer">
              (자세히 보기)
            </Link>
          </span>
        </label>
        {errors.privacy && <p className="mt-1 text-sm text-red-600">{errors.privacy.message}</p>}
      </div>

      {submitError && (
        <p className="mb-4 text-center text-sm text-red-600" role="alert">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-4 font-bold text-white shadow-lg transition-colors hover:bg-primary-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <span
              className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent"
              aria-hidden
            />
            <span>전송 중...</span>
          </>
        ) : (
          <>
            <Send className="h-5 w-5" aria-hidden />
            <span>문의하기</span>
          </>
        )}
      </button>

      <div className="mt-6 rounded-xl bg-primary-50 p-6 lg:hidden">
        <h3 className="mb-3 font-bold">빠른 상담이 필요하신가요?</h3>
        <div className="space-y-2">
          <a
            href={`tel:${companyInfo.tel.replace(/-/g, '')}`}
            className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden />
            <span>{companyInfo.tel}</span>
          </a>
          <a
            href={`mailto:${companyInfo.email}`}
            className="flex items-center gap-2 text-gray-700 hover:text-primary-600"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden />
            <span>{companyInfo.email}</span>
          </a>
        </div>
      </div>
    </form>
  );
}
