import React, { useState, useEffect } from 'react';
import { CheckCircle2, AlertCircle, RefreshCw, Sparkles, BookOpen } from 'lucide-react';
import { CompetencySimulatorConfig } from '../../types';

interface CompetencyPracticeSimulatorProps {
  config: CompetencySimulatorConfig;
  rapCode: string;
  rapShortName: string;
}

export const CompetencyPracticeSimulator: React.FC<CompetencyPracticeSimulatorProps> = ({
  config,
  rapCode,
  rapShortName,
}) => {
  const buildEmptyAssignments = (items: CompetencySimulatorConfig['items']) => {
    const initial: Record<string, string | null> = {};
    items.forEach((item) => {
      initial[item.id] = null;
    });
    return initial;
  };

  const [userAssignments, setUserAssignments] = useState<Record<string, string | null>>(() =>
    buildEmptyAssignments(config.items)
  );
  const [showResults, setShowResults] = useState(false);
  const [activeGuideId, setActiveGuideId] = useState<string>(config.categories[0]?.id || '');

  useEffect(() => {
    setUserAssignments(buildEmptyAssignments(config.items));
    setShowResults(false);
    setActiveGuideId(config.categories[0]?.id || '');
  }, [config]);

  const handleSelect = (itemId: string, categoryId: string) => {
    setUserAssignments((prev) => ({
      ...prev,
      [itemId]: categoryId,
    }));
    setShowResults(false);
  };

  const resetSimulator = () => {
    setUserAssignments(buildEmptyAssignments(config.items));
    setShowResults(false);
  };

  const completedCount = Object.values(userAssignments).filter((v) => v !== null).length;
  const correctCount = config.items.filter((item) => userAssignments[item.id] === item.category).length;
  const activeGuideCategory =
    config.categories.find((c) => c.id === activeGuideId) || config.categories[0];

  const getSelectedButtonClass = (colorClass: string): string => {
    if (colorClass.includes('emerald')) return 'bg-emerald-600 text-white border-emerald-600';
    if (colorClass.includes('amber')) return 'bg-amber-600 text-white border-amber-600';
    if (colorClass.includes('rose')) return 'bg-rose-600 text-white border-rose-600';
    if (colorClass.includes('violet') || colorClass.includes('purple')) {
      return 'bg-violet-600 text-white border-violet-600';
    }
    if (colorClass.includes('blue') || colorClass.includes('sky') || colorClass.includes('cyan')) {
      return 'bg-blue-600 text-white border-blue-600';
    }
    return 'bg-[#00324D] text-white border-[#00324D]';
  };

  const getCategoryLabel = (catId: string): string => {
    return config.categories.find((c) => c.id === catId)?.shortLabel || catId;
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="p-5 bg-gradient-to-r from-emerald-50 via-slate-50 to-white border-b border-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              <span>Taller Práctico Interactivo</span>
              <span>·</span>
              <span>
                {rapCode}: {rapShortName}
              </span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mt-1">{config.title}</h3>
            <p className="text-sm text-slate-600 mt-1 max-w-3xl">{config.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={resetSimulator}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
            <button
              onClick={() => setShowResults(true)}
              disabled={completedCount === 0}
              className={`px-4 py-2 text-xs font-semibold rounded-lg shadow-sm transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${
                completedCount === config.items.length
                  ? 'bg-[#39A900] hover:bg-[#007832] text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              Verificar Taller ({completedCount}/{config.items.length})
            </button>
          </div>
        </div>
      </div>

      {/* Items to classify */}
      <div className="p-6">
        <div className="text-xs font-medium text-slate-500 mb-4 flex flex-wrap items-center gap-2">
          <span>{config.instruction}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config.items.map((item, idx) => {
            const currentSelection = userAssignments[item.id];
            const isEvaluated = showResults;
            const isCorrect = currentSelection === item.category;

            return (
              <div
                key={item.id}
                className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
                  isEvaluated
                    ? isCorrect
                      ? 'bg-emerald-50/60 border-emerald-300'
                      : 'bg-rose-50/60 border-rose-300'
                    : currentSelection
                    ? 'bg-slate-50 border-slate-300'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded tabular-nums">
                      Situación #{idx + 1}
                    </span>
                    {item.contextTag && (
                      <span className="text-[11px] text-slate-500">{item.contextTag}</span>
                    )}
                  </div>

                  <p className="text-sm font-medium text-slate-800 leading-snug mb-3">
                    {item.prompt}
                  </p>
                </div>

                <div>
                  {/* Category selection buttons */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    {config.categories.map((cat) => {
                      const isSelected = currentSelection === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => handleSelect(item.id, cat.id)}
                          className={`flex-1 min-w-[110px] py-1.5 px-2 text-xs font-semibold rounded border transition-colors cursor-pointer ${
                            isSelected
                              ? getSelectedButtonClass(cat.colorClass)
                              : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                          }`}
                        >
                          {cat.shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  {/* Feedback */}
                  {isEvaluated && (
                    <div
                      className={`mt-3 pt-2 text-xs border-t ${
                        isCorrect
                          ? 'text-emerald-800 border-emerald-200'
                          : 'text-rose-800 border-rose-200'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-semibold mb-0.5">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>¡Correcto! ({getCategoryLabel(item.category)})</span>
                          </>
                        ) : (
                          <>
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                            <span>Categoría correcta: {getCategoryLabel(item.category)}</span>
                          </>
                        )}
                      </div>
                      <p className="text-[12px] opacity-90">{item.feedback}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Score Banner */}
        {showResults && (
          <div className="mt-6 p-4 rounded-xl bg-slate-900 text-white flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                Resultado del Taller Práctico
              </div>
              <div className="text-lg font-bold mt-0.5 tabular-nums">
                Puntaje Obtenido: {correctCount} de {config.items.length} aciertos (
                {Math.round((correctCount / Math.max(config.items.length, 1)) * 100)}%)
              </div>
              <p className="text-xs text-slate-300 mt-1">
                {correctCount >= Math.ceil(config.items.length * 0.8)
                  ? '¡Excelente dominio técnico! Ha aplicado con precisión los criterios del resultado de aprendizaje.'
                  : 'Buen ejercicio. Revise la retroalimentación de los casos no acertados antes de presentar la evaluación oficial.'}
              </p>
            </div>
            <div className="text-right">
              <span
                className={`px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                  correctCount >= Math.ceil(config.items.length * 0.65)
                    ? 'bg-[#39A900] text-white'
                    : 'bg-amber-500 text-slate-900'
                }`}
              >
                {correctCount >= Math.ceil(config.items.length * 0.65)
                  ? 'Competencia en Progreso'
                  : 'Reforzar Conceptos'}
              </span>
            </div>
          </div>
        )}

        {/* Reference Guide */}
        {config.categories.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#39A900]" />
                  Guía Rápida de Criterios Técnicos
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Consulte el alcance y aplicación de cada categoría utilizada en este taller:
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-lg">
                {config.categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveGuideId(cat.id)}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all cursor-pointer ${
                      activeGuideCategory?.id === cat.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {activeGuideCategory && (
              <div className={`p-4 rounded-xl border ${activeGuideCategory.colorClass}`}>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{activeGuideCategory.label}</span>
                </div>
                <p className="text-sm font-medium leading-relaxed">
                  {activeGuideCategory.description}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
