import React, { useState } from 'react';
import { RAPDefinition, RAPId, ApprenticeInfo, RapProgress, CompetencyDefinition, CompetencyId } from '../types';
import { BookOpen, Award, ShieldCheck, GraduationCap, Brain, Target, Layers, Search, CheckCircle2, EyeOff } from 'lucide-react';
import heroGestionImg from '../assets/images/hero_gestion_empresarial_1794454445941.jpg';

interface HomeOverviewProps {
  competencies: CompetencyDefinition[];
  activeCompetency: CompetencyDefinition | null;
  competenciesProgress: Record<string, Record<RAPId, RapProgress>>;
  onSelectCompetency: (competencyId: CompetencyId) => void;
  raps: RAPDefinition[];
  apprentice: ApprenticeInfo;
  rapsProgress?: Record<RAPId, RapProgress>;
  onSelectRapMode: (rapId: RAPId, mode: 'study' | 'evaluate') => void;
  onOpenApprenticeModal: () => void;
  onOpenKolbTest: () => void;
}

export const HomeOverview: React.FC<HomeOverviewProps> = ({
  competencies,
  activeCompetency,
  competenciesProgress,
  onSelectCompetency,
  raps,
  apprentice,
  rapsProgress = {} as Record<RAPId, RapProgress>,
  onSelectRapMode,
  onOpenApprenticeModal,
  onOpenKolbTest,
}) => {
  const [compSearch, setCompSearch] = useState('');
  const approvedCount = raps.filter(r => rapsProgress[r.id]?.isApproved).length;

  const filteredCompetencies = competencies.filter((c) => {
    const q = compSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      c.code.toLowerCase().includes(q) ||
      c.shortName.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.area.toLowerCase().includes(q)
    );
  });

  const totalProgramRapsApproved = competencies.reduce((sum, comp) => {
    const prog = competenciesProgress[comp.id];
    if (!prog) return sum;
    return sum + comp.raps.filter((r) => prog[r.id]?.isApproved).length;
  }, 0);

  if (competencies.length === 0 || !activeCompetency) {
    return (
      <div className="space-y-6">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xs text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
            <EyeOff className="w-7 h-7" />
          </div>
          <div className="max-w-xl mx-auto space-y-2">
            <div className="text-xs font-bold uppercase tracking-wider text-[#007832]">
              Tecnólogo en Gestión Empresarial · Cód. 621201
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#00324D] font-display">
              No hay competencias visibles en este momento
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              El Administrador SENA ha ocultado temporalmente las competencias del programa. Comuníquese con su instructor o ingrese con el rol Administrador desde <strong>Configuración</strong> para habilitar las competencias disponibles.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Competency Selector Catalog (Programa 621201) */}
      <section className="p-5 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#007832] flex flex-wrap items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#39A900]" />
              <span>Tecnólogo En Gestión Empresarial: Competencias y Evidencias de Conocimiento</span>
              <span>·</span>
              <span className="tabular-nums">{totalProgramRapsApproved}/{competencies.length * 4} RAPs Aprobados</span>
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#00324D] mt-0.5 font-display">
              Seleccione la Competencia a Estudiar y Evaluar ({competencies.length} {competencies.length === 1 ? 'Competencia Disponible' : 'Competencias Disponibles'})
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={compSearch}
              onChange={(e) => setCompSearch(e.target.value)}
              placeholder="Filtrar por código, área o nombre..."
              className="w-full pl-9 pr-3 py-2 text-xs border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#39A900] bg-slate-50 focus:bg-white text-slate-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {filteredCompetencies.map((comp) => {
            const isActive = comp.id === activeCompetency.id;
            const prog = competenciesProgress[comp.id];
            const compApproved = prog ? comp.raps.filter((r) => prog[r.id]?.isApproved).length : 0;
            const isCompComplete = compApproved === comp.raps.length;

            return (
              <button
                key={comp.id}
                onClick={() => onSelectCompetency(comp.id)}
                className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between cursor-pointer ${
                  isActive
                    ? 'bg-emerald-50/70 border-[#39A900] ring-2 ring-[#39A900]/25 shadow-xs'
                    : 'bg-slate-50/50 border-slate-200 hover:border-slate-300 hover:bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                      isActive ? 'bg-[#39A900] text-white' : 'bg-slate-200/80 text-slate-700'
                    }`}>
                      {comp.code}
                    </span>
                    <span className={`text-[10px] font-bold tabular-nums flex items-center gap-0.5 ${
                      isCompComplete ? 'text-[#007832]' : 'text-slate-500'
                    }`}>
                      {isCompComplete && <CheckCircle2 className="w-3 h-3 text-[#39A900]" />}
                      {compApproved}/4 RAPs
                    </span>
                  </div>
                  <div className={`text-xs font-extrabold leading-snug ${
                    isActive ? 'text-[#00324D]' : 'text-slate-800'
                  }`}>
                    {comp.shortName}
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 mt-1.5 truncate">
                  {comp.area}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Hero Banner Section */}
      <div className="rounded-3xl bg-gradient-to-br from-[#00324D] via-[#002235] to-[#001724] text-white p-8 sm:p-10 relative overflow-hidden shadow-lg border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="bg-[#39A900] text-white px-3 py-1 rounded-full font-mono text-[11px] font-bold">
                COMPETENCIA CÓD: {activeCompetency.code}
              </span>
              <span className="text-slate-300">·</span>
              <span className="text-slate-200">{activeCompetency.program}</span>
              <span className="text-slate-300">·</span>
              <span className="text-emerald-400 font-medium">Nivel {activeCompetency.level} ({activeCompetency.totalHours}h)</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white font-display">
              {activeCompetency.name.charAt(0).toUpperCase() + activeCompetency.name.slice(1).toLowerCase()}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {activeCompetency.description} Estudie los módulos teóricos, practique en el simulador aplicado y certifique sus resultados con constancias oficiales (≥ {activeCompetency.passingScorePercentage}%).
            </p>

            {/* Apprentice quick badge + Kolb Profile status */}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="px-3.5 py-2 rounded-xl bg-white/10 border border-white/15 backdrop-blur-xs text-xs flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#39A900]" />
                <span className="text-slate-200">Aprendiz:</span>
                <strong className="text-white">{apprentice.fullName}</strong>
                <span className="text-slate-400">({apprentice.docType} {apprentice.docNumber})</span>
                <span className="text-emerald-400 font-mono">Ficha: {apprentice.ficha}</span>
              </div>

              {apprentice.kolbResult ? (
                <button
                  onClick={onOpenKolbTest}
                  className="px-3.5 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-xs flex items-center gap-2 hover:bg-emerald-900 transition-colors cursor-pointer"
                >
                  <Brain className="w-4 h-4 text-[#39A900]" />
                  <span className="text-slate-300">Estilo Kolb:</span>
                  <strong className="text-emerald-300 font-bold">{apprentice.kolbResult.style}</strong>
                </button>
              ) : (
                <button
                  onClick={onOpenKolbTest}
                  className="px-3.5 py-2 rounded-xl bg-blue-900/60 border border-blue-400/30 text-xs flex items-center gap-2 hover:bg-blue-800 transition-colors text-blue-200 cursor-pointer animate-pulse"
                >
                  <Brain className="w-4 h-4 text-blue-400" />
                  <span>Realizar Test de Kolb</span>
                </button>
              )}

              <button
                onClick={onOpenApprenticeModal}
                className="text-xs text-[#39A900] hover:text-emerald-300 font-semibold underline underline-offset-4 transition-colors cursor-pointer"
              >
                Actualizar ficha
              </button>
            </div>
          </div>

          {/* Hero Visual Image Asset */}
          <div className="lg:col-span-5 relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-slate-900 group">
              <img
                src={heroGestionImg}
                alt={`Aprendices SENA estudiando ${activeCompetency.shortName}`}
                referrerPolicy="no-referrer"
                className="w-full h-64 sm:h-72 object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="p-3 bg-slate-900/90 text-white text-[11px] flex items-center justify-between gap-2 border-t border-white/10">
                <span className="font-semibold text-emerald-400 truncate">{activeCompetency.area}</span>
                <span className="text-slate-300 truncate">{activeCompetency.normativeStandards.slice(0, 2).join(' · ')}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RAPs Cards Section */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#007832] flex items-center gap-2">
              <span>Estructura Curricular · Cód. {activeCompetency.code}</span>
              <span>·</span>
              <span className="tabular-nums">Progreso: {approvedCount} de {raps.length} RAPs Aprobados</span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#00324D] mt-1 font-display">
              Resultados de Aprendizaje (RAP) · {activeCompetency.shortName}
            </h2>
            <p className="text-xs text-slate-600 mt-1">
              Evaluaciones diferenciadas por estilo de Kolb. <strong>Con solo aprobar una de las pruebas diferenciadas por RAP (≥ {activeCompetency.passingScorePercentage}%), el RAP queda aprobado.</strong>
            </p>
          </div>

          <div className="text-xs text-slate-500 font-medium">
            Criterio de Evaluación: <strong>Aprobado ≥ {activeCompetency.passingScorePercentage}%</strong>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {raps.map((rap) => {
            const progress = rapsProgress[rap.id];
            const isApproved = progress?.isApproved;

            return (
              <div
                key={rap.id}
                className={`p-6 rounded-2xl bg-white border transition-all flex flex-col justify-between group ${
                  isApproved ? 'border-emerald-300 ring-1 ring-emerald-200' : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span className="px-2.5 py-1 rounded-md text-xs font-mono font-bold bg-[#39A900]/15 text-[#007832]">
                      {rap.code}
                    </span>
                    <div className="flex items-center gap-2 text-xs">
                      {isApproved ? (
                        <span className="text-[11px] font-bold text-emerald-800 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-md flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#39A900]" />
                          <span>Aprobado ({progress.approvedByStyle})</span>
                        </span>
                      ) : (
                        <span className="text-slate-400 text-[11px]">4 Pruebas Kolb</span>
                      )}
                      <span>·</span>
                      <span className="text-slate-500">{rap.durationHours}h</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-[#00324D] group-hover:text-[#007832] transition-colors">
                    {rap.title}
                  </h3>

                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {rap.learningOutcome}
                </p>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap gap-2 text-[11px] text-slate-500">
                  {rap.topics.map((t, tIdx) => (
                    <span key={tIdx} className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                      {t.title.split('. ')[1] || t.title}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons for Each RAP: Estudiar y Evaluar */}
              <div className="mt-6 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3">
                <button
                  onClick={() => onSelectRapMode(rap.id, 'study')}
                  className="py-2.5 px-3 text-xs font-bold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all flex items-center justify-center gap-1.5"
                >
                  <BookOpen className="w-4 h-4 text-[#007832]" />
                  <span>Estudiar</span>
                </button>

                <button
                  onClick={() => onSelectRapMode(rap.id, 'evaluate')}
                  className="py-2.5 px-3 text-xs font-bold text-white bg-[#39A900] hover:bg-[#007832] rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 hover:scale-[1.02]"
                >
                  <Award className="w-4 h-4" />
                  <span>Evaluar</span>
                </button>
              </div>
            </div>
          );
        })}
        </div>
      </div>

      {/* Institutional Quality Framework Footer Banner */}
      <div className="p-6 sm:p-8 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#39A900] shrink-0 font-bold">
            1
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-0.5">Enfoque por Competencias</h4>
            <p className="text-[11px] leading-relaxed">
              Formación integral que articula saber, saber hacer y saber ser bajo el modelo pedagógico del SENA y la normatividad ISO vigente.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#39A900] shrink-0 font-bold">
            2
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-0.5">Evaluación Objetiva y Formativa</h4>
            <p className="text-[11px] leading-relaxed">
              Reactivos basados en situaciones y estudios de casos empresariales colombianos con retroalimentación inmediata por cada respuesta.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#39A900] shrink-0 font-bold">
            3
          </div>
          <div>
            <h4 className="font-bold text-slate-900 mb-0.5">Certificación con Validez</h4>
            <p className="text-[11px] leading-relaxed">
              Generación de constancias oficiales imprimibles y descargables con desglose pormenorizado y código de verificación institucional.
            </p>
          </div>
        </div>
      </div>

      {/* Matriz Pedagógica: Técnicas e Instrumentos de Evaluación por Estilo Kolb */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#007832] flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-[#39A900]" />
              <span>Modelo de Evaluación por Competencias · FPI SENA</span>
            </div>
            <h3 className="text-lg font-extrabold text-[#00324D] mt-0.5">
              Técnicas e Instrumentos de Evaluación Diferenciados por Estilo de Aprendizaje
            </h3>
            <p className="text-xs text-slate-600 mt-1">
              Cada estilo cuenta con una <strong>técnica pedagógica especializada</strong> diseñada para medir el desempeño con el instrumento más útil y pertinente a su perfil cognitivo:
            </p>
          </div>
          <span className="text-[11px] font-bold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200 self-start md:self-auto shrink-0">
            Regla: Aprobado con ≥ 70% en 1 sola prueba
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5 mt-4">
          {/* Acomodador */}
          <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 border border-emerald-300">
                  Acomodador
                </span>
                <span className="text-[10px] font-bold text-emerald-700">Desempeño</span>
              </div>
              <div className="text-xs font-bold text-[#00324D] mb-1">
                Simulación de Incidentes Críticos
              </div>
              <div className="text-[11px] text-slate-600 leading-snug">
                <strong className="text-slate-700">Técnica:</strong> Simulación de contingencias operativas en tiempo real.
              </div>
              <div className="text-[11px] text-slate-600 leading-snug mt-1">
                <strong className="text-slate-700">Instrumento:</strong> Guía de decisión inmediata en piso.
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-emerald-200/60 text-[10px] text-emerald-800 font-medium italic">
              "Aprende haciendo y respondiendo a imprevistos operativos en planta."
            </div>
          </div>

          {/* Divergente */}
          <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-blue-100 text-blue-800 border border-blue-300">
                  Divergente
                </span>
                <span className="text-[10px] font-bold text-blue-700">Colaborativo</span>
              </div>
              <div className="text-xs font-bold text-[#00324D] mb-1">
                Estudio de Caso Organizacional
              </div>
              <div className="text-[11px] text-slate-600 leading-snug">
                <strong className="text-slate-700">Técnica:</strong> Análisis holístico de clima y partes interesadas.
              </div>
              <div className="text-[11px] text-slate-600 leading-snug mt-1">
                <strong className="text-slate-700">Instrumento:</strong> Rúbrica de criterios cualitativos e innovación.
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-blue-200/60 text-[10px] text-blue-800 font-medium italic">
              "Aprende integrando múltiples perspectivas humanas y empatía."
            </div>
          </div>

          {/* Convergente */}
          <div className="p-4 rounded-2xl bg-teal-50/50 border border-teal-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-teal-100 text-teal-800 border border-teal-300">
                  Convergente
                </span>
                <span className="text-[10px] font-bold text-teal-700">Técnico</span>
              </div>
              <div className="text-xs font-bold text-[#00324D] mb-1">
                Modelado Cuantitativo & 5W2H
              </div>
              <div className="text-[11px] text-slate-600 leading-snug">
                <strong className="text-slate-700">Técnica:</strong> Resolución deductiva de problemas y fórmulas.
              </div>
              <div className="text-[11px] text-slate-600 leading-snug mt-1">
                <strong className="text-slate-700">Instrumento:</strong> Cuestionario de casos cuantitativos y planes 5W2H.
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-teal-200/60 text-[10px] text-teal-800 font-medium italic">
              "Aprende aplicando lógica deductiva, métricas y datos cuantitativos."
            </div>
          </div>

          {/* Asimilador */}
          <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-indigo-100 text-indigo-800 border border-indigo-300">
                  Asimilador
                </span>
                <span className="text-[10px] font-bold text-indigo-700">Sistémico</span>
              </div>
              <div className="text-xs font-bold text-[#00324D] mb-1">
                Auditoría de Conformidad Normativa
              </div>
              <div className="text-[11px] text-slate-600 leading-snug">
                <strong className="text-slate-700">Técnica:</strong> Verificación de estándares ISO (9001/19011) y PHVA.
              </div>
              <div className="text-[11px] text-slate-600 leading-snug mt-1">
                <strong className="text-slate-700">Instrumento:</strong> Lista maestra de verificación y coherencia estructural.
              </div>
            </div>
            <div className="mt-3 pt-2 border-t border-indigo-200/60 text-[10px] text-indigo-800 font-medium italic">
              "Aprende estructurando modelos conceptuales y taxonomías normativas."
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
