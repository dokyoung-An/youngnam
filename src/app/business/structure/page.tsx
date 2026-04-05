import type { Metadata } from 'next';
import { CategoryTabs } from '@/components/business/CategoryTabs';
import { ServiceIntro } from '@/components/business/ServiceIntro';
import { RelatedProjects } from '@/components/business/RelatedProjects';
import { businessPageData } from '@/lib/business-content';

const d = businessPageData.structure;

export const metadata: Metadata = {
  title: '구조설계',
  description: d.description[0],
};

export default function StructureBusinessPage() {
  return (
    <>
      <CategoryTabs />
      <ServiceIntro
        title={d.title}
        subtitle={d.subtitle}
        description={d.description}
        features={d.features}
        image={d.image}
        imageHint={d.imageHint}
        accent={d.accent}
        imageRight
        moreHref="/projects"
      />
      <RelatedProjects categoryId="structure" />
    </>
  );
}
