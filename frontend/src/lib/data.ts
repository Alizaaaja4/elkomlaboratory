// ===== MOCK DATA - Replace with Supabase queries after setup =====

export const SITE_INFO = {
  name: "Laboratorium Elektronika Komunikasi",
  shortName: "Elkom Lab",
  tagline: "Amplify The Future",
  tagline2: "#RANGERS",
  description:
    "Official Account of Electronic Communication Laboratory — Jurusan Teknik Telekomunikasi",
  location: "TULT 11.02",
  email: "elkomofficial@gmail.com",
  instagram: "https://www.instagram.com/elkomlaboratory/",
  instagram_handle: "@elkomlaboratory",
  line: "@eyk2054v",
  youtube: "https://www.youtube.com/@elkomlaboratory",
  youtube_handle: "@elkomlaboratory",
};

export type ResearchFocus = "lpwan" | "metasurface_biomedical" | "metasurface_automotive" | null;
export type MemberRole = 
  | "koor" | "wakil_koor" | "sekretaris" | "bendahara" 
  | "divisi_sdm" | "divisi_alat" | "divisi_admin" 
  | "divisi_praktikum" | "divisi_kreatif" | "anggota" 
  | "graduate_research_assistant";

// ===== COLLABORATIONS =====
export interface Collaboration {
  id: string;
  lab_name: string;
  full_name: string;
  description: string;
  focus: string[];
}
export const COLLABORATIONS: Collaboration[] = [
  { id: "1", lab_name: "Lab Dastran", full_name: "Dasar Transmisi", description: "", focus: [] },
  { id: "2", lab_name: "Lab Antena", full_name: "Antena Propagasi", description: "", focus: [] },
  { id: "3", lab_name: "PT Telkom Indonesia", full_name: "Telkom R&D", description: "", focus: [] },
  { id: "4", lab_name: "BRIN", full_name: "Badan Riset", description: "", focus: [] },
  { id: "5", lab_name: "Huawei", full_name: "Huawei Tech", description: "", focus: [] },
  { id: "6", lab_name: "Ericsson", full_name: "Ericsson Network", description: "", focus: [] }
];

export interface Supervisor {
  id: string;
  name: string;
  title: string;
  expertise: string[];
  email: string;
  division_focus: "riset" | "praktikum";
}

export interface Member {
  id: string;
  name: string;
  nim: string;
  role: MemberRole;
  division: "praktikum" | "riset";
  research_focus: ResearchFocus;
  batch_year: number;
  degree: "S1" | "S2";
  email: string;
}

export const SUPERVISORS: Supervisor[] = [
  { id: "1", name: "Dr. Ir. Ahmad Mukhlis, M.T.", title: "Pembina Riset", expertise: ["Wireless", "LPWAN"], email: "a.mukhlis@telkom.ac.id", division_focus: "riset" },
  { id: "2", name: "Dr. Eng. Siti Rahayu, M.T.", title: "Pembina Praktikum", expertise: ["Antenna"], email: "s.rahayu@telkom.ac.id", division_focus: "praktikum" },
];

