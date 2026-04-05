import { z } from 'zod';

export const CONTACT_SERVICE_VALUES = [
  'civil',
  'structure',
  'water',
  'traffic',
  'environment',
  'supervision',
  'etc',
] as const;

export type ContactService = (typeof CONTACT_SERVICE_VALUES)[number];

export const CONTACT_SERVICE_LABELS: Record<ContactService, string> = {
  civil: '토목설계',
  structure: '구조설계',
  water: '상하수도',
  traffic: '교통 & 도로',
  environment: '환경영향평가',
  supervision: '감리 & 안전진단',
  etc: '기타',
};

export const MAX_CONTACT_ATTACHMENT_BYTES = 10 * 1024 * 1024;

export const ACCEPTED_CONTACT_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/x-hwp',
  'application/haansofthwp',
  'application/zip',
  'application/x-zip-compressed',
  'image/jpeg',
  'image/jpg',
  'image/png',
] as const;

const ACCEPTED_CONTACT_EXT = /\.(pdf|doc|docx|hwp|zip|jpe?g|png)$/i;

export function isAcceptedContactFile(file: File): boolean {
  if ((ACCEPTED_CONTACT_MIME_TYPES as readonly string[]).includes(file.type)) return true;
  return ACCEPTED_CONTACT_EXT.test(file.name);
}

/** 기획서와 동일: 휴대폰 번호 형식 (하이픈 생략 가능) */
const CONTACT_PHONE_REGEX = /^01[0-9]-?[0-9]{3,4}-?[0-9]{4}$/;

export const contactFormSchema = z.object({
  name: z
    .string()
    .min(2, '이름은 2자 이상 입력해주세요')
    .max(50, '이름은 50자 이하로 입력해주세요'),

  phone: z.string().regex(CONTACT_PHONE_REGEX, '올바른 전화번호 형식이 아닙니다'),

  company: z.string().max(100, '회사명은 100자 이하로 입력해주세요'),

  service: z
    .string()
    .min(1, '서비스를 선택해주세요')
    .pipe(z.enum(CONTACT_SERVICE_VALUES)),

  message: z
    .string()
    .min(10, '문의 내용은 10자 이상 입력해주세요')
    .max(2000, '문의 내용은 2000자 이하로 입력해주세요'),

  attachment: z
    .custom<File | undefined>(
      (v) => v === undefined || (typeof File !== 'undefined' && v instanceof File),
      '올바른 파일이 아닙니다',
    )
    .optional()
    .refine((file) => !file || file.size <= MAX_CONTACT_ATTACHMENT_BYTES, '파일 크기는 10MB 이하여야 합니다')
    .refine((file) => !file || isAcceptedContactFile(file), '지원하지 않는 파일 형식입니다'),

  privacy: z.boolean().refine((val) => val === true, '개인정보 수집 및 이용에 동의해주세요'),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;
export type ContactFormInput = z.input<typeof contactFormSchema>;
