import { useMemo, useState } from 'react';
import { Bookmark, CheckCheck, RotateCcw, Search, X } from 'lucide-react';
import { BottomNav } from './components/BottomNav';
import { CATEGORY_CONFIG, ClinicalCardItem } from './components/ClinicalCardItem';
import { SemesterMapView } from './components/SemesterMapView';
import { ToolsHubView } from './components/ToolsHubView';
import {
  CARD_CATEGORIES,
  CLINICAL_CARDS,
  SEMESTER_LIST,
  SUBJECTS,
} from './data/curriculumData';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import { AppTab, CardCategory, SemesterNumber } from './types/curriculum';

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('quick');
  const [selectedSemester, setSelectedSemester] = useLocalStorageState<SemesterNumber | 'all'>(
    'mc247_selected_semester',
    'all'
  );
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<CardCategory | 'all'>('all');
  const [savedIds, setSavedIds] = useLocalStorageState<string[]>('mc247_saved_cards', []);
  const [reviewedIds, setReviewedIds] = useLocalStorageState<string[]>('mc247_reviewed_cards', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyUnreviewed, setOnlyUnreviewed] = useState(false);

  const savedSet = useMemo(() => new Set(savedIds), [savedIds]);
  const reviewedSet = useMemo(() => new Set(reviewedIds), [reviewedIds]);

  const subjectMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const subject of SUBJECTS) {
      map.set(subject.id, subject.name);
    }
    return map;
  }, []);

  const availableSubjects = useMemo(() => {
    if (selectedSemester === 'all') {
      return SUBJECTS;
    }
    return SUBJECTS.filter((subject) => subject.semester === selectedSemester);
  }, [selectedSemester]);

  const handleSelectSemester = (semester: SemesterNumber | 'all') => {
    setSelectedSemester(semester);
    if (semester !== 'all') {
      const stillValid = SUBJECTS.some(
        (s) => s.id === selectedSubjectId && s.semester === semester
      );
      if (!stillValid) {
        setSelectedSubjectId('all');
      }
    }
  };

  const handleSelectSubjectAndConsult = (semester: SemesterNumber, subjectId: string) => {
    setSelectedSemester(semester);
    setSelectedSubjectId(subjectId);
    setActiveTab('quick');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSemesterAndConsult = (semester: SemesterNumber) => {
    setSelectedSemester(semester);
    setSelectedSubjectId('all');
    setActiveTab('quick');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSave = (cardId: string) => {
    setSavedIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleToggleReviewed = (cardId: string) => {
    setReviewedIds((prev) =>
      prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId]
    );
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedSemester('all');
    setSelectedSubjectId('all');
    setSelectedCategory('all');
    setOnlyUnreviewed(false);
  };

  const filteredCards = useMemo(() => {
    const query = normalizeText(searchQuery.trim());

    return CLINICAL_CARDS.filter((card) => {
      if (activeTab === 'saved' && !savedSet.has(card.id)) {
        return false;
      }

      if (selectedSemester !== 'all' && card.semester !== selectedSemester) {
        return false;
      }

      if (selectedSubjectId !== 'all' && card.subjectId !== selectedSubjectId) {
        return false;
      }

      if (selectedCategory !== 'all' && card.category !== selectedCategory) {
        return false;
      }

      if (onlyUnreviewed && reviewedSet.has(card.id)) {
        return false;
      }

      if (!query) {
        return true;
      }

      const subjectName = subjectMap.get(card.subjectId) ?? '';
      const haystack = normalizeText(
        [
          card.title,
          card.inOneSentence,
          card.memoryHook,
          card.watchOut,
          card.quickData ?? '',
          card.category,
          subjectName,
          `semestre ${card.semester}`,
          `sem ${card.semester}`,
          ...card.keywords,
        ].join(' ')
      );

      return haystack.includes(query);
    });
  }, [
    activeTab,
    onlyUnreviewed,
    reviewedSet,
    savedSet,
    searchQuery,
    selectedCategory,
    selectedSemester,
    selectedSubjectId,
    subjectMap,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedSemester !== 'all' ||
    selectedSubjectId !== 'all' ||
    selectedCategory !== 'all' ||
    onlyUnreviewed;

  const activeSubjectName =
    selectedSubjectId !== 'all' ? subjectMap.get(selectedSubjectId) ?? '' : '';

  const contextLabel = useMemo(() => {
    if (activeTab === 'saved') {
      return `Tus fichas guardadas (${filteredCards.length})`;
    }
    const base =
      selectedSemester !== 'all' && activeSubjectName
        ? `Semestre ${selectedSemester} · ${activeSubjectName}`
        : selectedSemester !== 'all'
          ? `Semestre ${selectedSemester} · Todas las materias`
          : activeSubjectName
            ? activeSubjectName
            : 'Carrera completa · 1º a 10º Semestre';

    return selectedCategory !== 'all' ? `${base} · ${selectedCategory}` : base;
  }, [activeSubjectName, activeTab, filteredCards.length, selectedCategory, selectedSemester]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 pb-24">
      {/* Encabezado limpio + Buscador global + Filtros rápidos */}
      <header className="bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-4 space-y-3.5">
          {/* Barra superior de marca y progreso */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 tracking-tight whitespace-nowrap truncate">
                Memoria Clínica 24/7
              </h1>
              <p className="text-xs text-slate-500">
                Carrera Completa · {SUBJECTS.length} materias · {CLINICAL_CARDS.length} fichas rápidas
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap shrink-0">
              <span className="text-emerald-700 font-semibold">
                {reviewedIds.length}/{CLINICAL_CARDS.length} repasadas
              </span>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="text-[#1D4ED8] font-semibold">
                {savedIds.length} guardadas
              </span>
            </div>
          </div>

          {/* Buscador global (oculto en pestaña Herramientas para enfoque directo) */}
          {activeTab !== 'tools' && (
            <>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="global-clinical-search" className="sr-only">
                  Buscar tema, fármaco, escala o semestre
                </label>
                <input
                  id="global-clinical-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="¿Qué olvidaste? Busca tema, fármaco, escala o semestre..."
                  className="w-full h-11 pl-10 pr-11 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#1D4ED8] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute right-0 top-1/2 -translate-y-1/2 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Filtros rápidos: Semestre + Materia */}
          <div className="space-y-2">
            <div
              role="group"
              aria-label="Filtrar por semestre"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap"
            >
              <button
                type="button"
                onClick={() => handleSelectSemester('all')}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  selectedSemester === 'all'
                    ? 'bg-[#1D4ED8] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                Todos
              </button>

              {SEMESTER_LIST.map((sem) => {
                const isSelected = selectedSemester === sem;
                return (
                  <button
                    key={sem}
                    type="button"
                    onClick={() => handleSelectSemester(sem)}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 tabular-nums transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#1D4ED8] text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                    }`}
                  >
                    Sem {sem}
                  </button>
                );
              })}
            </div>

            {activeTab !== 'semesters' && (
              <div
                role="group"
                aria-label="Filtrar por materia"
                className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-0.5 sm:flex-wrap"
              >
                <button
                  type="button"
                  onClick={() => setSelectedSubjectId('all')}
                  className={`min-h-[36px] px-3 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                    selectedSubjectId === 'all'
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  Todas las materias
                </button>

                {availableSubjects.map((subject) => {
                  const isSelected = selectedSubjectId === subject.id;
                  return (
                    <button
                      key={subject.id}
                      type="button"
                      onClick={() => setSelectedSubjectId(subject.id)}
                      className={`min-h-[36px] px-3 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 border ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {subject.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
            </>
          )}
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
        {activeTab === 'tools' ? (
          <ToolsHubView />
        ) : activeTab === 'semesters' ? (
          <div className="space-y-6">
            {searchQuery.trim() !== '' && (
              <section className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-slate-900">
                    Coincidencias rápidas ({filteredCards.length})
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab('quick')}
                    className="text-xs font-semibold text-[#1D4ED8] hover:underline min-h-[36px] px-2"
                  >
                    Ver en Consulta Rápida
                  </button>
                </div>

                {filteredCards.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredCards.slice(0, 6).map((card) => (
                      <ClinicalCardItem
                        key={card.id}
                        card={card}
                        subjectName={subjectMap.get(card.subjectId) ?? ''}
                        isSaved={savedSet.has(card.id)}
                        isReviewed={reviewedSet.has(card.id)}
                        onToggleSave={handleToggleSave}
                        onToggleReviewed={handleToggleReviewed}
                        onSelectSemester={(sem) => handleSelectSemesterAndConsult(sem)}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl border border-slate-200 p-6 text-center">
                    <p className="text-sm font-medium text-slate-700">
                      No encontramos fichas para "{searchQuery}" en este filtro.
                    </p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="mt-3 min-h-[44px] px-4 rounded-xl bg-slate-100 text-xs font-semibold text-slate-800 hover:bg-slate-200 transition-colors"
                    >
                      Mostrar toda la carrera
                    </button>
                  </div>
                )}
              </section>
            )}

            <SemesterMapView
              selectedSemester={selectedSemester}
              reviewedIds={reviewedSet}
              onSelectSubjectAndConsult={handleSelectSubjectAndConsult}
              onSelectSemesterAndConsult={handleSelectSemesterAndConsult}
            />
          </div>
        ) : (
          <div className="space-y-4">
            {/* Barra de contexto y filtro rápido por tipo de ficha */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">
                  {activeTab === 'saved' ? 'Mis Guardados' : 'Consulta Rápida'}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                  {contextLabel} · {filteredCards.length}{' '}
                  {filteredCards.length === 1 ? 'ficha' : 'fichas'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOnlyUnreviewed((prev) => !prev)}
                  aria-pressed={onlyUnreviewed}
                  className={`min-h-[40px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors whitespace-nowrap shrink-0 ${
                    onlyUnreviewed
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CheckCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Solo sin repasar</span>
                </button>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="min-h-[40px] px-3 rounded-xl text-xs font-semibold flex items-center gap-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Limpiar</span>
                  </button>
                )}
              </div>
            </div>

            {/* Filtro rápido por etiqueta de tipo de contenido */}
            <div
              role="group"
              aria-label="Filtrar por tipo de ficha"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap"
            >
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition-colors duration-150 ${
                  selectedCategory === 'all'
                    ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                Todos los tipos
              </button>

              {CARD_CATEGORIES.map((category) => {
                const config = CATEGORY_CONFIG[category];
                const Icon = config.icon;
                const isSelected = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 border transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isSelected ? 'text-white' : config.textClass
                      }`}
                      aria-hidden="true"
                    />
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Listado de fichas rápidas */}
            {filteredCards.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCards.map((card) => (
                  <ClinicalCardItem
                    key={card.id}
                    card={card}
                    subjectName={subjectMap.get(card.subjectId) ?? ''}
                    isSaved={savedSet.has(card.id)}
                    isReviewed={reviewedSet.has(card.id)}
                    onToggleSave={handleToggleSave}
                    onToggleReviewed={handleToggleReviewed}
                    onSelectSemester={(sem) => handleSelectSemester(sem)}
                  />
                ))}
              </div>
            ) : activeTab === 'saved' && savedIds.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-10 text-center max-w-lg mx-auto mt-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#1D4ED8] flex items-center justify-center mx-auto mb-4">
                  <Bookmark className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  Aún no has guardado fichas para repasar
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Toca el botón &ldquo;Guardar&rdquo; en cualquier concepto, fármaco o escala que
                  necesites tener a la mano antes de tu clase o práctica.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('quick')}
                  className="mt-5 min-h-[44px] px-5 rounded-xl bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-blue-800 transition-colors"
                >
                  Ir a Consulta Rápida
                </button>
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center max-w-lg mx-auto mt-6">
                <h3 className="text-base font-bold text-slate-900">
                  No hay fichas con estos filtros
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  Prueba borrando la búsqueda o cambiando de semestre, materia o tipo de ficha.
                </p>
                <button
                  type="button"
                  onClick={handleClearFilters}
                  className="mt-4 min-h-[44px] px-4 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
                >
                  Restablecer filtros
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Navegación inferior fija con 3 pestañas */}
      <BottomNav
        activeTab={activeTab}
        savedCount={savedIds.length}
        onChangeTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
