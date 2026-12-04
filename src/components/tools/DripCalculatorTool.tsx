import { useState } from 'react';
import { Calculator, Droplets, Pill } from 'lucide-react';

type CalcMode = 'drip' | 'dose';
type TimeUnit = 'hours' | 'minutes';
type DropFactor = 20 | 60;

export function DripCalculatorTool() {
  const [mode, setMode] = useState<CalcMode>('drip');

  // Estado calculadora de goteo
  const [volumeMl, setVolumeMl] = useState('500');
  const [timeValue, setTimeValue] = useState('8');
  const [timeUnit, setTimeUnit] = useState<TimeUnit>('hours');
  const [dropFactor, setDropFactor] = useState<DropFactor>(20);

  // Estado cálculo de dosis
  const [orderedDose, setOrderedDose] = useState('250');
  const [availableDose, setAvailableDose] = useState('500');
  const [presentationMl, setPresentationMl] = useState('5');
  const [doseUnit, setDoseUnit] = useState('mg');

  const parsedVolume = Math.max(0, Number(volumeMl) || 0);
  const parsedTime = Math.max(0, Number(timeValue) || 0);
  const totalMinutes = timeUnit === 'hours' ? parsedTime * 60 : parsedTime;
  const totalHours = timeUnit === 'hours' ? parsedTime : parsedTime / 60;

  const isDripValid = parsedVolume > 0 && totalMinutes > 0;
  const normoDropsPerMin = isDripValid ? (parsedVolume * 20) / totalMinutes : 0;
  const microDropsPerMin = isDripValid ? (parsedVolume * 60) / totalMinutes : 0;
  const mlPerHour = isDripValid && totalHours > 0 ? parsedVolume / totalHours : 0;

  const parsedOrdered = Math.max(0, Number(orderedDose) || 0);
  const parsedAvailable = Math.max(0, Number(availableDose) || 0);
  const parsedPresMl = Math.max(0, Number(presentationMl) || 0);
  const isDoseValid = parsedOrdered > 0 && parsedAvailable > 0 && parsedPresMl > 0;
  const adminMl = isDoseValid ? (parsedOrdered / parsedAvailable) * parsedPresMl : 0;

  return (
    <div className="space-y-5">
      {/* Selector de submodo */}
      <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setMode('drip')}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
            mode === 'drip'
              ? 'bg-white text-[#1D4ED8] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Droplets className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Goteo e infusión IV</span>
        </button>

        <button
          type="button"
          onClick={() => setMode('dose')}
          className={`min-h-[40px] px-4 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
            mode === 'dose'
              ? 'bg-white text-[#1D4ED8] shadow-xs'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Pill className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Cálculo de dosis (Regla de 3)</span>
        </button>
      </div>

      {mode === 'drip' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Panel de datos */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div>
              <label htmlFor="drip-volume" className="block text-xs font-semibold text-slate-700 mb-1.5">
                Volumen total a infundir (mL)
              </label>
              <input
                id="drip-volume"
                type="number"
                min="1"
                inputMode="decimal"
                value={volumeMl}
                onChange={(e) => setVolumeMl(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
              />
              <div className="flex flex-wrap gap-1.5 mt-2">
                {['100', '250', '500', '1000'].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setVolumeMl(preset)}
                    className={`min-h-[34px] px-2.5 rounded-lg text-xs font-semibold tabular-nums border transition-colors ${
                      volumeMl === preset
                        ? 'bg-blue-50 border-[#1D4ED8]/40 text-[#1D4ED8]'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {preset} mL
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="drip-time" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Tiempo de infusión
                </label>
                <input
                  id="drip-time"
                  type="number"
                  min="1"
                  step="any"
                  inputMode="decimal"
                  value={timeValue}
                  onChange={(e) => setTimeValue(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Unidad de tiempo
                </span>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-xl h-11">
                  <button
                    type="button"
                    onClick={() => setTimeUnit('hours')}
                    className={`rounded-lg text-xs font-semibold transition-colors ${
                      timeUnit === 'hours'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Horas
                  </button>
                  <button
                    type="button"
                    onClick={() => setTimeUnit('minutes')}
                    className={`rounded-lg text-xs font-semibold transition-colors ${
                      timeUnit === 'minutes'
                        ? 'bg-white text-slate-900 shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Minutos
                  </button>
                </div>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-1.5">
                Equipo / Factor de goteo
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDropFactor(20)}
                  className={`min-h-[48px] px-3.5 py-2 rounded-xl border text-left transition-colors ${
                    dropFactor === 20
                      ? 'bg-blue-50/80 border-[#1D4ED8] text-[#1D4ED8]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-bold">Normogotero (20 gts/mL)</p>
                  <p className="text-[11px] opacity-80">Adultos estándar (constante 3)</p>
                </button>

                <button
                  type="button"
                  onClick={() => setDropFactor(60)}
                  className={`min-h-[48px] px-3.5 py-2 rounded-xl border text-left transition-colors ${
                    dropFactor === 60
                      ? 'bg-blue-50/80 border-[#1D4ED8] text-[#1D4ED8]'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <p className="text-xs font-bold">Microgotero (60 mcgts/mL)</p>
                  <p className="text-[11px] opacity-80">Pediatría / infusión precisa (constante 1)</p>
                </button>
              </div>
            </div>
          </div>

          {/* Panel de resultados en grande */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-slate-500">Resultado instantáneo</p>

              <div className="bg-blue-50/80 rounded-2xl p-4">
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  {dropFactor === 20
                    ? 'Gotas por minuto (Normogotero 20)'
                    : 'Microgotas por minuto (Microgotero 60)'}
                </p>
                <p className="text-4xl font-extrabold text-slate-900 tabular-nums mt-1">
                  {isDripValid
                    ? Math.round(dropFactor === 20 ? normoDropsPerMin : microDropsPerMin)
                    : '—'}
                  <span className="text-base font-semibold text-slate-600 ml-1.5">
                    {dropFactor === 20 ? 'gts/min' : 'mcgts/min'}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-50 rounded-xl p-3.5">
                  <p className="text-[11px] font-semibold text-slate-500">
                    {dropFactor === 20 ? 'Microgotas/min' : 'Gotas/min (20)'}
                  </p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {isDripValid
                      ? Math.round(dropFactor === 20 ? microDropsPerMin : normoDropsPerMin)
                      : '—'}
                  </p>
                </div>

                <div className="bg-emerald-50/80 rounded-xl p-3.5">
                  <p className="text-[11px] font-semibold text-emerald-800">Bomba de infusión</p>
                  <p className="text-2xl font-bold text-slate-900 tabular-nums mt-0.5">
                    {isDripValid ? mlPerHour.toFixed(1).replace(/\.0$/, '') : '—'}
                    <span className="text-xs font-semibold text-slate-600 ml-1">mL/h</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Fórmula: </span>
              {dropFactor === 20
                ? 'Gotas/min = (Volumen × 20) ÷ Minutos totales, o Volumen ÷ (Horas × 3).'
                : 'Microgotas/min = (Volumen × 60) ÷ Minutos, o Volumen ÷ Horas (= mL/h).'}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-slate-700">Unidad de dosis</p>
              <div className="flex gap-1.5">
                {['mg', 'mcg', 'UI', 'g'].map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setDoseUnit(u)}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold border transition-colors ${
                      doseUnit === u
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label htmlFor="dose-ordered" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Dosis indicada ({doseUnit})
                </label>
                <input
                  id="dose-ordered"
                  type="number"
                  step="any"
                  min="0"
                  inputMode="decimal"
                  value={orderedDose}
                  onChange={(e) => setOrderedDose(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label htmlFor="dose-available" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Dosis disponible ({doseUnit})
                </label>
                <input
                  id="dose-available"
                  type="number"
                  step="any"
                  min="0"
                  inputMode="decimal"
                  value={availableDose}
                  onChange={(e) => setAvailableDose(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label htmlFor="dose-volume" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Volumen ampolla (mL)
                </label>
                <input
                  id="dose-volume"
                  type="number"
                  step="any"
                  min="0"
                  inputMode="decimal"
                  value={presentationMl}
                  onChange={(e) => setPresentationMl(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl bg-slate-50 border border-slate-200 text-base font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8]"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4">
            <div className="bg-blue-50/80 rounded-2xl p-4">
              <p className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5">
                <Calculator className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Volumen a administrar</span>
              </p>
              <p className="text-4xl font-extrabold text-slate-900 tabular-nums mt-1">
                {isDoseValid ? adminMl.toFixed(2).replace(/\.?0+$/, '') : '—'}
                <span className="text-base font-semibold text-slate-600 ml-1.5">mL</span>
              </p>
            </div>

            <div className="bg-slate-50 rounded-xl px-3.5 py-2.5 text-xs text-slate-700 leading-relaxed">
              <span className="font-semibold text-slate-900">Fórmula: </span>
              mL = (Dosis indicada ÷ Dosis disponible) × Volumen de presentación.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
