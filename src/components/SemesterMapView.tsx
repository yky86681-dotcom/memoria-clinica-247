import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { ACADEMIC_CYCLES, CLINICAL_CARDS, SUBJECTS } from '../data/curriculumData';
import { SemesterNumber } from '../types/curriculum';

interface SemesterMapViewProps {
  selectedSemester: SemesterNumber | 'all';
  reviewedIds: Set<string>;
  onSelectSubjectAndConsult: (semester: SemesterNumber, subjectId: string) => void;
  onSelectSemesterAndConsult: (semester: SemesterNumber) => void;
}

export function SemesterMapView({
  selectedSemester,
  reviewedIds,
  onSelectSubjectAndConsult,
  onSelectSemesterAndConsult,
}: SemesterMapViewProps) {
  const visibleCycles =
    selectedSemester === 'all'
      ? ACADEMIC_CYCLES
      : ACADEMIC_CYCLES.filter((cycle) => cycle.semesters.includes(selectedSemester));

  const totalTopics = CLINICAL_CARDS.length;
  const reviewedTopics = CLINICAL_CARDS.filter((c) => reviewedIds.has(c.id)).length;
  const progressPct = totalTopics > 0 ? Math.round((reviewedTopics / totalTopics) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Mapa completo de la carrera (1º al 10º Semestre)
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Elige tu semestre o materia para abrir sus fichas de memoria al instante.
          </p>
        </div>

        <div className="sm:text-right shrink-0 min-w-[210px]">
          <p className="text-xs font-semibold text-emerald-800 tabular-nums">
            Has repasado {reviewedTopics} de {totalTopics} temas de la carrera
          </p>
          <div className="mt-1.5 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#059669] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="space-y-5">
        {visibleCycles.map((cycle, index) => {
          const cycleSemesters =
            selectedSemester === 'all'
              ? cycle.semesters
              : cycle.semesters.filter((sem) => sem === selectedSemester);

          return (
            <section
              key={cycle.id}
              className="bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <p className="text-xs font-semibold text-[#1D4ED8]">
                    0{index + 1}. {cycle.label}
                  </p>
                  <h3 className="text-lg font-bold text-slate-900 mt-0.5">{cycle.title}</h3>
                </div>
                <p className="text-sm text-slate-600 max-w-md">{cycle.description}</p>
              </div>

              <div className="mt-4 grid grid-cols-1 lg:grid-cols-2 gap-4">
                {cycleSemesters.map((semester) => {
                  const semesterSubjects = SUBJECTS.filter((s) => s.semester === semester);
                  const semesterCards = CLINICAL_CARDS.filter((c) => c.semester === semester);
                  const semesterReviewed = semesterCards.filter((c) =>
                    reviewedIds.has(c.id)
                  ).length;

                  return (
                    <div key={semester} className="space-y-2.5">
                      <div className="flex items-center justify-between px-1">
                        <button
                          type="button"
                          onClick={() => onSelectSemesterAndConsult(semester)}
                          className="group inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 hover:text-[#1D4ED8] transition-colors min-h-[44px]"
                        >
                          <span>Semestre {semester}</span>
                          <ArrowRight
                            className="w-4 h-4 text-slate-400 group-hover:text-[#1D4ED8] transition-colors"
                            aria-hidden="true"
                          />
                        </button>
                        <span className="text-xs font-medium text-slate-500 tabular-nums">
                          {semesterReviewed}/{semesterCards.length} repasadas
                        </span>
                      </div>

                      <div className="divide-y divide-slate-100 rounded-xl bg-slate-50/70 overflow-hidden">
                        {semesterSubjects.map((subject) => {
                          const subjectCards = CLINICAL_CARDS.filter(
                            (c) => c.subjectId === subject.id
                          );
                          const subjectReviewed = subjectCards.filter((c) =>
                            reviewedIds.has(c.id)
                          ).length;
                          const allDone =
                            subjectCards.length > 0 && subjectReviewed === subjectCards.length;

                          return (
                            <button
                              key={subject.id}
                              type="button"
                              onClick={() => onSelectSubjectAndConsult(semester, subject.id)}
                              className="w-full text-left px-4 py-3.5 min-h-[56px] flex items-center justify-between gap-3 hover:bg-blue-50/60 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
                            >
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-slate-900 truncate">
                                    {subject.name}
                                  </span>
                                  {allDone && (
                                    <CheckCircle2
                                      className="w-4 h-4 text-[#059669] shrink-0"
                                      aria-label="Materia repasada por completo"
                                    />
                                  )}
                                </div>
                                <p className="text-xs text-slate-600 truncate mt-0.5">
                                  {subject.shortFocus}
                                </p>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-xs font-medium text-slate-500 tabular-nums">
                                  {subjectCards.length} fichas
                                </span>
                                <ChevronRight
                                  className="w-4 h-4 text-slate-400"
                                  aria-hidden="true"
                                />
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
