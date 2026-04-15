import type { Metadata } from "next";
import AgendaCategoryPage from "@/components/AgendaCategoryPage";
import { BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Study Group — Elkom Lab",
  description: "Kegiatan Study Group Elkom Lab untuk belajar bersama, diskusi teknis, dan berbagi ilmu.",
};

export default function StudyGroupPage() {
  return (
    <AgendaCategoryPage
      category="study_group"
      categoryLabel="Study Group"
      categoryColor="#7c3aed"
      badgeClass="badge-meta-auto"
      description="Kegiatan belajar bersama, diskusi teknis, dan berbagi ilmu dalam kelompok belajar Elkom Lab."
      icon={<BookOpen size={12} />}
    />
  );
}
