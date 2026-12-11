import type { Metadata } from "next";
import { LabsPage } from "@/components/labs/LabsPage";

export const metadata: Metadata = {
  title: "QUB AI Labs | Experiments in Engineering",
  description: "Explore QUB AI Labs: practical experiments in software engineering, intelligent systems and cloud infrastructure.",
  alternates: { canonical: "/labs" },
};

export default function LabsRoute() {
  return <LabsPage />;
}
