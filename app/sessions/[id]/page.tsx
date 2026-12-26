import { SessionPageClient } from '@/features/explanation/components/SessionPageClient';

export const dynamic = 'force-dynamic';

export default async function SessionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <SessionPageClient sessionId={id} />;
}
