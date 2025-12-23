import Link from "next/link";
import NosPersignamosCard from "../components/NosPersignamosCard";
import CredoCard from "../components/CredoCard";
import PrimerMisterioLuminosoCard from "../components/PrimerMisterioLuminosoCard";
import SegundoMisterioLuminoso from "../components/SegundoMisterioLuminoso";
import TercerMisterioLuminoso from "../components/TercerMisterioLuminoso";
import CuartoMisterioLuminoso from "../components/CuartoMisterioLuminoso";
import QuintoMisterioLuminoso from "../components/QuintoMisterioLuminoso";
import PadreNuestroCard from "../components/PadreNuestroCard";
import AveMariaCard from "../components/AveMariaCard";
import RezarAveMarias from "../components/RezarAveMarias";
import OracionDeFatimaCard from "../components/OracionDeFatimaCard";
import Gloria from "../components/Gloria";
import MariaMadreDeGracia from "../components/MariaMadreDeGracia";
import InfinitasGracias from "../components/InfinitasGracias";
import Salve from "../components/Salve";
import SenalDeLaCruz from "../components/SenalDeLaCruz";
import AveMariaHijaAmada from "../components/AveMariaHijaAmada";
import AveMariaMadreDeDios from "../components/AveMariaMadreDeDios";
import AveMariaEsposa from "../components/AveMariaEsposa";
import Uno from "../components/Uno";

export default function MisteriosLuminososPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-blue-50 to-white text-slate-900">
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-12 sm:gap-12 sm:px-6 sm:py-14 md:px-10 lg:py-24">
        <div className="flex justify-center sm:justify-start">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-sky-100 bg-white/70 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm shadow-sky-100 transition hover:border-sky-200 hover:bg-white"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>Volver al inicio</span>
          </Link>
        </div>
        <section className="space-y-4 text-center sm:space-y-6">
          <h1 className="text-3xl font-semibold uppercase tracking-[0.28em] text-sky-700 sm:text-4xl md:text-5xl">
            Misterios Luminosos
          </h1>
        </section>

        <section className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <Uno />
          <NosPersignamosCard />
          <CredoCard />
          <PadreNuestroCard />
          <AveMariaHijaAmada />
          <AveMariaCard />
          <AveMariaMadreDeDios />
          <AveMariaCard />
          <AveMariaEsposa />
          <AveMariaCard />
          <Gloria />

          <PrimerMisterioLuminosoCard />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <SegundoMisterioLuminoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <TercerMisterioLuminoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <CuartoMisterioLuminoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <QuintoMisterioLuminoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />
          <InfinitasGracias />
          <Salve />
          <SenalDeLaCruz />
        </section>
      </main>
    </div>
  );
}
