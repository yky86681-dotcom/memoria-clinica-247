import { useEffect, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  Bookmark,
  Brain,
  CheckCircle2,
  Circle,
  Eye,
  KeyRound,
  Lightbulb,
  Pill,
  Ruler,
  Stethoscope,
} from 'lucide-react';
import { CardCategory, ClinicalCard } from '../types/curriculum';

interface ClinicalCardItemProps {
  card: ClinicalCard;
  subjectName: string;
  isSaved: boolean;
  isReviewed: boolean;
  onToggleSave: (cardId: string) => void;
  onToggleReviewed: (cardId: string) => void;
  onSelectSemester: (semester: ClinicalCard['semester']) => void;
}

export const CATEGORY_CONFIG: Record<
  CardCategory,
  {
    icon: typeof Pill;
    textClass: string;
    bgClass: string;
  }
> = {
  'Fármaco': {
    icon: Pill,
    textClass: 'text-[#1D4ED8]',
    bgClass: 'bg-blue-50',
  },
  'Escala/Valor': {
    icon: Ruler,
    textClass: 'text-emerald-800',
    bgClass: 'bg-emerald-50',
  },
  'Procedimiento': {
    icon: Stethoscope,
    textClass: 'text-slate-700',
    bgClass: 'bg-slate-100',
  },
  'Concepto Clave': {
    icon: Brain,
    textClass: 'text-indigo-700',
    bgClass: 'bg-indigo-50',
  },
  'Alerta Clínica': {
    icon: AlertOctagon,
    textClass: 'text-amber-800',
    bgClass: 'bg-amber-50',
  },
};

export function ClinicalCardItem({
  card,
  subjectName,
  isSaved,
  isReviewed,
  onToggleSave,
  onToggleReviewed,
  onSelectSemester,
}: ClinicalCardItemProps) {
  const [quizActive, setQuizActive] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(10);

  useEffect(() => {
    if (!quizActive || secondsLeft <= 0) {
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [quizActive, secondsLeft]);

  const startSelfTest = () => {
    setSecondsLeft(10);
    setQuizActive(true);
  };

  const revealAnswer = () => {
    setQuizActive(false);
  };

  const catConfig = CATEGORY_CONFIG[card.category];
  const CategoryIcon = catConfig.icon;

  return (
    <article
      className={`bg-white rounded-2xl border transition-colors duration-150 p-5 flex flex-col justify-between gap-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${
        isReviewed ? 'border-emerald-200/90' : 'border-slate-200/90 hover:border-slate-300'
      }`}
    >
      <div className="space-y-3">
        {/* Cabecera: metadatos limpios + etiqueta visual de tipo de contenido */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
              <button
                type="button"
                onClick={() => onSelectSemester(card.semester)}
                className="font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] rounded"
              >
                Sem {card.semester}
              </button>
              <span aria-hidden="true">·</span>
              <span className="text-slate-600 font-medium truncate">{subjectName}</span>
            </div>

            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold whitespace-nowrap shrink-0 ${catConfig.bgClass} ${catConfig.textClass}`}
            >
              <CategoryIcon className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{card.category}</span>
            </span>
          </div>

          <h3 className="text-[17px] font-bold text-slate-900 leading-snug tracking-tight">
            {card.title}
          </h3>
        </div>

        {/* Cifra o fórmula de referencia rápida */}
        {card.quickData && !quizActive && (
          <div className="bg-slate-50 rounded-xl px-3.5 py-2 font-mono text-xs font-medium text-slate-800 tabular-nums leading-relaxed">
            {card.quickData}
          </div>
        )}

        {/* Bloque 1: En 1 frase (siempre visible como pista) */}
        <div>
          <p className="text-xs font-semibold text-slate-900 mb-0.5">En 1 frase</p>
          <p className="text-sm text-slate-700 leading-relaxed">{card.inOneSentence}</p>
        </div>

        {/* Modo Ponerme a prueba (10 seg) vs Respuestas visibles */}
        {quizActive ? (
          <button
            type="button"
            onClick={revealAnswer}
            className="w-full text-left rounded-xl border border-dashed border-[#1D4ED8]/40 bg-blue-50/40 hover:bg-blue-50/75 px-4 py-5 transition-colors duration-150 flex flex-col items-center justify-center gap-2 text-center min-h-[124px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <div className="flex items-center gap-2 text-xs font-bold text-[#1D4ED8] tabular-nums">
              <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {secondsLeft > 0
                  ? `Recuerda la clave y la alerta (${secondsLeft} s)`
                  : 'Tiempo cumplido · ¿Lo recordaste?'}
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs">
              <Eye className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
              <span>Toca para revelar</span>
            </span>
          </button>
        ) : (
          <>
            {/* Bloque 2: Clave para recordar */}
            <div className="bg-blue-50/75 rounded-xl px-3.5 py-2.5">
              <p className="text-xs font-semibold text-[#1D4ED8] flex items-center gap-1.5 mb-1">
                <KeyRound className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Clave para recordar</span>
              </p>
              <p className="text-sm font-medium text-slate-800 leading-relaxed">
                {card.memoryHook}
              </p>
            </div>

            {/* Bloque 3: Ojo / No confundir */}
            <div className="bg-amber-50/85 rounded-xl px-3.5 py-2.5">
              <p className="text-xs font-semibold text-amber-800 flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
                <span>Ojo / No confundir</span>
              </p>
              <p className="text-sm text-slate-800 leading-relaxed">{card.watchOut}</p>
            </div>
          </>
        )}
      </div>

      {/* Pie de tarjeta: Ponerme a prueba + Repasado + Guardar */}
      <div className="pt-3 border-t border-slate-100 space-y-2">
        <button
          type="button"
          onClick={quizActive ? revealAnswer : startSelfTest}
          className={`w-full min-h-[42px] px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
            quizActive
              ? 'bg-slate-900 text-white hover:bg-slate-800'
              : 'bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-[#1D4ED8]'
          }`}
        >
          {quizActive ? (
            <>
              <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Revelar respuesta ahora</span>
            </>
          ) : (
            <>
              <Lightbulb className="w-3.5 h-3.5 text-[#D97706] shrink-0" aria-hidden="true" />
              <span>Ponerme a prueba (10 seg)</span>
            </>
          )}
        </button>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onToggleReviewed(card.id)}
            aria-pressed={isReviewed}
            className={`min-h-[44px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669] ${
              isReviewed
                ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100/80'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {isReviewed ? (
              <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
            ) : (
              <Circle className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            )}
            <span>{isReviewed ? 'Repasado' : 'Marcar repasado'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSave(card.id)}
            aria-pressed={isSaved}
            className={`min-h-[44px] px-3.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${
              isSaved
                ? 'bg-[#1D4ED8] text-white hover:bg-blue-800'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
            }`}
          >
            <Bookmark
              className={`w-4 h-4 shrink-0 ${isSaved ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{isSaved ? 'Guardado' : 'Guardar'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
