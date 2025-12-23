import Link from "next/link";
import AveMariaCard from "../components/AveMariaCard";
import CredoCard from "../components/CredoCard";
import Gloria from "../components/Gloria";
import PrimerMisterioGozoso from "../components/PrimerMisterioGozoso";
import PadreNuestroCard from "../components/PadreNuestroCard";
import Uno from "../components/Uno";
import RezarAveMarias from "../components/RezarAveMarias";
import OracionDeFatimaCard from "../components/OracionDeFatimaCard";
import MariaMadreDeGracia from "../components/MariaMadreDeGracia";
import SegundoMisterioGozoso from "../components/SegundoMisterioGozoso";
import TercerMisterioGozoso from "../components/TercerMisterioGozoso";
import CuartoMisterioGozoso from "../components/CuartoMisterioGozoso";
import QuintoMisterioGozoso from "../components/QuintoMisterioGozoso";
import InfinitasGracias from "../components/InfinitasGracias";
import Salve from "../components/Salve";
import SenalDeLaCruz from "../components/SenalDeLaCruz";
import NosPersignamosCard from "../components/NosPersignamosCard";

const upcomingSections: Array<{
  title: string;
  description: string;
}> = [];

export default function MisteriosGozososPage() {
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
            Misterios Gozosos
          </h1>
        </section>

        <section className="grid gap-5 sm:gap-6 md:grid-cols-2">
          <Uno />
          <NosPersignamosCard />
          <CredoCard />
          <PadreNuestroCard />
          <AveMariaCard />
          <AveMariaCard />
          <AveMariaCard />
          <Gloria />

          <PrimerMisterioGozoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <SegundoMisterioGozoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <TercerMisterioGozoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <CuartoMisterioGozoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />

          <QuintoMisterioGozoso />
          <PadreNuestroCard />
          <AveMariaCard />
          <RezarAveMarias />
          <Gloria />
          <OracionDeFatimaCard />
          <MariaMadreDeGracia />
          <InfinitasGracias />
          <Salve />
          <SenalDeLaCruz />

          {upcomingSections.map((section, index) => (
            <article
              key={section.title}
              className="rounded-3xl border border-sky-100 bg-white/80 p-5 text-left shadow-lg shadow-sky-100 transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:bg-white sm:p-6 md:p-8"
            >
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 text-lg font-semibold text-sky-800 sm:h-14 sm:w-14 sm:text-2xl">
                  {index + 1}
                </span>
                <div className="space-y-2">
                  <h2 className="text-lg font-semibold text-slate-800 sm:text-xl">
                    {section.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {section.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}
