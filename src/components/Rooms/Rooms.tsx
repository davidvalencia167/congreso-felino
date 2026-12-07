
import manati from "../../assets/Sala-manati.webp";
import cardenalito from "../../assets/Sala-cardenalito.webp";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Button } from "../ui/button";
import { CalendarDays } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { program } from "../Program/program.data";


const rooms = [
    {
        name: "Manatí",
        room: "Sala 1",
        agenda: "sala1",
        description: "Ponencias y talleres del programa, en un espacio amplio con pantalla y sonido para todo el público.",
        image: manati,
        alt: "Sala de conferencias Manatí, Sala 1 del Congreso Veterinario Felino",
    },

    {
        name: "Cardenalito",
        room: "Sala 2",
        agenda: "sala2",
        description: "La segunda sala de conferencias del congreso, con la misma disposición para que no te pierdas ninguna charla.",
        image: cardenalito,
        alt: "Sala de conferencias Cardenalito, Sala 2 del Congreso Veterinario Felino",
    },
] as const;


export function Rooms() {
    return(
        <section id="salas" className="py-24 md:py-28" style={{ backgroundColor: "#121212" }}>
            <div className="mx-auto max-w-6xl px-5 md:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <span className="chip-gold">Salas</span>
                    <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold text-balance">
                        Nuestras <span className="text-gold-gradient italic">salas</span>
                    </h2>
                    <p className="mt-5 text-muted-foreground">
                        El congreso se desarrolla en dos salas de conferencias, cada una con el
                        nombre de una especie de la fauna venezolana.
                    </p>
                </div>

                <div className="mt-14 grid gap-6 sm:grid-cols-2">
                    {
                        rooms.map((r) => (
                            <article key={r.name} className="card-gold-hover group overflow-hidden rounded-3xl border border-border bg-card">
                                <div className="relative aspect-4/5 overflow-hidden">
                                    <img src={r.image} alt={r.alt} loading="lazy" width={1080} height={1350} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                                </div>
                                <div className="p-6 md:p-7">
                                    <span className="inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em]" style={{ backgroundColor: "rgba(212,162,54,0.12)", color: "#e8c163", border: "1px solid rgba(212,162,54,0.35)" }}>
                                        {r.room}
                                    </span>
                                    <h3 className="mt-3 font-display text-2xl md:text-3xl font-semibold">
                                        {r.name}
                                    </h3>
                                    <p className="mt-2 text-sm text-muted-foreground">{r.description}</p>
                                    <Dialog>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" className="mt-5 w-full border-primary/40 text-terracotta-deep hover:border-primary">
                                                <CalendarDays aria-hidden="true"/>
                                                Ver agenda
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="flex max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl flex-col overflow-hidden rounded-lg p-5 sm:p-6">
                                            <DialogHeader className="shrink-0 pr-6 text-left">
                                                <DialogTitle className="font-display text-2xl tracking-normal">
                                                    Agenda · {r.name}
                                                </DialogTitle>
                                                <DialogDescription>{r.room} · Congreso Veterinario Felino</DialogDescription>
                                            </DialogHeader>
                                            <Tabs defaultValue="day1" className="flex min-h-0 flex-1 flex-col">
                                                <TabsList className="grid h-11 shrink-0 grid-cols-2" aria-label={`Días de la agenda de ${r.name}`}>
                                                    <TabsTrigger value="day1">Día 1</TabsTrigger>
                                                    <TabsTrigger value="day2">Día 2</TabsTrigger>
                                                </TabsList>
                                                {(["day1", "day2"] as const).map((day) => (
                                                    <TabsContent key={day} value={day} className="min-h-0 overflow-y-auto overscroll-contain">
                                                        <ol className="divide-y divide-border">
                                                            {program[day][r.agenda].map((slot) => (
                                                                <li key={`${slot.t}-${slot.title}`} className="grid gap-2 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                                                                    <span className="text-sm font-semibold tabular-nums text-terracotta-deep">{slot.t}</span>
                                                                    <div className="min-w-0">
                                                                        <p className="text-sm font-semibold leading-relaxed">{slot.title}</p>
                                                                        {
                                                                            slot.sub && <p className="mt-1 text-xs text-muted-foreground">{slot.sub}</p>
                                                                        }

                                                                        {
                                                                            slot.tag && <span className="mt-1 block text-xs text-muted-foreground">{slot.tag}</span>
                                                                        }
                                                                    </div>
                                                                </li>
                                                            ))}
                                                        </ol>
                                                    </TabsContent>
                                                ))}
                                            </Tabs>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </article>
                        ))}
                </div>
            </div>
        </section>
    );
}