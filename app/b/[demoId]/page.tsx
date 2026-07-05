import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demoIds, getDemoDefinition, loadDemoModule } from "@/demos/registry";

export const dynamicParams = false;

interface DemoPageProps {
  params: Promise<{ demoId: string }>;
}

export function generateStaticParams() {
  return demoIds.map((demoId) => ({ demoId }));
}

export async function generateMetadata({ params }: DemoPageProps): Promise<Metadata> {
  const { demoId } = await params;
  const definition = getDemoDefinition(demoId);

  if (!definition) {
    return { title: "Unknown demo · Topology Lab" };
  }

  return {
    title: `${definition.meta.title.en} · Topology Lab`,
    description: definition.meta.oneSentenceIntuition
  };
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { demoId } = await params;
  const demoModule = await loadDemoModule(demoId);

  if (!demoModule) {
    notFound();
  }

  const DemoComponent = demoModule.default;
  return <DemoComponent definition={demoModule.definition} />;
}
