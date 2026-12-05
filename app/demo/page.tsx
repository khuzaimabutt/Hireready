import type { Metadata } from "next";
import DemoWorkspace from "@/components/demo-workspace";

export const metadata: Metadata = {
  title: "Demo workspace",
  description: "Edit a sample resume, score it and export it. No account needed.",
};

export default function DemoPage() {
  return <DemoWorkspace />;
}
