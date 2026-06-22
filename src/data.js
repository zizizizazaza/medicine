export const ACCENT = '#2563EB'

// Each agent now carries a profile: role, what it checks, its data sources, and a one-line bio.
export const AGENTS = {
  mech: {
    n: 'Mechanism', ro: 'Biology & pathways', ic: 'MX',
    checks: 'Disease mechanism & pathway causality',
    sources: ['PubMed', 'Open Targets', 'Reactome'],
    bio: 'Maps how the target drives the disease, and whether the causal chain is mechanistic or merely associative.',
  },
  gc: {
    n: 'Genetics & Clinical', ro: 'Human evidence', ic: 'GC',
    checks: 'Human genetic & clinical validation',
    sources: ['GWAS Catalog', 'ClinicalTrials.gov', 'OMIM'],
    bio: 'Weighs human-derived evidence — the strongest signal a target is real (protective variants, approved drugs).',
  },
  comp: {
    n: 'Competitive Intel', ro: 'Pipeline & patents', ic: 'CI',
    checks: 'Pipeline crowding & patent freedom',
    sources: ['Patents', 'Pipeline DBs', 'Press / filings'],
    bio: 'Assesses whether the space is winnable — competitors, stage, and freedom-to-operate.',
  },
  drug: {
    n: 'Druggability', ro: 'Structure & chemistry', ic: 'DR',
    checks: 'Structural druggability & chemical matter',
    sources: ['PDB', 'UniProt', 'ChEMBL'],
    bio: 'Judges whether the target can actually be drugged — pockets, known ligands, modality precedent.',
  },
  evid: {
    n: 'Evidence Review', ro: 'Strength & certainty', ic: 'EV',
    checks: 'Evidence grading, citation verification & contradiction-finding',
    sources: ['All sources (meta-review)'],
    bio: 'The skeptic — grades evidence strength, verifies every citation, and flags contradictions to prevent over-confidence.',
  },
}

export const DIM_WEIGHTS = [0.25, 0.35, 0.2, 0.2] // Mechanism, Genetics, Druggability, Competition

export const scoreColor = (v) => (v >= 75 ? '#15803D' : v >= 50 ? '#B45309' : '#B91C1C')
export const scoreBg = (v) => (v >= 75 ? '#EAF6EE' : v >= 50 ? '#FBF3E3' : '#FBECEC')
export const strColor = (s) => (s === 'Strong' ? '#15803D' : s === 'Risk' ? '#B91C1C' : '#B45309')
export const strBg = (s) => (s === 'Strong' ? '#EAF6EE' : s === 'Risk' ? '#FBECEC' : '#FBF3E3')

