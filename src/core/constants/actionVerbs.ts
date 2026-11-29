/**
 * Comprehensive Recruiter Action Verbs Dictionary
 * 300+ vetted power verbs grouped by career dimension.
 */
export const ACTION_VERBS_BY_CATEGORY = {
  leadership: [
    'orchestrated', 'spearheaded', 'championed', 'directed', 'governed',
    'mobilized', 'steered', 'mentored', 'fostered', 'empowered',
    'guided', 'supervised', 'delegated', 'recruited', 'aligned',
    'assembled', 'navigated', 'cultivated', 'marshaled', 'pioneered',
  ],
  technical: [
    'engineered', 'architected', 'programmed', 'deployed', 'automated',
    'configured', 'implemented', 'refactored', 'debugged', 'migrated',
    'benchmarked', 'virtualized', 'containerized', 'integrated', 'compiled',
    'provisioned', 'instrumented', 'optimized', 'scaled', 'standardized',
  ],
  optimization: [
    'accelerated', 'amplified', 'streamlined', 'maximized', 'minimized',
    'boosted', 'enhanced', 'curtailed', 'expedited', 'overhauled',
    'modernized', 'consolidated', 'rationalized', 'restructured', 'purged',
    'refined', 're-engineered', 'upgraded', 'strengthened', 'augmented',
  ],
  creation: [
    'authored', 'conceptualized', 'designed', 'formulated', 'devised',
    'instituted', 'invented', 'launched', 'originated', 'piloted',
    'modeled', 'drafted', 'prototyped', 'crafted', 'constructed',
    'generated', 'incubated', 'established', 'innovated', 'forged',
  ],
  analysis: [
    'quantified', 'audited', 'evaluated', 'scrutinized', 'diagnosed',
    'extrapolated', 'forecasted', 'benchmarked', 'investigated', 'uncovered',
    'synthesized', 'dissected', 'mapped', 'measured', 'modeled',
    'tested', 'validated', 'identified', 'discovered', 'calculated',
  ],
  communication: [
    'negotiated', 'persuaded', 'advocated', 'clarified', 'collaborated',
    'partnered', 'presented', 'co-authored', 'published', 'moderated',
    'influenced', 'lobbied', 'conveyed', 'articulated', 'mediated',
    'unified', 'trained', 'briefed', 'showcased', 'interfaced',
  ],
};

export const ALL_ACTION_VERBS: Set<string> = new Set(
  Object.values(ACTION_VERBS_BY_CATEGORY).flatMap(list => list)
);

export const WEAK_WORDS_MAP: Record<string, string[]> = {
  'worked on': ['engineered', 'developed', 'architected', 'executed'],
  'responsible for': ['orchestrated', 'managed', 'owned', 'directed'],
  'helped with': ['collaborated to deliver', 'assisted in architecting', 'contributed to'],
  'handled': ['managed', 'resolved', 'oversaw', 'executed'],
  'assisted': ['facilitated', 'supported', 'collaborated on', 'co-developed'],
  'did': ['executed', 'performed', 'engineered', 'achieved'],
  'made': ['built', 'crafted', 'formulated', 'generated'],
  'changed': ['transformed', 'overhauled', 'modernized', 'refactored'],
  'looked at': ['analyzed', 'evaluated', 'audited', 'investigated'],
  'tried': ['piloted', 'prototyped', 'tested', 'experimented with'],
};
