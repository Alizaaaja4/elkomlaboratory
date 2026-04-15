import type { Metadata } from "next";
import AgendaCategoryPage from "@/components/AgendaCategoryPage";
import { Presentation } from "lucide-react";

export const metadata: Metadata = {
  title: "Workshop — Elkom Lab",
  description: "Workshop dan pelatihan teknis yang diselenggarakan oleh Elkom Lab.",
};

export default function WorkshopPage() {
  return (
    <AgendaCategoryPage
      category="workshop"
      categoryLabel="Workshop"
      categoryColor="#d97706"
      badgeClass="badge-info"
      description="Workshop dan pelatihan teknis yang diselenggarakan Elkom Lab untuk meningkatkan kompetensi di bidang elektronika dan telekomunikasi."
      icon={<Presentation size={12} />}
    />
  );
}
