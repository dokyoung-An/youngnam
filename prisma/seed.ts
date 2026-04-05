import type { Prisma } from '@prisma/client';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.newsPost.deleteMany();

  await prisma.newsPost.createMany({
    data: [
      {
        id: 'n1',
        category: 'news',
        title: '스마트 교통 인프라 확충 방안 발표',
        summary: '국토부, 디지털 교통체계 로드맵을 공개했습니다.',
        content:
          '<p>국토교통부는 스마트 교통 인프라 확충을 위한 중장기 로드맵을 발표했습니다. 도시 교통 데이터 연계와 취약 구간 개선이 핵심 과제로 제시되었습니다.</p>',
        source: '국토교통부',
        sourceUrl: 'https://www.molit.go.kr',
        thumbnail:
          'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80',
        views: 1280,
        isNotice: false,
        isPinned: true,
        publishedAt: new Date('2026-03-15'),
        crawlSource: 'MOLIT',
        externalId: 'demo-molit-1',
      },
      {
        id: 'n2',
        category: 'notice',
        title: '2026년 상반기 안전관리 우수사업장 선정',
        summary: '본사 현장 중 우수 안전관리 사례가 선정되었습니다.',
        content:
          '<p>영남엔지니어링은 상반기 안전관리 평가에서 우수사업장으로 선정되었습니다. 현장 전 직원의 노력에 감사드립니다.</p>',
        source: '영남엔지니어링',
        thumbnail:
          'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80',
        views: 542,
        isNotice: true,
        isPinned: true,
        publishedAt: new Date('2026-03-02'),
      },
      {
        id: 'n3',
        category: 'news',
        title: '친환경 콘크리트 적용 기술 동향',
        summary: '저탄소 자재와 유지관리 최적화 사례를 정리했습니다.',
        content:
          '<p>친환경 콘크리트와 재활용 골재 활용 사례를 중심으로 국내외 기술 동향을 정리했습니다.</p>',
        source: '영남엔지니어링',
        thumbnail:
          'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=800&q=80',
        views: 890,
        publishedAt: new Date('2026-02-20'),
      },
    ],
  });

  const extra: Prisma.NewsPostCreateInput[] = [];
  const base = new Date('2026-04-01T10:00:00.000Z');
  for (let i = 4; i <= 22; i++) {
    const d = new Date(base);
    d.setDate(d.getDate() - i);
    extra.push({
      category: i % 5 === 0 ? 'notice' : 'news',
      title:
        i % 5 === 0
          ? `[공지] 시스템 점검 안내 (${i}차)`
          : `건설 업계 주간 브리핑 #${i} — 인프라 투자 동향`,
      summary: '요약 문구입니다.',
      content: `<p>본문 예시입니다. 항목 #${i}에 대한 상세 내용입니다.</p>`,
      source: i % 3 === 0 ? '국토교통부' : '영남엔지니어링',
      sourceUrl: i % 3 === 0 ? 'https://www.molit.go.kr' : undefined,
      views: 100 + i * 17,
      isNotice: i % 5 === 0,
      isPinned: i === 10,
      publishedAt: d,
    });
  }

  for (const data of extra) {
    await prisma.newsPost.create({ data });
  }

  console.log(`Seeded ${3 + extra.length} news posts`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
