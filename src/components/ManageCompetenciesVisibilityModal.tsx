import React, { useMemo, useState } from 'react';
import { CompetencyDefinition, CompetencyId } from '../types';
import {
  Eye,
  EyeOff,
  X,
  Search,
  Layers,
  ShieldCheck,
  Save,
  CheckCircle2,
  AlertTriangle,
  Clock,
} from 'lucide-react';

interface ManageCompetenciesVisibilityModalProps {
  competencies: CompetencyDefinition[];
  visibleCompetencyIds: CompetencyId[];
  onSaveVisibility: (nextVisibleIds: CompetencyId[]) => Promise<void> | void;
  onClose: () => void;
}

export const ManageCompetenciesVisibilityModal: React.FC<ManageCompetenciesVisibilityModalProps> = ({
  competencies,
  visibleCompetencyIds,
  onSaveVisibility,
  onClose,
}) => {
  const [draftVisibleIds, setDraftVisibleIds] = useState<CompetencyId[]>(() =>
    Array.from(new Set(visibleCompetencyIds))
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

  const filteredCompetencies = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return competencies;
    return competencies.filter(
      (comp) =>
        comp.code.toLowerCase().includes(q) ||
        comp.shortName.toLowerCase().includes(q) ||
        comp.name.toLowerCase().includes(q) ||
        comp.area.toLowerCase().includes(q)
    );
  }, [competencies, searchTerm]);

  const hasChanges = useMemo(() => {
    const currentSet = new Set(visibleCompetencyIds);
    const draftSet = new Set(draftVisibleIds);
    if (currentSet.size !== draftSet.size) return true;
    for (const id of draftSet) {
      if (!currentSet.has(id)) return true;
    }
    return false;
  }, [visibleCompetencyIds, draftVisibleIds]);

  const handleToggleCompetency = (compId: CompetencyId) => {
    setSaveSuccess(false);
    setSaveError('');
    setDraftVisibleIds((prev) =>
      prev.includes(compId) ? prev.filter((id) => id !== compId) : [...prev, compId]
    );
  };

  const handleShowAll = () => {
    setSaveSuccess(false);
    setSaveError('');
    setDraftVisibleIds(competencies.map((c) => c.id));
  };

  const handleHideAll = () => {
    setSaveSuccess(false);
    setSaveError('');
    setDraftVisibleIds([]);
  };

  const handleOnlyDefault = () => {
    setSaveSuccess(false);
    setSaveError('');
    const defaultComp = competencies.find((c) => c.id === '210601003') || competencies[0];
    setDraftVisibleIds(defaultComp ? [defaultComp.id] : []);
  };

  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    setSaveError('');
    try {
      await onSaveVisibility(draftVisibleIds);
      setSaveSuccess(true);
    } catch (err) {
      console.error('Error guardando visibilidad de competencias:', err);
      setSaveError('No se pudo guardar la configuración en el servidor. Intente nuevamente.');
    } finally {
      setIsSaving(false);
    }
  };

  const visibleCount = draftVisibleIds.length;
  const hiddenCount = competencies.length - visibleCount;

  return (
    <div className="fixed inset-0 z-60 overflow-y-auto bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 no-print">
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col font-sans">
        {/* Header Bar */}
        <div className="px-6 py-4.5 bg-[#00324D] text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-[#39A900] text-white shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] bg-slate-800 text-emerald-300 font-mono px-2 py-0.5 rounded border border-slate-700 font-bold uppercase tracking-wider flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Rol Administrador (ADMON)
                </span>
                <span className="text-[10px] bg-emerald-950/80 text-emerald-300 px-2 py-0.5 rounded border border-emerald-800 font-bold tabular-nums">
                  {visibleCount} Visibles · {hiddenCount} Ocultas
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-white font-display mt-0.5">
                Control de Visibilidad de Competencias (Programa 621201)
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
            aria-label="Cerrar control de visibilidad de competencias"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Controls & Bulk Actions Bar */}
        <div className="p-4 sm:p-5 bg-slate-50 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3 shrink-0">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar competencia por código, nombre o área..."
              className="w-full pl-9.5 pr-4 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#39A900] bg-white text-slate-900 font-medium"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleShowAll}
              className="px-3 py-2 text-xs font-bold text-[#007832] bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Mostrar Todas ({competencies.length})</span>
            </button>

            <button
              type="button"
              onClick={handleOnlyDefault}
              className="px-3 py-2 text-xs font-bold text-[#00324D] bg-white hover:bg-slate-100 border border-slate-300 rounded-xl transition-colors cursor-pointer"
            >
              Solo Cód. 210601003
            </button>

            <button
              type="button"
              onClick={handleHideAll}
              className="px-3 py-2 text-xs font-bold text-slate-600 bg-white hover:bg-rose-50 hover:text-rose-700 border border-slate-300 hover:border-rose-300 rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>Ocultar Todas</span>
            </button>
          </div>
        </div>

        {/* Status Alerts */}
        {(visibleCount === 0 || saveSuccess || saveError) && (
          <div className="px-4 sm:px-6 pt-4 space-y-2 shrink-0">
            {visibleCount === 0 && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 text-xs text-amber-900 font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  Ha marcado todas las competencias como ocultas. Los aprendices no verán ninguna competencia disponible hasta que habilite al menos una.
                </span>
              </div>
            )}

            {saveSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-xs text-[#007832] font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#39A900] shrink-0" />
                <span>
                  ¡Visibilidad actualizada! Los cambios ya están sincronizados para todos los aprendices en la plataforma.
                </span>
              </div>
            )}

            {saveError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-bold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{saveError}</span>
              </div>
            )}
          </div>
        )}

        {/* Competencies List */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-2.5">
          {filteredCompetencies.length === 0 ? (
            <div className="py-10 text-center text-xs text-slate-500 italic bg-slate-50 rounded-xl border border-slate-200">
              No se encontraron competencias con ese criterio de búsqueda.
            </div>
          ) : (
            filteredCompetencies.map((comp) => {
              const isVisible = draftVisibleIds.includes(comp.id);

              return (
                <div
                  key={comp.id}
                  onClick={() => handleToggleCompetency(comp.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggleCompetency(comp.id);
                    }
                  }}
                  className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer ${
                    isVisible
                      ? 'bg-white border-emerald-300 shadow-2xs hover:border-[#39A900]'
                      : 'bg-slate-50/80 border-slate-200 opacity-80 hover:opacity-100 hover:border-slate-300'
                  }`}
                >
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[11px] font-mono font-bold px-2 py-0.5 rounded ${
                          isVisible
                            ? 'bg-[#39A900] text-white'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        Cód. {comp.code}
                      </span>
                      <span className="text-xs font-extrabold text-[#00324D]">
                        {comp.shortName}
                      </span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        · {comp.area}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                        <Clock className="w-3 h-3" />
                        {comp.totalHours}h · {comp.raps.length} RAPs
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 leading-snug">
                      {comp.name}
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-3 shrink-0">
                    <span
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-colors ${
                        isVisible
                          ? 'bg-emerald-50 text-[#007832] border-emerald-300'
                          : 'bg-slate-200/70 text-slate-600 border-slate-300'
                      }`}
                    >
                      {isVisible ? (
                        <>
                          <Eye className="w-3.5 h-3.5 text-[#39A900]" />
                          <span>Visible</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-3.5 h-3.5 text-slate-500" />
                          <span>Oculta</span>
                        </>
                      )}
                    </span>

                    <div
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors flex items-center ${
                        isVisible ? 'bg-[#39A900] justify-end' : 'bg-slate-300 justify-start'
                      }`}
                    >
                      <span className="w-5 h-5 rounded-full bg-white shadow-xs block" />
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Bar */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
          <p className="text-[11px] text-slate-500">
            Solo las competencias marcadas como <strong>Visibles</strong> aparecerán disponibles para los aprendices en el inicio y selector del programa.
          </p>

          <div className="flex items-center justify-end gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl cursor-pointer"
            >
              Cerrar
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving || !hasChanges}
              className="px-5 py-2 text-xs font-bold text-white bg-[#39A900] hover:bg-[#007832] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? 'Guardando...' : 'Guardar Visibilidad'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