export const TYK2 = {
  q: 'TYK2', title: 'TYK2', sub: 'Autoimmune · psoriasis',
  meta: {
    fullName: 'Tyrosine kinase 2',
    family: 'JAK kinase family',
    locus: '19p13.2',
    modality: 'Small molecule (allosteric)',
    diseaseArea: 'Autoimmune — psoriasis, PsA, lupus, IBD',
    facts: [
      'Approved drug exists — deucravacitinib (Sotyktu), 2022',
      'Protective human loss-of-function variant (P1104A)',
      'Selectivity via the pseudokinase JH2 domain',
    ],
  },
  rounds: [
    {
      label: 'Round 1 · Independent assessment',
      msgs: [
        { k: 'mech', s: 90, txt: 'TYK2 is a JAK-family kinase central to IL-23 / type-I interferon signaling — pathways firmly implicated in psoriasis and autoimmune disease. Mechanistic rationale is strong.', cite: 'IL-23/TYK2 signaling — Nat Rev Immunol' },
        { k: 'gc', s: 88, txt: 'Human genetics is the standout: a TYK2 loss-of-function variant (P1104A) is protective across autoimmune diseases without major immunodeficiency. Clinically, deucravacitinib (Sotyktu) is already approved.', cite: 'TYK2 P1104A — Nat Genet; Sotyktu Ph3 — NEJM' },
        { k: 'drug', s: 80, txt: 'Druggable and precedented: allosteric inhibition of the TYK2 pseudokinase (JH2) domain gives JAK selectivity, with known chemical matter.', cite: 'Allosteric TYK2 (JH2) — Sci Transl Med' },
        { k: 'comp', s: 45, txt: 'The catch: the field is crowded. Sotyktu is approved, 10+ programs in development, dense patents. Biology is great; differentiation is the challenge.', cite: 'TYK2 landscape — pipeline & patent DB' },
      ],
    },
    {
      label: 'Round 2 · Cross-examination',
      msgs: [
        { k: 'evid', s: 0, txt: 'Mechanism scored 90 — but is the human evidence causal or just associative? GC, can you confirm P1104A is truly loss-of-function, not merely associated?', cite: '' },
        { k: 'gc', s: 88, txt: 'Confirmed — P1104A is a hypomorphic loss-of-function allele, and the protection is directional across diseases. This is causal human evidence, not just association. I hold 88.', cite: 'Functional validation of P1104A — J Exp Med' },
        { k: 'comp', s: 45, txt: 'Even granting strong biology, with Sotyktu approved and 10+ programs running, I am not moving off 45. The risk here is commercial, not scientific.', cite: 'Active TYK2 programs — pipeline DB' },
        { k: 'mech', s: 90, txt: 'Agreed — the biology does not get weaker. I defer to CI that crowding caps the *practical* score, but mechanism stands at 90.', cite: '' },
      ],
    },
    {
      label: 'Synthesis',
      msgs: [
        { k: 'evid', s: 0, txt: "Net read: genetic + clinical evidence is strong and now cross-verified as causal; the binding risk is commercial crowding, not biology. Score is held back by Competition, not by doubt about the target. Open question: a differentiated indication or profile.", cite: 'GRADE: strong human validation; crowding = strategic risk' },
      ],
    },
  ],
  cred: 78,
  verdict: { t: 'Strong biology, crowded field', d: 'TYK2 has rare human-genetic + clinical validation, so the science is highly credible. The real risk is commercial crowding — pursue only with a differentiated indication or profile.' },
  dims: [{ n: 'Mechanism', v: 90 }, { n: 'Genetics & clinical', v: 88 }, { n: 'Druggability', v: 80 }, { n: 'Competition (open = lower)', v: 45 }],
  agree: ['Strong mechanistic rationale (IL-23 / IFN signaling).', 'Rare high-quality human validation: protective LOF variant + approved drug.', 'Druggable via selective allosteric (JH2) inhibition.'],
  open: ['Crowded field — a me-too psoriasis play is high-risk.', 'Open: is there a differentiated indication or molecule profile?'],
  conflict: [
    { t: 'A 2019 cohort reported weaker P1104A association in non-European populations.', impact: 'Slightly tempers genetic strength; flagged, not disqualifying.' },
    { t: 'VTX958 (Ventyx) was discontinued in 2023 after a Phase 2 miss.', impact: 'Shows execution risk even on a validated target.' },
  ],
  ev: [
    { tag: 'Genetics', t: 'TYK2 P1104A loss-of-function protective across autoimmune diseases', m: 'Nature Genetics · 2016', str: 'Strong', verified: true },
    { tag: 'Clinical', t: 'Deucravacitinib (Sotyktu) Phase 3 efficacy in plaque psoriasis', m: 'NEJM · 2022 · FDA approved', str: 'Strong', verified: true },
    { tag: 'Genetics', t: 'Functional confirmation P1104A is hypomorphic loss-of-function', m: 'J Exp Med', str: 'Strong', verified: true },
    { tag: 'Structure', t: 'Allosteric inhibition of the TYK2 pseudokinase domain confers JAK selectivity', m: 'Sci Transl Med', str: 'Moderate', verified: true },
    { tag: 'Mechanism', t: 'IL-23 / type-I IFN signaling in autoimmunity (review)', m: 'Nat Rev Immunol', str: 'Moderate', verified: true },
    { tag: 'Landscape', t: '10+ active TYK2 programs and dense patent coverage', m: 'Pipeline & patent databases', str: 'Risk', verified: true },
  ],
  pipeline: [
    { d: 'Deucravacitinib (Sotyktu)', co: 'Bristol Myers Squibb', p: 'Approved' },
    { d: 'Zasocitinib (TAK-279)', co: 'Takeda', p: 'Phase 3' },
    { d: 'ESK-001', co: 'Alumis', p: 'Phase 2/3' },
    { d: 'VTX958', co: 'Ventyx', p: 'Discontinued' },
    { d: '+ 6 more programs', co: 'various', p: 'Ph 1–2' },
  ],
  crowd: 85, crowdLbl: 'Crowded',
}

