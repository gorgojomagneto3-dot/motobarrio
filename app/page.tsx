"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils";
import { Button, Card, Input } from "@/components/ui/kit";

const roles = [
  { id: "driver", label: "Soy Conductor", helper: "Gana en tu barrio" },
  { id: "passenger", label: "Soy Pasajero", helper: "Viaja rapido" },
] as const;

type Role = (typeof roles)[number]["id"];

export default function Home() {
  const [role, setRole] = useState<Role>("driver");

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-14 pt-10 text-white">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 translate-x-1/4 rounded-full bg-slate-800/70 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,191,36,0.12),_transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col gap-8">
        <header className="space-y-4 text-center animate-fade-up">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/10 text-amber-300 shadow-[0_0_30px_rgba(251,191,36,0.15)]">
              <MotoIcon className="h-6 w-6" />
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-[0.5em] text-slate-400">
                MOTO
              </p>
              <h1 className="text-3xl font-black tracking-[0.2em] text-white">
                BARRIO
              </h1>
            </div>
          </div>
          <p className="text-sm text-slate-300">
            El acceso urbano a tu alcance. Conecta en segundos y sal a rodar.
          </p>
        </header>

        <section className="space-y-3 animate-fade-up [animation-delay:120ms]">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
            Elige tu rol
          </p>
          <div className="grid grid-cols-2 gap-3" role="tablist">
            {roles.map((roleOption) => {
              const isActive = role === roleOption.id;
              return (
                <button
                  key={roleOption.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setRole(roleOption.id)}
                  className={cn(
                    "rounded-2xl border px-4 py-5 text-left transition",
                    isActive
                      ? "border-amber-400/60 bg-amber-400/10 text-amber-200 shadow-[0_0_0_1px_rgba(251,191,36,0.2)]"
                      : "border-slate-800 bg-slate-900/60 text-slate-200 hover:border-slate-700"
                  )}
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.2em]">
                    {roleOption.label}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {roleOption.helper}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="space-y-4 animate-fade-up [animation-delay:220ms]">
          <Card className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Tu celular
              </p>
              <Input placeholder="+54 9 11 2345 6789" />
            </div>
            <Button className="w-full">
              {role === "driver"
                ? "Ingresar como conductor"
                : "Ingresar como pasajero"}
            </Button>
            <p className="text-xs text-slate-400">
              Al ingresar aceptas las reglas urbanas y recibes noticias del
              barrio.
            </p>
          </Card>
        </section>

        <div className="text-center text-xs text-slate-500 animate-fade-up [animation-delay:320ms]">
          Acceso seguro con verificacion rapida.
        </div>
      </div>
    </main>
  );
}

function MotoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="44" r="8" />
      <circle cx="48" cy="44" r="8" />
      <path d="M24 44h12l8-14h8" />
      <path d="M24 44l10-20h10" />
      <path d="M36 14h10" />
      <path d="M10 28h12l6 8" />
    </svg>
  );
}
