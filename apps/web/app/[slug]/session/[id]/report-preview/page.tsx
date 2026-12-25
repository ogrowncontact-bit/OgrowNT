import { redirect } from "next/navigation";

/** Old preview step. The free result now shows real openings of the report, so this only keeps old links working. */
export default async function ReportPreviewPage({ params }: { params: Promise<{ slug: string; id: string }> }) {
  const { slug, id } = await params;
  redirect(`/${slug}/session/${id}/result`);
}
