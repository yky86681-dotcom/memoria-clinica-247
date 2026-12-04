import { useState } from 'react';
import { Activity, AlertTriangle, Baby, Brain, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  APGAR_CRITERIA,
  GLASGOW_OPTIONS,
  VITAL_AGE_PROFILES,
  VitalAgeProfile,
} from '../../data/toolsData';

type ScaleTab = 'glasgow' | 'apgar' | 'vitals';

interface ApgarScores {
  appearance: number;
  pulse: number;
  grimace: number;
  activity: number;
  respiration: number;
}

const DEFAULT_APGAR: ApgarScores = {
  appearance: 2,
  pulse: 2,
  grimace: 2,
  activity: 2,
  respiration: 2,
};

function evaluateRange(valueStr: string, [min, max]: [number, number]) {
  const num = Number(valueStr);
  if (valueStr.trim() === '' || Number.isNaN(num)) {
    return { status: 'empty' as const, label: 'Sin dato' };
  }
  if (num < min) {
    return { status: 'altered' as const, label: 'Alterado · Bajo' };
  }
  if (num > max) {
    return { status: 'altered' as const, label: 'Alterado · Alto' };
  }
  return { status: 'normal' as const, label: 'Normal' };
}

export function ClinicalScalesTool() {
  const [activeScale, setActiveScale] = useState<ScaleTab>('glasgow');

  // Glasgow
  const [ocular, setOcular] = useState(4);
  const [verbal, setVerbal] = useState(5);
  const [motora, setMotora] = useState(6);

  // Apgar (1 min y 5 min independientes)
  const [apgarMinute, setApgarMinute] = useState<'1' | '5'>('1');
  const [apgar1, setApgar1] = useState<ApgarScores>({ ...DEFAULT_APGAR, appearance: 1 });
  const [apgar5, setApgar5] = useState<ApgarScores>({ ...DEFAULT_APGAR });

  // Signos Vitales
  const [selectedProfileId, setSelectedProfileId] = useState<string>(VITAL_AGE_PROFILES[0].id);
  const [vitals, setVitals] = useState({ ...VITAL_AGE_PROFILES[0].defaults });

  const glasgowTotal = ocular + verbal + motora;
  const glasgowLevel =
    glasgowTotal >= 13
      ? { label: 'Trauma / compromiso leve (13–15)', tone: 'normal' as const }
      : glasgowTotal >= 9
        ? { label: 'Compromiso moderado (9–12)', tone: 'warn' as const }
        : { label: 'Coma / grave (≤ 8) · Valorar protección de vía aérea', tone: 'danger' as const };

  const currentApgar = apgarMinute === '1' ? apgar1 : apgar5;
  const setCurrentApgar = apgarMinute === '1' ? setApgar1 : setApgar5;
  const sumApgar = (s: ApgarScores) =>
    s.appearance + s.pulse + s.grimace + s.activity + s.respiration;
  const apgar1Total = sumApgar(apgar1);
  const apgar5Total = sumApgar(apgar5);
  const activeApgarTotal = apgarMinute === '1' ? apgar1Total : apgar5Total;

  const getApgarInterpretation = (score: number) => {
    if (score >= 7) {
      return { label: 'Normal · Buena adaptación (7–10)', tone: 'normal' as const };
    }
    if (score >= 4) {
      return { label: 'Depresión moderada (4–6) · Requiere estímulo/O₂', tone: 'warn' as const };
    }
    return { label: 'Depresión severa (0–3) · Reanimación inmediata', tone: 'danger' as const };
  };

  const activeProfile: VitalAgeProfile =
    VITAL_AGE_PROFILES.find((p) => p.id === selectedProfileId) ?? VITAL_AGE_PROFILES[0];

  const handleSelectProfile = (profile: VitalAgeProfile) => {
    setSelectedProfileId(profile.id);
    setVitals({ ...profile.defaults });
  };

  const vitalRows = [
    {
      key: 'pas' as const,
      label: 'PA Sistólica (mmHg)',
      range: activeProfile.pas,
      step: '1',
    },
    {
      key: 'pad' as const,
      label: 'PA Diastólica (mmHg)',
      range: activeProfile.pad,
      step: '1',
    },
    {
      key: 'fc' as const,
      label: 'Frecuencia cardíaca (lpm)',
      range: activeProfile.fc,
      step: '1',
    },
    {
      key: 'fr' as const,
      label: 'Frecuencia respiratoria (rpm)',
      range: activeProfile.fr,
      step: '1',
    },
    {
      key: 'temp' as const,
      label: 'Temperatura (°C)',
      range: activeProfile.temp,
      step: '0.1',
    },
    {
      key: 'spo2' as const,
      label: 'Saturación SpO₂ (%)',
      range: activeProfile.spo2,
      step: '1',
    },
  ];

  return (
    <div className="space-y-5">
      {/* Selector de escala */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveScale('glasgow')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
            activeScale === 'glasgow'
              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Brain className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Escala de Glasgow</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveScale('apgar')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
            activeScale === 'apgar'
              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Baby className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Test de Apgar</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveScale('vitals')}
          className={`min-h-[42px] px-4 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors ${
            activeScale === 'vitals'
              ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Signos Vitales por Edad</span>
        </button>
      </div>

      {/* ESCALA DE GLASGOW */}
      {activeScale === 'glasgow' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-slate-500">Puntaje total Glasgow</p>
              <div className="flex items-baseline gap-2.5 mt-0.5">
                <span className="text-4xl font-extrabold text-slate-900 tabular-nums">
                  {glasgowTotal}/15
                </span>
                <span className="font-mono text-xs font-semibold text-[#1D4ED8] bg-blue-50 px-2.5 py-1 rounded-lg tabular-nums">
                  O{ocular} V{verbal} M{motora}
                </span>
              </div>
            </div>

            <div
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                glasgowLevel.tone === 'normal'
                  ? 'bg-emerald-50 text-emerald-800'
                  : glasgowLevel.tone === 'warn'
                    ? 'bg-amber-50 text-amber-800'
                    : 'bg-red-50 text-red-800'
              }`}
            >
              {glasgowLevel.tone === 'normal' ? (
                <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
              ) : (
                <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>{glasgowLevel.label}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Ocular */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <p className="text-xs font-bold text-slate-900">Apertura Ocular (1–4)</p>
              {GLASGOW_OPTIONS.ocular.map((opt) => (
                <button
                  key={opt.score}
                  type="button"
                  onClick={() => setOcular(opt.score)}
                  className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                    ocular === opt.score
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="font-bold tabular-nums">{opt.score}</span>
                </button>
              ))}
            </div>

            {/* Verbal */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <p className="text-xs font-bold text-slate-900">Respuesta Verbal (1–5)</p>
              {GLASGOW_OPTIONS.verbal.map((opt) => (
                <button
                  key={opt.score}
                  type="button"
                  onClick={() => setVerbal(opt.score)}
                  className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                    verbal === opt.score
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="font-bold tabular-nums">{opt.score}</span>
                </button>
              ))}
            </div>

            {/* Motora */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2">
              <p className="text-xs font-bold text-slate-900">Respuesta Motora (1–6)</p>
              {GLASGOW_OPTIONS.motora.map((opt) => (
                <button
                  key={opt.score}
                  type="button"
                  onClick={() => setMotora(opt.score)}
                  className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                    motora === opt.score
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="font-bold tabular-nums">{opt.score}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TEST DE APGAR */}
      {activeScale === 'apgar' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setApgarMinute('1')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors tabular-nums ${
                    apgarMinute === '1'
                      ? 'bg-white text-[#1D4ED8] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Minuto 1 ({apgar1Total}/10)
                </button>
                <button
                  type="button"
                  onClick={() => setApgarMinute('5')}
                  className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition-colors tabular-nums ${
                    apgarMinute === '5'
                      ? 'bg-white text-[#1D4ED8] shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Minuto 5 ({apgar5Total}/10)
                </button>
              </div>

              <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
                {activeApgarTotal}/10
              </div>
            </div>

            {(() => {
              const info = getApgarInterpretation(activeApgarTotal);
              return (
                <div
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                    info.tone === 'normal'
                      ? 'bg-emerald-50 text-emerald-800'
                      : info.tone === 'warn'
                        ? 'bg-amber-50 text-amber-800'
                        : 'bg-red-50 text-red-800'
                  }`}
                >
                  {info.tone === 'normal' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  )}
                  <span>{info.label}</span>
                </div>
              );
            })()}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {APGAR_CRITERIA.map((criterion) => {
              const selectedVal = currentApgar[criterion.key];
              return (
                <div
                  key={criterion.key}
                  className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2"
                >
                  <p className="text-xs font-bold text-slate-900">{criterion.label}</p>
                  {criterion.options.map((opt) => (
                    <button
                      key={opt.score}
                      type="button"
                      onClick={() =>
                        setCurrentApgar((prev) => ({ ...prev, [criterion.key]: opt.score }))
                      }
                      className={`w-full min-h-[44px] px-3 py-2 rounded-xl text-left text-xs font-medium flex items-center justify-between gap-2 transition-colors ${
                        selectedVal === opt.score
                          ? 'bg-[#1D4ED8] text-white'
                          : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-bold tabular-nums shrink-0">{opt.score}</span>
                    </button>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* CLASIFICACIÓN DE SIGNOS VITALES POR EDAD */}
      {activeScale === 'vitals' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {VITAL_AGE_PROFILES.map((profile) => (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => handleSelectProfile(profile)}
                  className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold border transition-colors ${
                    selectedProfileId === profile.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {profile.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setVitals({ ...activeProfile.defaults })}
              className="min-h-[38px] px-3 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Valores normales</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {vitalRows.map((row) => {
              const evalResult = evaluateRange(vitals[row.key], row.range);
              return (
                <div
                  key={row.key}
                  className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`vital-${row.key}`}
                      className="text-xs font-bold text-slate-900"
                    >
                      {row.label}
                    </label>
                    <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                      Ref: {row.range[0]}–{row.range[1]}
                    </span>
                  </div>

                  <input
                    id={`vital-${row.key}`}
                    type="number"
                    step={row.step}
                    inputMode="decimal"
                    value={vitals[row.key]}
                    onChange={(e) =>
                      setVitals((prev) => ({ ...prev, [row.key]: e.target.value }))
                    }
                    className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-bold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                  />

                  <div
                    className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 ${
                      evalResult.status === 'normal'
                        ? 'bg-emerald-50 text-emerald-800'
                        : evalResult.status === 'altered'
                          ? 'bg-red-50 text-red-800'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {evalResult.status === 'normal' ? (
                      <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                    ) : evalResult.status === 'altered' ? (
                      <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                    ) : null}
                    <span>{evalResult.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
