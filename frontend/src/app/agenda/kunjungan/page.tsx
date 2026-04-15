import type { Metadata } from "next";
import AgendaCategoryPage from "@/components/AgendaCategoryPage";
import { MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "Kunjungan — Elkom Lab",
  description: "Agenda kunjungan dan studi lapangan Elkom Lab ke berbagai institusi dan lembaga riset.",
};

export default function KunjunganPage() {
  return (
    <AgendaCategoryPage
      category="kunjungan"
      categoryLabel="Kunjungan"
      categoryColor="#059669"
      badgeClass="badge-meta-bio"
      description="Agenda kunjungan dan studi lapangan ke berbagai institusi, lembaga riset, dan kampus lainnya."
      icon={<MapPin size={12} />}
    />
  );
}
