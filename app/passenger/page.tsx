import { Button, Card, Input } from "@/components/ui/kit";

export default function PassengerPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(251,191,36,0.08),_transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-slate-950/30 to-slate-950/80" />
      </div>

      <div className="absolute left-4 right-4 top-6 z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-950/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200 backdrop-blur">
          Moto Barrio
        </div>
        <div className="rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-amber-200">
          Zona segura
        </div>
      </div>

      <div
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-full animate-float"
        aria-hidden="true"
      >
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-amber-300/70 bg-amber-400/10 shadow-[0_0_30px_rgba(251,191,36,0.35)]">
          <div className="h-5 w-5 rounded-full bg-amber-400" />
        </div>
        <div className="-mt-1 h-6 w-1 rounded-full bg-amber-400" />
      </div>

      <div className="absolute bottom-6 left-4 right-4 z-10">
        <Card className="space-y-4 border-amber-400/20 bg-slate-950/90">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
              Destino
            </p>
            <p className="mt-1 text-sm text-slate-300">
              ¿A dónde vas hoy?
            </p>
          </div>
          <Input placeholder="Escribe tu direccion" />
          <Button className="w-full">Pedir Moto</Button>
          <p className="text-xs text-slate-400">
            Tiempo estimado de llegada: 3 a 5 minutos.
          </p>
        </Card>
      </div>
    </main>
  );
}
