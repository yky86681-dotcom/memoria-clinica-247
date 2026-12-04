import { useState } from 'react';
import { Check, ClipboardList, Copy, Target } from 'lucide-react';
import { PAE_TEMPLATES } from '../../data/toolsData';

export function PaeBuilderTool() {
  const [selectedId, setSelectedId] = useState<string>(PAE_TEMPLATES[0].id);
  const [copied, setCopied] = useState(false);

  const selected = PAE_TEMPLATES.find((t) => t.id === selectedId) ?? PAE_TEMPLATES[0];

  const handleCopy = async () => {
    const formatted = [
      `PAE — ${selected.problemTitle} (${selected.domain})`,
      `• Diagnóstico NANDA (${selected.isRiskDiagnosis ? 'Formato Riesgo P+E' : 'Formato PES'}): ${selected.nandaDiagnosis}`,
      `• Objetivo (NOC): ${selected.nocGoal}`,
      `• Intervenciones clave (NIC):`,
      ...selected.nicInterventions.map((nic, idx) => `  ${idx + 1}. ${nic}`),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Respaldo si el portapapeles está restringido
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-semibold text-slate-600 mb-2">
          Elige un problema frecuente del paciente:
        </p>
        <div className="flex flex-wrap gap-2">
          {PAE_TEMPLATES.map((item) => {
            const isActive = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setCopied(false);
                }}
                className={`min-h-[40px] px-3.5 rounded-xl text-xs font-semibold border transition-colors ${
                  isActive
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {item.problemTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* Estructura generada lista para estudiar o copiar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              {selected.domain} · {selected.isRiskDiagnosis ? 'Diagnóstico de Riesgo (P+E)' : 'Formato PES'}
            </p>
            <h3 className="text-lg font-bold text-slate-900 mt-0.5">{selected.problemTitle}</h3>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className={`min-h-[44px] px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
              copied
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1D4ED8] text-white hover:bg-blue-800'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>¡Estructura copiada!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Copiar estructura</span>
              </>
            )}
          </button>
        </div>

        {/* Diagnóstico NANDA */}
        <div className="bg-blue-50/75 rounded-xl p-4">
          <p className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5 mb-1">
            <ClipboardList className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Diagnóstico NANDA ({selected.isRiskDiagnosis ? 'P + E' : 'PES'})</span>
          </p>
          <p className="text-sm font-medium text-slate-900 leading-relaxed">
            {selected.nandaDiagnosis}
          </p>
        </div>

        {/* Objetivo NOC */}
        <div className="bg-emerald-50/75 rounded-xl p-4">
          <p className="text-xs font-semibold text-emerald-800 flex items-center gap-1.5 mb-1">
            <Target className="w-3.5 h-3.5 text-[#059669] shrink-0" aria-hidden="true" />
            <span>Objetivo esperado (NOC)</span>
          </p>
          <p className="text-sm text-slate-800 leading-relaxed">{selected.nocGoal}</p>
        </div>

        {/* 3 Intervenciones NIC */}
        <div className="bg-slate-50 rounded-xl p-4 space-y-2">
          <p className="text-xs font-semibold text-slate-900">3 Intervenciones clave (NIC)</p>
          <ol className="space-y-2 text-sm text-slate-800">
            {selected.nicInterventions.map((nic, idx) => (
              <li key={nic} className="flex items-start gap-2.5 leading-relaxed">
                <span className="font-mono text-xs font-bold text-[#1D4ED8] mt-0.5 tabular-nums shrink-0">
                  0{idx + 1}.
                </span>
                <span>{nic}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
