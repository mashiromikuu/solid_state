"use client";

import { DemoShell } from "@/components/layout/DemoShell";
import type { DemoComponentProps } from "./schema";

export default function PlaceholderDemo({ definition }: DemoComponentProps) {
  return <DemoShell definition={definition} variant="placeholder" />;
}
