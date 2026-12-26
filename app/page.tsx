import { HomePreviewClient } from "@/components/sections/HomePreviewClient";
import { getPropertyRepository } from "@/lib/crm";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const repository = getPropertyRepository();
  const [featured, allResult] = await Promise.all([
    repository.getFeatured(3),
    repository.list(),
  ]);

  return (
    <HomePreviewClient featured={featured} allProperties={allResult.items} />
  );
}
