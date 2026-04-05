import { redirect } from 'next/navigation';

type Props = { params: { slug: string } };

export default function LegacyPortfolioSlugPage({ params }: Props) {
  redirect(`/projects/${params.slug}`);
}