export const MEMBERS: Member[] = [
  // --- RISET (16 Members) ---
  { id: "r0", name: "Raden Mas (S2)", nim: "210121000", role: "graduate_research_assistant", division: "riset", research_focus: "lpwan", batch_year: 2021, degree: "S2", email: "radenm@student.telkom.ac.id" },
  
  { id: "r1", name: "Rizky Firmansyah", nim: "110121001", role: "koor", division: "riset", research_focus: "lpwan", batch_year: 2021, degree: "S1", email: "rizky@student.telkom.ac.id" },
  { id: "r2", name: "Aditya Prasetyo", nim: "110121002", role: "wakil_koor", division: "riset", research_focus: "metasurface_biomedical", batch_year: 2021, degree: "S1", email: "aditya@student.telkom.ac.id" },
  
  { id: "r3", name: "Salsa Nabila", nim: "110122003", role: "sekretaris", division: "riset", research_focus: "metasurface_automotive", batch_year: 2022, degree: "S1", email: "salsa@student.telkom.ac.id" },
  { id: "r4", name: "Farah Nurfadilah", nim: "110121004", role: "bendahara", division: "riset", research_focus: "lpwan", batch_year: 2021, degree: "S1", email: "farah@student.telkom.ac.id" },
  
  { id: "r5", name: "Bima Satria", nim: "110121005", role: "divisi_sdm", division: "riset", research_focus: "metasurface_automotive", batch_year: 2021, degree: "S1", email: "bima@student.telkom.ac.id" },
  { id: "r6", name: "Rayhan Alfariz", nim: "110122006", role: "divisi_sdm", division: "riset", research_focus: "lpwan", batch_year: 2022, degree: "S1", email: "rayhan@student.telkom.ac.id" },
  { id: "r7", name: "Hendra Wijaya", nim: "110123007", role: "divisi_sdm", division: "riset", research_focus: "metasurface_biomedical", batch_year: 2023, degree: "S1", email: "hendra@student.telkom.ac.id" },
  
  { id: "r8", name: "Yoga Pratama", nim: "110123008", role: "divisi_alat", division: "riset", research_focus: "lpwan", batch_year: 2023, degree: "S1", email: "yoga@student.telkom.ac.id" },
  { id: "r9", name: "Siti Aminah", nim: "110123009", role: "divisi_alat", division: "riset", research_focus: "metasurface_biomedical", batch_year: 2023, degree: "S1", email: "siti@student.telkom.ac.id" },
  { id: "r10", name: "Indra Lesmana", nim: "110123010", role: "divisi_alat", division: "riset", research_focus: "metasurface_automotive", batch_year: 2023, degree: "S1", email: "indra@student.telkom.ac.id" },
  
  { id: "r11", name: "Celine Wijaya", nim: "110123011", role: "divisi_kreatif", division: "riset", research_focus: "lpwan", batch_year: 2023, degree: "S1", email: "celine@student.telkom.ac.id" },
  { id: "r12", name: "Dwi Wahyu", nim: "110124012", role: "divisi_kreatif", division: "riset", research_focus: "metasurface_biomedical", batch_year: 2024, degree: "S1", email: "dwi@student.telkom.ac.id" },
  
  { id: "r13", name: "Tania Putri", nim: "110124013", role: "divisi_alat", division: "riset", research_focus: "metasurface_automotive", batch_year: 2024, degree: "S1", email: "tania@student.telkom.ac.id" },
  { id: "r14", name: "Gilang Ramadan", nim: "110124014", role: "divisi_sdm", division: "riset", research_focus: "lpwan", batch_year: 2024, degree: "S1", email: "gilang@student.telkom.ac.id" },
  { id: "r15", name: "Wulan Dari", nim: "110124015", role: "divisi_kreatif", division: "riset", research_focus: "metasurface_biomedical", batch_year: 2024, degree: "S1", email: "wulan@student.telkom.ac.id" },

  // --- PRAKTIKUM (14 Members) ---
  { id: "p1", name: "Dinda Amalia", nim: "110122020", role: "koor", division: "praktikum", research_focus: null, batch_year: 2022, degree: "S1", email: "dinda@student.telkom.ac.id" },
  { id: "p2", name: "Galih Permana", nim: "110122021", role: "wakil_koor", division: "praktikum", research_focus: null, batch_year: 2022, degree: "S1", email: "galih@student.telkom.ac.id" },
  
  { id: "p3", name: "Hafiz Rahman", nim: "110123022", role: "divisi_admin", division: "praktikum", research_focus: null, batch_year: 2023, degree: "S1", email: "hafiz@student.telkom.ac.id" },
  { id: "p4", name: "Intan Pratiwi", nim: "110123023", role: "divisi_admin", division: "praktikum", research_focus: null, batch_year: 2023, degree: "S1", email: "intan@student.telkom.ac.id" },
  
  { id: "p5", name: "Tiara Putri", nim: "110123024", role: "divisi_sdm", division: "praktikum", research_focus: null, batch_year: 2023, degree: "S1", email: "tiara@student.telkom.ac.id" },
  { id: "p6", name: "Kevin Sanjaya", nim: "110123025", role: "divisi_sdm", division: "praktikum", research_focus: null, batch_year: 2023, degree: "S1", email: "kevin@student.telkom.ac.id" },
  
  { id: "p7", name: "Hafizan Riko", nim: "110123026", role: "divisi_kreatif", division: "praktikum", research_focus: null, batch_year: 2023, degree: "S1", email: "riko@student.telkom.ac.id" },
  { id: "p8", name: "Bagas Saputra", nim: "110124027", role: "divisi_kreatif", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "bagas@student.telkom.ac.id" },
  
  { id: "p9", name: "Vina Anjani", nim: "110124028", role: "divisi_alat", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "vina@student.telkom.ac.id" },
  { id: "p10", name: "Kiki Amalia", nim: "110124029", role: "divisi_alat", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "kiki@student.telkom.ac.id" },
  
  { id: "p11", name: "Rendi Pangalila", nim: "110124030", role: "divisi_praktikum", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "rendi@student.telkom.ac.id" },
  { id: "p12", name: "Ayu Astuti", nim: "110124031", role: "divisi_praktikum", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "ayu@student.telkom.ac.id" },
  { id: "p13", name: "Fajar Sidik", nim: "110124032", role: "divisi_praktikum", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "fajar@student.telkom.ac.id" },
  { id: "p14", name: "Mila Oktaviani", nim: "110124033", role: "divisi_praktikum", division: "praktikum", research_focus: null, batch_year: 2024, degree: "S1", email: "mila@student.telkom.ac.id" },
];

export const ACHIEVEMENTS: any[] = [];
export const PUBLICATIONS: any[] = [];
export const AGENDAS: any[] = [];
export const SCHEDULES: any[] = [];
export const MODULES: any[] = [];

export const STUDY_GROUP_SESSIONS: any[] = [];
export const RECRUITMENT_INFO: any[] = [];