export function genericCase(text) {
  const t = (text || '').replace(/[—-].*/, '').trim() || 'This target'
  return {
    q: text, title: t, sub: 'Target assessment',
    meta: {
      fullName: t, family: '—', locus: '—', modality: 'TBD',
      diseaseArea: '—',
      facts: ['No approved drug on this target yet', 'Human/causal validation is the key open question'],
    },
    rounds: [
      {
        label: 'Round 1 · Independent assessment',
        msgs: [
          { k: 'mech', s: 72, txt: `Mechanistically, ${t} sits on a plausible disease pathway with supportive literature, though the causal chain has gaps.`, cite: 'Pathway literature — PubMed / Open Targets' },
          { k: 'gc', s: 64, txt: `Human evidence is mixed: some genetic association and early clinical signals, but no decisive LOF or approved-drug validation yet.`, cite: 'GWAS / ClinicalTrials.gov' },
          { k: 'drug', s: 70, txt: `Druggability looks workable — known ligands / structures exist; technical risk moderate.`, cite: 'ChEMBL / PDB' },
          { k: 'comp', s: 58, txt: `Competition is moderate: a handful of programs, some patents; not yet saturated.`, cite: 'Pipeline & patent landscape' },
        ],
      },
      {
        label: 'Round 2 · Cross-examination',
        msgs: [
          { k: 'evid', s: 0, txt: `GC, the mechanism case leans on association. Is there any human-causal evidence (LOF/GOF variant, Mendelian randomization)?`, cite: '' },
          { k: 'gc', s: 64, txt: `Honestly, no decisive causal variant yet — it's association plus animal models. That's exactly the gap that caps confidence here.`, cite: 'GWAS catalog' },
        ],
      },
      {
        label: 'Synthesis',
        msgs: [
          { k: 'evid', s: 0, txt: `Net read: credible but not yet de-risked. The swing factor is human/causal validation — nail that before a major commitment.`, cite: 'GRADE: moderate; causal evidence is the gap' },
        ],
      },
    ],
    cred: 66,
    verdict: { t: 'Credible but not yet de-risked', d: `${t} has a plausible mechanism and workable druggability, but human/causal validation is the gap. De-risk that first.` },
    dims: [{ n: 'Mechanism', v: 72 }, { n: 'Genetics & clinical', v: 64 }, { n: 'Druggability', v: 70 }, { n: 'Competition (open = lower)', v: 58 }],
    agree: ['Plausible mechanism on a disease-relevant pathway.', 'Druggability appears workable.', 'Field not yet saturated.'],
    open: ['Human / causal validation is thin — the key thing to de-risk.', 'Effect size & translatability uncertain.'],
    conflict: [{ t: 'Signals come largely from association + animal models.', impact: 'Causal human evidence is missing — the main uncertainty.' }],
    ev: [
      { tag: 'Mechanism', t: `Pathway and mechanism evidence for ${t}`, m: 'PubMed / Open Targets', str: 'Moderate', verified: true },
      { tag: 'Genetics', t: 'Genetic association signals (no decisive causal variant)', m: 'GWAS catalog', str: 'Moderate', verified: true },
      { tag: 'Structure', t: 'Ligands and structural data', m: 'ChEMBL / PDB', str: 'Moderate', verified: true },
      { tag: 'Landscape', t: 'Competitive pipeline and patent activity', m: 'Pipeline DB', str: 'Moderate', verified: false },
    ],
    pipeline: [{ d: 'Program A', co: 'Biotech X', p: 'Phase 1' }, { d: 'Program B', co: 'Pharma Y', p: 'Preclinical' }, { d: '+ 2 more', co: 'various', p: 'Discovery' }],
    crowd: 50, crowdLbl: 'Moderate',
  }
}

export const pickCase = (text) => (/tyk2/i.test(text || '') ? TYK2 : genericCase(text))

export const COMPARE = [
  { tk: 'TYK2', sub: 'autoimmune', o: 78, d: [90, 88, 80, 45] },
  { tk: 'JAK1', sub: 'autoimmune', o: 70, d: [82, 75, 78, 40] },
  { tk: 'NLRP3', sub: 'inflammation', o: 66, d: [74, 60, 70, 58] },
  { tk: 'S1P1', sub: 'autoimmune', o: 62, d: [68, 58, 72, 55] },
]
export const WATCH = [
  { tk: 'TYK2', sub: 'autoimmune', o: 78, a: '2 new papers this week' },
  { tk: 'LRRK2', sub: "Parkinson's", o: 64, a: 'New Phase 2 trial registered' },
  { tk: 'GLP-1R', sub: 'metabolic', o: 71, a: '3 new patents filed' },
]
export const REPORTS = [
  { tk: 'TYK2 — autoimmune', d: 'Today · credibility 78' },
  { tk: "LRRK2 — Parkinson's", d: 'Yesterday · credibility 64' },
  { tk: 'GLP-1R — metabolic', d: '2 days ago · crowded' },
  { tk: 'NLRP3 — inflammation', d: 'Last week' },
]
