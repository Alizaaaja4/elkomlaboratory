import type { Metadata } from "next";
import AgendaCategoryPage from "@/components/AgendaCategoryPage";
import { UserCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Recruitment Elkom Lab",
  description: "Pendaftaran recruitment Rangers Elkom Lab — bergabunglah sebagai asisten praktikum atau asisten riset.",
};

export default function RecruitmentPage() {
  return (
    <AgendaCategoryPage
      category="recruitment"
      categoryLabel="Recruitment"
      categoryColor="#8B1010"
      badgeClass="badge-brand"
      description="Daftar kegiatan recruitment Rangers Elkom Lab. Bergabunglah sebagai Asisten Praktikum atau Asisten Riset."
      icon={<UserCheck size={12} />}
    />
  );
}
