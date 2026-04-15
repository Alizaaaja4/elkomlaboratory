import type { Metadata } from "next";
import AgendaCategoryPage from "@/components/AgendaCategoryPage";
import { Building2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Company Visit — Elkom Lab",
  description: "Kunjungan ke perusahaan teknologi dan industri bersama Rangers Elkom Lab.",
};

export default function CompanyVisitPage() {
  return (
    <AgendaCategoryPage
      category="company_visit"
      categoryLabel="Company Visit"
      categoryColor="#2563eb"
      badgeClass="badge-lpwan"
      description="Kegiatan kunjungan ke perusahaan teknologi dan industri untuk memperluas wawasan dan jaringan profesional."
      icon={<Building2 size={12} />}
    />
  );
}
