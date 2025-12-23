import Link from "next/link";
import NosPersignamosCard from "../components/NosPersignamosCard";
import CredoCard from "../components/CredoCard";
import PrimerMisterioGloriosoCard from "../components/PrimerMisterioGloriosoCard";
import SegundoMisterioGlorioso from "../components/SegundoMisterioGlorioso";
import TercerMisterioGlorioso from "../components/TercerMisterioGlorioso";
import CuartoMisterioGlorioso from "../components/CuartoMisterioGlorioso";
import QuintoMisterioGlorioso from "../components/QuintoMisterioGlorioso";
import PadreNuestroCard from "../components/PadreNuestroCard";
import AveMariaCard from "../components/AveMariaCard";
import RezarAveMarias from "../components/RezarAveMarias";
import OracionDeFatimaCard from "../components/OracionDeFatimaCard";
import Gloria from "../components/Gloria";
import MariaMadreDeGracia from "../components/MariaMadreDeGracia";
import InfinitasGracias from "../components/InfinitasGracias";
import Salve from "../components/Salve";
import SenalDeLaCruz from "../components/SenalDeLaCruz";
import Uno from "../components/Uno";

export default function MisteriosGloriososPage() {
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
            Misterios Gloriosos
          </h1>
        </section>

        <section className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <Uno />
          <NosPersignamosCard />
          <CredoCard />

          <PrimerMisterioGloriosoCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <SegundoMisterioGlorioso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <TercerMisterioGlorioso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />

          <CuartoMisterioGlorioso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <QuintoMisterioGlorioso />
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
