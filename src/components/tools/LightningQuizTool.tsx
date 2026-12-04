import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QUIZ_BLOCK_LABELS, QUIZ_QUESTIONS } from '../../data/toolsData';
import { useLocalStorageState } from '../../hooks/useLocalStorageState';
import { CycleId, QuizScoreRecord } from '../../types/curriculum';

const CYCLE_ORDER: CycleId[] = [
  'cycle-1-2',
  'cycle-3-4',
  'cycle-5-6',
  'cycle-7-8',
  'cycle-9-10',
];

export function LightningQuizTool() {
  const [scoresByCycle, setScoresByCycle] = useLocalStorageState<
    Partial<Record<CycleId, QuizScoreRecord>>
  >('mc247_quiz_scores', {});

  const [activeCycle, setActiveCycle] = useState<CycleId | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const cycleQuestions = useMemo(() => {
    if (!activeCycle) return [];
    return QUIZ_QUESTIONS.filter((q) => q.cycleId === activeCycle);
  }, [activeCycle]);

  const startQuiz = (cycleId: CycleId) => {
    setActiveCycle(cycleId);
    setQuestionIndex(0);
    setSelectedOption(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleAnswer = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const current = cycleQuestions[questionIndex];
    if (current && optionIdx === current.correctIndex) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (questionIndex + 1 < cycleQuestions.length) {
      setQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else if (activeCycle) {
      const total = cycleQuestions.length;
      const finalScore = correctCount;
      setScoresByCycle((prev) => {
        const previousBest = prev[activeCycle]?.bestScore ?? 0;
        return {
          ...prev,
          [activeCycle]: {
            lastScore: finalScore,
            bestScore: Math.max(previousBest, finalScore),
            total,
            updatedAt: new Date().toISOString(),
          },
        };
      });
      setFinished(true);
    }
  };

  // Pantalla de selección de bloque de semestres
  if (!activeCycle) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          Elige un bloque de semestres para responder 5 preguntas rápidas tipo caso clínico o
          concepto clave. Tu puntaje se guarda automáticamente.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CYCLE_ORDER.map((cycleId) => {
            const record = scoresByCycle[cycleId];
            return (
              <button
                key={cycleId}
                type="button"
                onClick={() => startQuiz(cycleId)}
                className="bg-white rounded-2xl border border-slate-200 hover:border-[#1D4ED8] p-4 text-left transition-colors flex flex-col justify-between gap-3 min-h-[112px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-slate-900">
                    {QUIZ_BLOCK_LABELS[cycleId]}
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                </div>

                <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>5 preguntas relámpago</span>
                  {record ? (
                    <span className="font-semibold text-emerald-700">
                      Mejor: {record.bestScore}/{record.total}
                    </span>
                  ) : (
                    <span>Sin intentar</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Pantalla de resultado final
  if (finished) {
    const total = cycleQuestions.length;
    const passed = correctCount >= 4;

    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 max-w-xl mx-auto text-center space-y-4">
        <div
          className={`w-12 h-12 rounded-2xl mx-auto flex items-center justify-center ${
            passed ? 'bg-emerald-50 text-[#059669]' : 'bg-amber-50 text-[#D97706]'
          }`}
        >
          <Trophy className="w-6 h-6" aria-hidden="true" />
        </div>

        <div>
          <p className="text-xs font-semibold text-[#1D4ED8]">
            {QUIZ_BLOCK_LABELS[activeCycle]}
          </p>
          <h3 className="text-3xl font-extrabold text-slate-900 tabular-nums mt-1">
            {correctCount} / {total} correctas
          </h3>
          <p className="text-sm text-slate-600 mt-1.5">
            {passed
              ? 'Excelente dominio clínico. Sigue repasando otros bloques.'
              : 'Buen intento. Repasa las fichas clave de este bloque y vuelve a probar.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => startQuiz(activeCycle)}
            className="min-h-[44px] px-4 rounded-xl bg-[#1D4ED8] text-white text-xs font-semibold hover:bg-blue-800 transition-colors flex items-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Repetir bloque</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveCycle(null)}
            className="min-h-[44px] px-4 rounded-xl bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 transition-colors"
          >
            Elegir otro semestre
          </button>
        </div>
      </div>
    );
  }

  // Pregunta activa
  const currentQuestion = cycleQuestions[questionIndex];
  const hasAnswered = selectedOption !== null;
  const isRight = hasAnswered && selectedOption === currentQuestion.correctIndex;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500 tabular-nums">
        <span>
          {QUIZ_BLOCK_LABELS[activeCycle]} · Pregunta {questionIndex + 1} de {cycleQuestions.length}
        </span>
        <button
          type="button"
          onClick={() => setActiveCycle(null)}
          className="text-[#1D4ED8] hover:underline min-h-[36px] px-2"
        >
          Cambiar bloque
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
          {currentQuestion.question}
        </h3>

        <div className="space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectOption = idx === currentQuestion.correctIndex;

            let style =
              'bg-slate-50 border-slate-200 text-slate-800 hover:bg-blue-50/60 hover:border-[#1D4ED8]/40';
            if (hasAnswered) {
              if (isCorrectOption) {
                style = 'bg-emerald-50 border-emerald-400 text-emerald-900';
              } else if (isSelected) {
                style = 'bg-red-50 border-red-300 text-red-900';
              } else {
                style = 'bg-slate-50 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                disabled={hasAnswered}
                onClick={() => handleAnswer(idx)}
                className={`w-full min-h-[48px] px-4 py-3 rounded-xl border text-left text-sm font-medium flex items-center justify-between gap-3 transition-colors ${style}`}
              >
                <span>{opt}</span>
                {hasAnswered && isCorrectOption && (
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-hidden="true" />
                )}
                {hasAnswered && isSelected && !isCorrectOption && (
                  <XCircle className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {hasAnswered && (
          <div className="pt-2 space-y-3">
            <div
              className={`rounded-xl px-4 py-3 text-xs font-medium leading-relaxed ${
                isRight ? 'bg-emerald-50 text-emerald-900' : 'bg-amber-50 text-amber-900'
              }`}
            >
              <span className="font-bold">{isRight ? '¡Correcto! ' : 'Ojo: '}</span>
              {currentQuestion.feedback}
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="w-full min-h-[46px] rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center gap-2"
            >
              <span>
                {questionIndex + 1 < cycleQuestions.length
                  ? 'Siguiente pregunta'
                  : 'Ver puntaje final'}
              </span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
