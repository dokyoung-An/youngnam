import {
  Building2,
  Droplets,
  Layers,
  type LucideIcon,
  Route,
  ShieldCheck,
  Trees,
} from 'lucide-react';
import { companyInfo } from '@/lib/constants';

/** CTA 좌측 서비스 아이콘 (기획서 `services` 데이터) */
export const contactCtaServices: { id: string; label: string; icon: LucideIcon }[] = [
  { id: 'civil', label: '토목설계', icon: Layers },
  { id: 'structure', label: '구조설계', icon: Building2 },
  { id: 'water', label: '상하수도', icon: Droplets },
  { id: 'traffic', label: '교통·도로', icon: Route },
  { id: 'environment', label: '환경평가', icon: Trees },
  { id: 'supervision', label: '감리진단', icon: ShieldCheck },
];

export function contactMapEmbedSrc(): string {
  const { lat, lng } = companyInfo.coordinates;
  return `https://maps.google.com/maps?q=${lat}%2C${lng}&z=16&hl=ko&output=embed`;
}

export const contactKakao = {
  /** 카카오톡 채널 URL — 운영 시 `NEXT_PUBLIC_KAKAO_CHANNEL_URL` 로 교체 */
  channelUrl: process.env.NEXT_PUBLIC_KAKAO_CHANNEL_URL ?? 'http://pf.kakao.com/_example',
  displayName: '@영남엔지니어링',
} as const;
