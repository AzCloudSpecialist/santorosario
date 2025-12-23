import AveMariaCard from "../components/AveMariaCard";
import PadreNuestroCard from "../components/PadreNuestroCard";

export default function TemporalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-blue-50 to-white text-slate-900">
      <main className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-16 sm:px-6 lg:px-10">
        <section className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-sky-700">
            Vista temporal
          </p>
          <p className="mt-2 text-base text-slate-600">
            Usa esta página para visualizar el componente de manera aislada.
          </p>
        </section>

        <AveMariaCard />
      </main>
    </div>
  );
}
