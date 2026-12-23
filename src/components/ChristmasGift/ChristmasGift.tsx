
import { ArrowRight, Gift, Sparkles } from "lucide-react";
import ChristmasGiftAsset from "../../assets/WhatsApp Image 2026-12-17 at 2.38.08 PM.jpeg";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Button } from "../ui/button";
export function ChristmasGift() {

    const [opened, setOpened] = useState(false);
    const reducedMotion = useReducedMotion();

    return(
        <section id="regalo-navideno" aria-labelledby="christmas-title" className="bg-background px-5 py-20 md:px-8 md:py-28">
            <div className="christmas-panel relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-festive-gold/30 p-6 sm:p-10 lg:p-14">
                <div className="relative grid items-center gap-10 md:grid-cols-2 lg:gap-16">
                    <div>
                        <span className="chip-gold">
                            <Sparkles className="size-4" aria-hidden="true" />
                            Una sorpresa para ti
                        </span>
                        <h2 id="christmas-title" className="mt-6 font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                            Tenemos un regalo para tu <span className="text-gold-gradient">futuro profesional.</span>
                        </h2>
                        <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                            Hay regalos que se guardan. Y otros que te acompañan toda la vida. Esta Navidad, descubre el tuyo.
                        </p>
                        <div className="mt-8" aria-live="polite">
                            {opened ? (
                                <div>
                                    <p className="font-display text-2xl text-festive-gold">Esta Navidad, regálate conocimiento.</p>
                                    <p className="mt-3 text-foreground">¡Nos vemos en Barquisimeto 2027!</p>
                                    <p className="mt-2 text-sm text-muted-foreground">25 y 26 de febrero · Hotel Trinitarias</p>
                                    <Button asChild size="lg" className="mt-6 h-12 rounded-full bg-festive-gold text-background hover:bg-festive-light">
                                        <a href="#inscripcion">
                                            Quiero asistir
                                            <ArrowRight aria-hidden="true"/>
                                        </a>
                                    </Button>
                                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">Una invitación a invertir en tu formación. La inscripción mantiene sus tarifas habituales.</p>
                                </div>
                            ): (
                                <Button type="button" size="lg" onClick={() => setOpened(true)} aria-controls="christmas-surprise" aria-expanded={false} className="h-12 rounded-full bg-festive-gold text-background hover:bg-festive-light">
                                    <Gift aria-hidden="true"/>
                                    Abrir mi regalo
                                </Button>
                            )}
                        </div>
                    </div>

                    <div id="christmas-surprise" className="relative mx-auto flex aspect-4/5 w-full max-w-sm items-center justify-center">
                            <AnimatePresence mode="wait">
                                {opened ? (
                                    <motion.div key="poster" initial={reducedMotion ? false : {opacity: 0, y: 25, scale: 0.94}} animate={{opacity: 1, y: 0, scale: 1}} transition={{duration: 0.55}} className="relative w-full">
                                        <img src={ChristmasGiftAsset} alt="Gatito navideño en una caja de regalo con un boleto del Congreso Veterinario Felino Barquisimeto 2027" width={1024} height={1280} loading="lazy" className="w-full rounded-2xl border border-festive-gold/30" />
                                        {!reducedMotion && Array.from({length: 8}, (_, i) => (
                                            <motion.span key={i} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 text-festive-gold" initial={{opacity: 1, scale: 0}} animate={{x: Math.cos(i * Math.PI / 4) * 150, y: Math.sin(i * Math.PI / 4) * 180, opacity: 0, scale: 1.5}} transition={{duration: 1.3, delay: 0.15}}>
                                                <Sparkles className="size-5"/>
                                            </motion.span>
                                        ))}
                                    </motion.div>
                                ): (
                                    <motion.div key="box" exit={reducedMotion ? {opacity: 0}: {opacity: 0, scale: 1.06}} transition={{duration: 0.4}} className="relative w-full px-5 text-center" aria-hidden="true">
                                        <Sparkles className="mx-auto mb-12 size-8 text-festive-gold"/>
                                        <div className="christmas-box relative mx-auto h-56 w-full max-w-72 rounded-b-xl border border-festive-gold/35">
                                            <div className="christmas-ribbon absolute inset-y-0 left-1/2 w-12 -translate-x-1/2"/>
                                            <motion.div exit={reducedMotion ? undefined : {y: -70, rotate: -12}} transition={{duration: 0.35}} className="christmas-lid absolute -inset-x-3 -top-5 h-14 rounded-md border border-festive-gold/50">
                                                <div className="christmas-ribbon absolute inset-y-0 left-1/2 w-12 -translate-x-1/2"/>
                                                <div className="absolute -top-14 left-1/2 flex -translate-x-1/2">
                                                    <span className="christmas-bow h-14 w-16 -rotate-12 rounded-[60%_60%_0_60%] border-4 border-festive-gold"/>
                                                    <span className="christmas-bow h-14 w-16 rotate-12 rounded-[60%_60%_60%_0] border-4 border-festive-gold"/>
                                                </div>
                                            </motion.div>
                                        </div>
                                        <p className="mt-8 text-sm text-muted-foreground">Un pequeño clic. Un gran comienzo.</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    )
}