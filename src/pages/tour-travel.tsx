import { useState } from "react";
import { ArrowRight, Compass, MapPinned, MessageCircle, Route, Users } from "lucide-react";
import landscape from "@/assets/tour-travel-landscape.webp.asset.json";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { tourTravel, tourTravelConsultUrl } from "@/data/tour-travel";

const icons = [Compass, Users, MapPinned, Route];

export default function TourTravelPage() {
  const [service, setService] = useState(tourTravel.services[0]?.title ?? "");
  const [destination, setDestination] = useState("");
  const [participants, setParticipants] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const consult = (title: string) => {
    setService(title);
    document.getElementById("travel-konsultasi")?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  return <Layout>
    <main className="pc-page bg-background text-foreground">
      <section className="relative isolate min-h-[360px] overflow-hidden sm:min-h-[420px]">
        <img src={landscape.url} alt="Ilustrasi lanskap perkebunan teh dan pegunungan Jawa Barat" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 -z-10 bg-foreground/55" />
        <div className="mx-auto max-w-6xl px-5 py-12 text-primary-foreground sm:px-6 sm:py-16">
          <p className="text-xs font-bold tracking-wide">NEMPO · {tourTravel.status}</p>
          <h1 className="mt-4 text-4xl font-black leading-tight sm:text-5xl">{tourTravel.title}</h1>
          <p className="mt-4 max-w-xl text-base leading-7">{tourTravel.description}</p>
          <Button className="mt-6" onClick={() => consult(service)}><MessageCircle />Rencanakan perjalanan</Button>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-9 sm:px-6 sm:py-12">
        <h2 className="text-2xl font-bold">{tourTravel.servicesTitle}</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tourTravel.services.map((item, index) => {
            const Icon = icons[index] ?? Compass;
            return <article key={index} className="flex flex-col rounded-lg border border-border bg-card p-5 text-card-foreground">
              <Icon className="size-7 text-primary" />
              <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
              <p className="mb-5 mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <Button className="mt-auto justify-between" variant="outline" onClick={() => consult(item.title)}>Tanya perjalanan<ArrowRight /></Button>
            </article>;
          })}
        </div>
        <p className="mt-5 text-sm leading-6 text-muted-foreground">{tourTravel.note}</p>
      </section>

      <section id="travel-konsultasi" className="scroll-mt-24 border-t border-border bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-7 px-5 py-10 sm:px-6 md:grid-cols-2">
          <div><h2 className="text-3xl font-bold">{tourTravel.consultationTitle}</h2><p className="mt-3 max-w-md text-sm leading-7 text-muted-foreground">{tourTravel.consultationDescription}</p></div>
          <form className="space-y-4" onSubmit={event => { event.preventDefault(); window.open(tourTravelConsultUrl(service, destination, participants, date, notes), "_blank", "noopener,noreferrer"); }}>
            <div><label htmlFor="travel-service" className="mb-2 block text-sm font-semibold">Jenis perjalanan</label><select id="travel-service" className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-foreground" value={service} onChange={event => setService(event.target.value)}>{tourTravel.services.map((item, index) => <option key={index}>{item.title}</option>)}</select></div>
            <div><label htmlFor="travel-destination" className="mb-2 block text-sm font-semibold">Tujuan perjalanan</label><input id="travel-destination" className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-foreground" placeholder="Tujuan pilihanmu atau masih ingin diskusi" value={destination} maxLength={150} onChange={event => setDestination(event.target.value)} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label htmlFor="travel-participants" className="mb-2 block text-sm font-semibold">Perkiraan peserta</label><input id="travel-participants" className="min-h-11 w-full rounded-md border border-input bg-background px-3 text-foreground" placeholder="Contoh: 20 orang" value={participants} maxLength={80} onChange={event => setParticipants(event.target.value)} /></div>
              <div><label htmlFor="travel-date" className="mb-2 block text-sm font-semibold">Rencana tanggal (opsional)</label><input id="travel-date" type="date" className="min-h-11 min-w-0 w-full rounded-md border border-input bg-background px-3 text-foreground" value={date} onChange={event => setDate(event.target.value)} /></div>
            </div>
            <div><label htmlFor="travel-notes" className="mb-2 block text-sm font-semibold">Catatan (opsional)</label><textarea id="travel-notes" className="w-full rounded-md border border-input bg-background p-3 text-foreground" placeholder="Kebutuhan kegiatan, titik berangkat, atau anggaran…" rows={3} maxLength={2000} value={notes} onChange={event => setNotes(event.target.value)} /></div>
            <Button type="submit" className="w-full"><MessageCircle />{tourTravel.button}</Button>
          </form>
        </div>
      </section>
    </main>
  </Layout>;
}