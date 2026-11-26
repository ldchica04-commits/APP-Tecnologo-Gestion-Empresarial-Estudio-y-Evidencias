import { CompetencyDefinition, RAPId, RapProgress, ApprenticeRecord } from '../types';
import { COMPETENCY_INFO, RAPS_DATA } from './senaData';
import { COMP_210601014 } from './competencies/comp_210601014';
import { COMP_210601001 } from './competencies/comp_210601001';
import { COMP_210201024 } from './competencies/comp_210201024';
import { COMP_210301019 } from './competencies/comp_210301019';
import { COMP_260101016 } from './competencies/comp_260101016';
import { COMP_210601010 } from './competencies/comp_210601010';
import { COMP_210601002 } from './competencies/comp_210601002';
import { COMP_210601013 } from './competencies/comp_210601013';
import { COMP_210601004 } from './competencies/comp_210601004';

export const DEFAULT_COMPETENCY_ID = '210601003';

export const COMP_210601003: CompetencyDefinition = {
  id: DEFAULT_COMPETENCY_ID,
  code: COMPETENCY_INFO.code,
  name: COMPETENCY_INFO.name,
  shortName: 'Mejoramiento Organizacional',
  area: 'Calidad, Procesos y Auditoría',
  description:
    'Diagnóstico organizacional (DOFA, PESTEL, Porter), diseño y optimización de procesos (SIPOC, BPMN), auditoría de calidad ISO 19011 e indicadores de gestión BSC/KPI.',
  program: COMPETENCY_INFO.program,
  programCode: COMPETENCY_INFO.programCode,
  level: COMPETENCY_INFO.level,
  institution: COMPETENCY_INFO.institution,
  totalHours: 192,
  passingScorePercentage: COMPETENCY_INFO.passingScorePercentage,
  normativeStandards: ['ISO 9001:2015', 'ISO 19011:2018', 'ISO/TR 10013', 'ANSI/ISO 5807'],
  raps: RAPS_DATA,
};

export const COMPETENCIES_CATALOG: CompetencyDefinition[] = [
  COMP_210601003,
  COMP_210601014,
  COMP_210601001,
  COMP_210201024,
  COMP_210301019,
  COMP_260101016,
  COMP_210601010,
  COMP_210601002,
  COMP_210601013,
  COMP_210601004,
];

export function getCompetencyById(id?: string): CompetencyDefinition {
  if (!id) return COMP_210601003;
  return COMPETENCIES_CATALOG.find((c) => c.id === id || c.code === id) || COMP_210601003;
}

export const createEmptyRapsProgress = (): Record<RAPId, RapProgress> => ({
  rap1: { rapId: 'rap1', isApproved: false, bestPercentage: 0, attemptsByStyle: {} },
  rap2: { rapId: 'rap2', isApproved: false, bestPercentage: 0, attemptsByStyle: {} },
  rap3: { rapId: 'rap3', isApproved: false, bestPercentage: 0, attemptsByStyle: {} },
  rap4: { rapId: 'rap4', isApproved: false, bestPercentage: 0, attemptsByStyle: {} },
});

export function normalizeCompetenciesProgress(
  record?: Partial<ApprenticeRecord> | null,
  fallbackLegacyRapsProgress?: Record<RAPId, RapProgress>
): Record<string, Record<RAPId, RapProgress>> {
  const result: Record<string, Record<RAPId, RapProgress>> = {};
  if (record?.competenciesProgress && typeof record.competenciesProgress === 'object') {
    for (const [compId, prog] of Object.entries(record.competenciesProgress)) {
      if (prog && typeof prog === 'object') {
        result[compId] = {
          ...createEmptyRapsProgress(),
          ...prog,
        };
      }
    }
  }
  const legacyDefault = record?.rapsProgress || fallbackLegacyRapsProgress;
  if (legacyDefault && !result[DEFAULT_COMPETENCY_ID]) {
    result[DEFAULT_COMPETENCY_ID] = {
      ...createEmptyRapsProgress(),
      ...legacyDefault,
    };
  }
  return result;
}
