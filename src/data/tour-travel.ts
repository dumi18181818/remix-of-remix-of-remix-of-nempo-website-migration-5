import { NEMPO_CONSULT_URL } from "@/lib/contact";

export const tourTravel = {
  title: "Tour and Travel",
  description: "Rencanakan perjalanan bersama Nempo. Dari liburan bersama keluarga sampai perjalanan komunitas dan gathering tim.",
  status: "Konsultasi perjalanan",
  servicesTitle: "Perjalanan sesuai kebutuhanmu",
  services: [
    { title: "Private Trip", description: "Rencana perjalanan untuk keluarga atau sahabat, dengan tujuan dan waktu yang dibicarakan bersama." },
    { title: "Group Trip", description: "Perjalanan rombongan sekolah, komunitas, atau organisasi dengan susunan kegiatan sesuai kebutuhan." },
    { title: "Gathering & Outbound", description: "Diskusikan perjalanan tim, kebersamaan perusahaan, dan pilihan kegiatan di luar ruang." },
    { title: "Custom Trip", description: "Punya tujuan sendiri? Ceritakan ide perjalananmu dan konsultasikan rutenya bersama tim Nempo." },
  ],
  note: "Tujuan, jadwal, fasilitas, ketersediaan, dan biaya dikonfirmasi bersama tim Nempo sebelum pemesanan. Belum ada jadwal keberangkatan atau harga paket tetap.",
  consultationTitle: "Mau pergi ke mana?",
  consultationDescription: "Ceritakan tujuan, jumlah peserta, dan rencana waktumu.",
  button: "Konsultasi via WhatsApp",
};

export function tourTravelConsultUrl(service: string, destination: string, participants: string, date: string, notes: string) {
  const url = new URL(NEMPO_CONSULT_URL);
  url.searchParams.set("text", [
    "Halo Nempo, saya ingin konsultasi Tour and Travel.",
    `Jenis perjalanan: ${service}`,
    `Tujuan: ${destination.trim() || "Ingin diskusi"}`,
    `Jumlah peserta: ${participants.trim() || "Belum ditentukan"}`,
    `Rencana tanggal: ${date || "Fleksibel"}`,
    notes.trim() ? `Catatan: ${notes.trim()}` : "",
    "Mohon informasi rencana perjalanan, fasilitas, ketersediaan, dan perkiraan biayanya.",
  ].filter(Boolean).join("\n"));
  return url.toString();
}