export type FrontierItem = {
  id: string;
  title: string;
  question: string;
  whyOpen: string;
  whatWouldMoveIt: string;
  links: { href: string; label: string }[];
};

export const FRONTIER: FrontierItem[] = [
  {
    id: 'F-001',
    title: 'How many goshalas are there, really?',
    question:
      'Estimates cited in the literature range from roughly 3,000 to 12,000 goshalas in India. What is actually being counted, by whom, and how has the number changed?',
    whyOpen:
      'The figures in Valpey 2020 come from a 2002 government commission and other unverified mentions; the basis of registration is unclear. There is no public, current, audited census in the corpus we have assembled.',
    whatWouldMoveIt:
      'A transparent dataset combining state animal-husbandry registries, charity filings and field visits, with inclusion criteria and a known date.',
    links: [
      { href: '/evidence/#C-002', label: 'Claim C-002' },
      { href: '/initiatives/', label: 'Initiatives directory' },
      { href: '/challenges/Q-004/', label: 'Q-004 reconcile numbers' },
      { href: '/glossary/#goshala', label: 'Glossary: goshala' },
    ],
  },
  {
    id: 'F-002',
    title: 'What does lifelong cow care actually cost per animal-year?',
    question:
      'Donative cost snapshots (e.g. ₹40/day at one goshala in the 2010s) mix feed, labour, land, capital and medical care in ways that are rarely separated. What is the true full cost, and how does it vary by region, breed and scale?',
    whyOpen:
      'Published figures are single-site, time-bound and often exclude land, founder labour or capital. There is no common accounting standard for goshalas.',
    whatWouldMoveIt:
      'Open ledgers or audited unit-cost studies from multiple sites, with explicit treatment of donated land, unpaid labour, product sales and subsidies.',
    links: [
      { href: '/evidence/#C-003', label: 'Claim C-003' },
      { href: '/evidence/#C-001', label: 'Claim C-001' },
      { href: '/problems/rural-economy/', label: 'Rural economy problem' },
      { href: '/challenges/Q-003/', label: 'Q-003 lifetime cost model' },
      { href: '/initiatives/kamdhenu-dham/', label: 'Kamdhenu Dham profile' },
    ],
  },
  {
    id: 'F-003',
    title: 'Are anticipatory communities economically and ecologically replicable?',
    question:
      'Can the community model Valpey describes — cow care + small-scale farming + devotional practice — hold financially and ecologically without founder charisma or perpetual donations?',
    whyOpen:
      'Examples are few, young and unevenly documented. Success is often reported by participants; independent comparison is scarce.',
    whatWouldMoveIt:
      'Longitudinal case studies with audited accounts, labour and land data, ecological measurement and honest failure reports.',
    links: [
      { href: '/framework/anticipatory-communities/', label: 'Anticipatory communities' },
      { href: '/evidence/#C-012', label: 'Claim C-012' },
      { href: '/challenges/Q-006/', label: 'Q-006 design a community' },
      { href: '/initiatives/', label: 'Initiatives directory' },
      { href: '/glossary/#anticipatory-community', label: 'Glossary: anticipatory community' },
    ],
  },
  {
    id: 'F-004',
    title: 'Is “cultural renewal” testable?',
    question:
      'If cultural formation is the root cause, what observable difference should cow care make over years — in attitudes, consumption, institutions, treatment of animals — and what would falsify the claim?',
    whyOpen:
      'The cultural-renewal argument operates at a high level of generality. Valpey offers stories and normative reasoning, not a measurement programme.',
    whatWouldMoveIt:
      'Pre-registered studies; indices of care culture; comparisons between communities with and without sustained cow-care practice; explicit disconfirming predictions.',
    links: [
      { href: '/calculated-charity/', label: 'Calculated Charity' },
      { href: '/evidence/#C-009', label: 'Claim C-009' },
      { href: '/evidence/#C-008', label: 'Claim C-008' },
      { href: '/challenges/Q-002/', label: 'Q-002 argue both sides' },
      { href: '/glossary/#cultural-renewal', label: 'Glossary: cultural renewal' },
    ],
  },
  {
    id: 'F-005',
    title: 'How do caste, gender, class and region shape who benefits?',
    question:
      'Cow protection and goshalas are not socially neutral. Who gets to give, who gets to work, who is excluded or harmed by cow-protection politics?',
    whyOpen:
      'Critical literature (Narayanan, Sunder) and Valpey’s own scalar critique identify the problem, but the platform has no original field data.',
    whatWouldMoveIt:
      'Adequate representation of Dalit, Bahujan, Muslim, Adivasi and women’s voices in the directory and research; disaggregated data on governance and labour.',
    links: [
      { href: '/tensions/reform-vs-orthodoxy/', label: 'Reform vs orthodoxy' },
      { href: '/tensions/universal-vs-particular/', label: 'Universal vs particular' },
      { href: '/evidence/#C-005', label: 'Claim C-005' },
      { href: '/challenges/Q-005/', label: 'Q-005 synthesise a place' },
      { href: '/problems/community/', label: 'Community problem' },
    ],
  },
  {
    id: 'F-006',
    title: 'What does verification of a goshala’s claims actually look like?',
    question:
      'Which combination of public records, third-party visits, photo/video evidence, financial disclosure and animal-health checks would make a goshala’s claims credibly checkable without centralising power?',
    whyOpen:
      'Existing verification regimes range from trust-based donation pages to blockchain attestations; none has demonstrated reliable coverage or resistance to gaming at scale.',
    whatWouldMoveIt:
      'A concrete protocol, tested across several sites, with published false-positive and false-negative rates.',
    links: [
      { href: '/challenges/Q-004/', label: 'Q-004 reconcile numbers' },
      { href: '/evidence/#C-011', label: 'Claim C-011' },
      { href: '/initiatives/', label: 'Initiatives directory' },
      { href: '/challenges/Q-001/', label: 'Q-001 locate and map' },
    ],
  },
  {
    id: 'F-007',
    title: 'Can end-of-life care be squared with animal welfare law and compassion?',
    question:
      'When a cow or bull is in irreversible suffering, what does lifelong care require? The Gangotri and Shambo cases show traditional convictions colliding with state veterinary authority.',
    whyOpen:
      'The tradition is not monolithic; UK cases ended differently (Gangotri was euthanised; Shambo was killed for disease control). There is no settled cross-tradition answer.',
    whatWouldMoveIt:
      'Comparative legal and ethical analysis alongside clear, publicly stated euthanasia policies from initiatives themselves.',
    links: [
      { href: '/tensions/utility-vs-care/', label: 'Utility vs care' },
      { href: '/evidence/#C-004', label: 'Claim C-004' },
      { href: '/framework/six-affirmations/', label: 'Six affirmations' },
      { href: '/challenges/Q-007/', label: 'Q-007 red-team' },
      { href: '/glossary/#dignity-of-bulls', label: 'Glossary: dignity of bulls' },
    ],
  },
];
