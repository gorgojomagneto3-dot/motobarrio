"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils";
import { Badge, Button, Card } from "@/components/ui/kit";

const requests = [
  {
    id: "req-1",
    name: "Lucia G.",
    pickup: "Av. Central 145",
    dropoff: "Barrio Norte",
    distance: "2.1 km",
    eta: "3 min",
    fare: "$1800",
  },
  {
    id: "req-2",
    name: "Mauro R.",
    pickup: "Mercado Sur",
    dropoff: "Terminal",
    distance: "1.4 km",
    eta: "2 min",
    fare: "$1300",
  },
  {
    id: "req-3",
    name: "Carla P.",
    pickup: "Plaza 9",
    dropoff: "Hospital Central",
    distance: "3.6 km",
    eta: "5 min",
    fare: "$2200",
  },
] as const;

export default function DriverPage() {
  const [searching, setSearching] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-16 pt-6 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 right-0 h-72 w-72 translate-x-1/4 rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute bottom-10 left-0 h-64 w-64 -translate-x-1/3 rounded-full bg-slate-800/70 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(148,163,184,0.15),_transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-lg flex-col gap-6">
        <nav className="flex items-center justify-between animate-fade-up">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-sm font-semibold text-slate-200">
              MB
            </div>
            <div>
              <p className="text-xs text-slate-400">Hola, Alex</p>
              <p className="text-base font-semibold">Panel Conductor</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-2 text-sm font-semibold text-amber-200">
            12 <span className="text-amber-300">⚡</span>
          </div>
        </nav>

        <section className="animate-fade-up [animation-delay:120ms]">
          <Card className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  Estado
                </p>
                <p className="mt-1 text-xl font-semibold">
                  {searching ? "BUSCANDO" : "DESCONECTADO"}
                </p>
              </div>
              <Badge status={searching ? "connected" : "disconnected"} />
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={searching}
              onClick={() => setSearching((prev) => !prev)}
              className={cn(
                "relative flex h-16 w-full items-center rounded-full border px-4 transition",
                searching
                  ? "border-amber-400/50 bg-amber-400/15 shadow-[0_0_35px_rgba(251,191,36,0.2)]"
                  : "border-slate-700 bg-slate-900/80"
              )}
            >
              <span
                className={cn(
                  "w-full text-center text-xs font-semibold uppercase tracking-[0.4em]",
                  searching
                    ? "text-amber-300 animate-pulse-slow"
                    : "text-slate-500"
                )}
              >
                {searching ? "Buscando viajes" : "Activar busqueda"}
              </span>
              <span
                className={cn(
                  "absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full text-lg font-semibold shadow-lg transition-transform duration-300",
                  searching
                    ? "translate-x-[calc(100%_-_4rem)] bg-amber-400 text-slate-950"
                    : "translate-x-0 bg-slate-700 text-slate-200"
                )}
              >
                ⚡
              </span>
            </button>

            <p className="text-xs text-slate-400">
              Activa el switch para aparecer en el radar del barrio.
            </p>
          </Card>
        </section>

        <section className="space-y-3 animate-fade-up [animation-delay:220ms]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                Solicitudes cercanas
              </p>
              <p className="text-sm text-slate-300">
                Nuevos pedidos en tu zona
              </p>
            </div>
            <span className="text-xs text-slate-400">3 activas</span>
          </div>

          <div className="space-y-4">
            {requests.map((request) => (
              <Card key={request.id} className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {request.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {request.pickup} → {request.dropoff}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Tarifa</p>
                    <p className="text-sm font-semibold text-amber-300">
                      {request.fare}
                    </p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{request.distance} de distancia</span>
                  <span>Llega en {request.eta}</span>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" className="flex-1">
                    Ver ruta
                  </Button>
                  <Button className="flex-1">Aceptar</Button>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
