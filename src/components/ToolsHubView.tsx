import { useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ClipboardList,
  Droplets,
  Zap,
} from 'lucide-react';
import { ToolId } from '../types/curriculum';
import { ClinicalScalesTool } from './tools/ClinicalScalesTool';
import { DripCalculatorTool } from './tools/DripCalculatorTool';
import { LightningQuizTool } from './tools/LightningQuizTool';
import { PaeBuilderTool } from './tools/PaeBuilderTool';

const TOOLS_CATALOG: Array<{
  id: ToolId;
  title: string;
  subtitle: string;
  badgeText: string;
  icon: typeof Droplets;
  accentClass: string;
}> = [
  {
    id: 'drip',
    title: 'Calculadora Rápida de Goteo y Dosis',
    subtitle: 'Gotas/min, microgotas/min, mL/h y regla de tres en 1 segundo.',
    badgeText: 'Cálculo clínico',
    icon: Droplets,
    accentClass: 'bg-blue-50 text-[#1D4ED8]',
  },
  {
    id: 'scales',
    title: 'Buscador Visual de Escalas Clínicas',
    subtitle: 'Glasgow, Test de Apgar (1 y 5 min) y Signos Vitales por edad.',
    badgeText: 'Escalas 1 toque',
    icon: Activity,
    accentClass: 'bg-emerald-50 text-[#059669]',
  },
  {
    id: 'pae',
    title: 'Armador Rápido de PAE (NANDA)',
    subtitle: 'Genera Diagnóstico PES, Objetivo NOC y 3 NIC listos para copiar.',
    badgeText: 'NANDA · NOC · NIC',
    icon: ClipboardList,
    accentClass: 'bg-indigo-50 text-indigo-700',
  },
  {
    id: 'quiz',
    title: 'Simulador Relámpago de Examen',
    subtitle: 'Mini-quiz de 5 preguntas por bloque de semestres con feedback.',
    badgeText: 'Práctica rápida',
    icon: Zap,
    accentClass: 'bg-amber-50 text-[#D97706]',
  },
];

export function ToolsHubView() {
  const [activeTool, setActiveTool] = useState<ToolId | null>(null);

  const selectedToolMeta = TOOLS_CATALOG.find((t) => t.id === activeTool);

  if (activeTool && selectedToolMeta) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setActiveTool(null)}
            className="min-h-[44px] px-3.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Todas las herramientas</span>
          </button>

          {/* Selector rápido entre herramientas sin volver atrás */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {TOOLS_CATALOG.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTool(tool.id)}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  activeTool === tool.id
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                {tool.id === 'drip'
                  ? 'Goteo y Dosis'
                  : tool.id === 'scales'
                    ? 'Escalas'
                    : tool.id === 'pae'
                      ? 'Armador PAE'
                      : 'Quiz 5'}
              </button>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            {selectedToolMeta.title}
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">{selectedToolMeta.subtitle}</p>
        </div>

        {activeTool === 'drip' && <DripCalculatorTool />}
        {activeTool === 'scales' && <ClinicalScalesTool />}
        {activeTool === 'pae' && <PaeBuilderTool />}
        {activeTool === 'quiz' && <LightningQuizTool />}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight">
          Herramientas de bolsillo para práctica y estudio
        </h2>
        <p className="text-sm text-slate-600 mt-0.5">
          Calcula goteos, evalúa escalas en 1 toque, arma tu PAE o ponte a prueba en 2 minutos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {TOOLS_CATALOG.map((tool) => {
          const Icon = tool.icon;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => {
                setActiveTool(tool.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[#1D4ED8] p-5 sm:p-6 text-left transition-colors duration-150 shadow-[0_1px_2px_rgba(15,23,42,0.04)] flex flex-col justify-between gap-4 min-h-[156px]"
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${tool.accentClass}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-xs font-semibold text-slate-500">{tool.badgeText}</span>
              </div>

              <div className="flex items-end justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors">
                    {tool.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-snug">{tool.subtitle}</p>
                </div>
                <ArrowRight
                  className="w-5 h-5 text-slate-400 group-hover:text-[#1D4ED8] shrink-0 transition-colors"
                  aria-hidden="true"
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
