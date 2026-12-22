
import { ExternalLink } from "lucide-react";
import König from "../../assets/König.jpg";
import Rapivet from "../../assets/RapiVet.png";
import Purina from "../../assets/purina.png";
import GoldenVets from "../../assets/goldenvets.jpg";
import Agriquimvet from "../../assets/Agriquimvet.jpg";
import HDC from "../../assets/HDC.jpg";
import JaimeCastrillo from "../../assets/JC.jpg";
import Glovetz from "../../assets/Glovetz.jpeg";
import Innovett from "../../assets/innovett.jpeg";
import Brit from "../../assets/Brit logo.jpeg"
import Ferlab from "../../assets/LOGO FERLAB.jpg";
import CerroVerde from "../../assets/Logo_Cerro_Verde.png";
import Vino from "../../assets/Vinno.jpeg";
import RealSeguros from "../../assets/Real Seguros.jpeg";
import Proconvet from "../../assets/Proconvet.png";
import Nutrina from "../../assets/Nutrina.jpeg";
import Whiskas from "../../assets/Whiskas.jpeg";
import Robin from "../../assets/Robin.jpeg";
import HO from "../../assets/LOGO HO Negro.png";
import NutriSource from "../../assets/Nutri_Source.jpeg";
import Nextgard from "../../assets/Nexgard_Combo.jpeg";
import rufia from "../../assets/LOGO Rufia negro.png";
import SHS from "../../assets/SHS Vet Care.jpg";
type Sponsor = {
    name: string;
    url?: string;
    logo?: string;
    large?: boolean;
};

const SPONSORS: Sponsor[] = [
    { name: "Purina Pro Plan", url: "https://www.purina.com/pro-plan", logo: Purina, large: true },
    { name: "Agriquimvet", url: "https://www.agriquimvet.com", logo: Agriquimvet },
    { name: "Nutrina", url: "https://nutriservi.com.ve/", logo: Nutrina},
    { name: "Golden Vets", logo: GoldenVets, large: true },
    { name: "Glovetz", logo: Glovetz },
    { name: "Laboratorios König", url: "https://koniglab.com", logo: König, large: true },
    { name: "Cerro Verde", logo: CerroVerde },
    { name: "Innovett animal care", url: "https://innovett.com/", logo: Innovett },
    { name: "Brit", url: "https://britcare.co/", logo: Brit },
    { name: "Rapivet Pharma", url: "https://rapivet.com", logo: Rapivet, large: true },
    { name: "Vinno", url: "https://fidesmedical.net/site/", logo: Vino },
    { name: "Whiskas", url: "https://www.whiskas.co/", logo: Whiskas},
    { name: "Real Seguros", url: "https://real-seguros.com/", logo: RealSeguros, large: true },
    { name: "Ferlab", url: "https://ferlabca.com/", logo: Ferlab, large: true },
    { name: "Ediciones Robin", logo: Robin, large: true},
    { name: "Proconvet", url: "https://proconvet.com/", logo: Proconvet, large: true},
    { name: "Happy One", url: "https://happyone.pt/happyone/es/", logo: HO,},
    { name: "HDC", logo: HDC },
    { name: "JC", logo: JaimeCastrillo },
    { name: "Nutri Source", url: "https://nutrisource.co/", logo: NutriSource},
    { name: "Nexgard Combo", url: "https://nexgard.com.co/", logo: Nextgard},
    { name: "Rufia", logo: rufia, large: true},
    { name: "SHS Vet Care", logo: SHS, large: true}
]

function SponsorLogo({ sponsor }: { sponsor: Sponsor }) {
  if (sponsor.logo) {
    return (
      <img
        src={sponsor.logo}
        alt={`Logo de ${sponsor.name}`}
        loading="lazy"
        className={
          sponsor.large
            ? "h-36 max-w-80 scale-125 object-contain"
            : "h-28 max-w-72 object-contain"
        }
      />
    );
  }
  return (
    <span className="font-display text-lg font-bold tracking-wide text-[#3E2015]">
      {sponsor.name}
    </span>
  );
}

export function Sponsors() {
    return(
        <section id="patrocinadores" className="bg-[#f7f5f1] py-20 md:py-24 text-[#1a1a1a]">
            <div className="mx-auto max-w-7xl px-5 md:px-8 text-center">
                <span className="inline-flex items-center rounded-full bg-[#e8704e]/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#b4522f]">
                    Patrocinadores
                </span>
                <h2 className="mt-5 font-display text-4xl md:text-5xl font-bold text-balance text-[#1a1a1a]">
                    Marcas que hacen posible el <span className="italic text-[#c05a34]">Congreso Veterinario Felino</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl text-[#5a5550]">
                    Estas empresas y aliados acompañan el congreso. Haz clic en cada una para conocer más sobre ellas.
                </p>

                <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-3">
                    {
                        SPONSORS.map((sponsor) => {
                            const card = (
                                <>
                                <div className="flex h-36 items-center justify-center">
                                    <SponsorLogo sponsor={sponsor}/>
                                </div>
                                <span className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#a49c92]">
                                    {sponsor.name}
                                    {sponsor.url && <ExternalLink className="h-3 w-3" aria-hidden="true" />}
                                </span>
                                </>
                            );

                            const className = "group flex flex-col justify-center rounded-2xl border border-[#e6e0d6] bg-white/80 p-6 transition-all hover:-translate-y-1 hover:border-[#D4A236]/60 hover:shadow-lg";

                            return sponsor.url ? (
                                <a key={sponsor.name} href={sponsor.url} target="_blank" rel="noopener noreferrer" className={className} aria-label={`Visitar el sitio oficial de ${sponsor.name}`}>{card}</a>
                            ) : (
                                <div key={sponsor.name} className={className}>
                                    {card}
                                </div>
                            );
                        })}
                </div>

                <a href="#inscripcion" className="mt-10 inline-flex items-center justify-center rounded-full bg-[#1a1a1a] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#c05a34]">
                    Quiero patrocinar
                </a>
            </div>
        </section>        
    );
}