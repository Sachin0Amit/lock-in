import type { Lesson } from '../../../src/data/library/types'

const therm6BBlocks: Lesson['blocks'] = []

export const lessonTherm6B: Lesson = {
  id: 'therm-tds-relations',
  number: '6.2',
  title: 'The TdS Relations',
  concepts: [
    'the first TdS relation',
    'the second TdS relation',
    'ideal-gas entropy change',
    'relative pressure',
    'incompressible substances',
    'cp and cv',
    'the air register',
  ],
  objectives: [
    'derive both TdS relations from the closed-system energy balance on a reversible path',
    'compute entropy change of ideal gases from T,P and from T,v',
    'price the air register (R 0.287, cp 1.005, cv 0.718, gamma 1.4)',
    'compute entropy change of incompressible liquids and solids from c ln(T2/T1)',
    'explain why Pr-ratio craft replaces the tables for isentropic air work',
    'show both TdS routes agree on fixed states',
  ],
  prerequisites: ['therm-entropy-earned-from-inequality', 'therm-work-heat-path-functions'],
  sources: ['thermo-ch06-ground'],
  blocks: therm6BBlocks,
}
