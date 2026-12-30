export type GlossaryTerm = {
  slug: string;
  term: string;
  transliteration?: string;
  category: 'Practice' | 'Concept' | 'Place' | 'Thesis' | 'Field' | 'Theology';
  definition: string;
  seeAlso?: string[];
  source?: string;
};

export const GLOSSARY: GlossaryTerm[] = [
  {
    slug: 'ahimsa',
    term: 'ahiṃsā',
    transliteration: 'non-harming',
    category: 'Concept',
    definition:
      'Non-harming; the first yama in Patañjali’s eightfold yoga and a central virtue in Hindu, Jain and Buddhist ethics. In Valpey’s reading it is not a negative rule only, but a practice that supports and is supported by the other restraints and observances.',
    seeAlso: ['yama-and-niyama', 'beautiful-action', 'go-seva'],
    source: 'valpey2025',
  },
  {
    slug: 'bhakti',
    term: 'bhakti',
    transliteration: 'devotion, sharing, loving participation',
    category: 'Concept',
    definition:
      'Devotion or loving participation in relation to the divine. In the Gauḍīya Vaiṣṇava traditions, bhakti-yoga is the path of devotional service, culminating in relationship with Kṛṣṇa; Valpey treats it as a “communion of subjects” rather than a doctrine detached from practice.',
    seeAlso: ['bhakti-yoga', 'rasa', 'krishna-and-the-cows'],
    source: 'valpey2025',
  },
  {
    slug: 'bhakti-yoga',
    term: 'bhakti-yoga',
    category: 'Practice',
    definition:
      'The yoga of devotion. Valpey presents it as accessible to householders and not only renouncers: a disciplined cultivation of attention, taste and relationship that can ground care for animals and the environment.',
    seeAlso: ['bhakti', 'rasa', 'anticipatory-community'],
    source: 'valpey2025',
  },
  {
    slug: 'beautiful-action',
    term: 'beautiful action',
    category: 'Concept',
    definition:
      'Valpey’s term, drawn from Arne Naess’s reading of Kant and from the Gītā’s “skill in actions” (yoga karmasu kauśalam, 2.50): action that flows from a widened and deepened self and from taste (rasa), rather than from duty or guilt. It is the counterweight to merely normative appeals.',
    seeAlso: ['rasa', 'ahimsa', 'moral-motivation'],
    source: 'valpey2025',
  },
  {
    slug: 'calculated-charity',
    term: 'calculated charity',
    category: 'Thesis',
    definition:
      'This platform’s contested hypothesis: that deliberate giving aimed at cultural formation — with transparent unit economics and inspection of claims — is high-leverage because cultural renewal addresses the root that other crises share. It has two layers: a normative thesis about cultural infrastructure, and an accountability layer of costs, funding and verification.',
    seeAlso: ['cultural-renewal', 'go-seva', 'charity-effectiveness'],
  },
  {
    slug: 'cow-protection',
    term: 'cow protection (go-rakṣā)',
    category: 'Field',
    definition:
      'The broad field of protecting cows and bulls from slaughter and harm. On this site it is distinguished from lifelong care (go-seva): protection can be legal, political or symbolic, while care requires feeding, shelter, health care and continuity through an animal’s whole life.',
    seeAlso: ['go-seva', 'goshala', 'lifelong-cow-care'],
    source: 'valpey2020',
  },
  {
    slug: 'cultural-renewal',
    term: 'cultural renewal',
    category: 'Thesis',
    definition:
      'The argument, central to Valpey 2025, that ecological and social crises have a cultural dimension — how people form themselves, what they value and attend to — and that education in practices such as yoga and cow care can reshape that dimension from the ground up.',
    seeAlso: ['calculated-charity', 'beautiful-action', 'anticipatory-community'],
    source: 'valpey2025',
  },
  {
    slug: 'dharma',
    term: 'dharma',
    category: 'Concept',
    definition:
      'A polyvalent term: duty, right action, virtue, cosmic order, and the principle of sustainability or balance. Valpey distinguishes settled duty, deliberation on right action, and cultivation of virtue, then moves from dharma toward yoga and bhakti.',
    seeAlso: ['dharma-based-communitarianism', 'six-affirmations'],
    source: 'valpey2020',
  },
  {
    slug: 'dharma-based-communitarianism',
    term: 'dharma-based communitarianism',
    category: 'Concept',
    definition:
      'Valpey’s phrase for intentional communities organised around dharma and lifelong cow care, where economic life, ritual and mutual obligation are integrated rather than separated into private and public spheres.',
    seeAlso: ['anticipatory-community', 'six-affirmations'],
    source: 'valpey2020',
  },
  {
    slug: 'dignity-of-bulls',
    term: 'dignity of bulls',
    category: 'Concept',
    definition:
      'The claim that male bovines deserve lifelong care and meaningful work, not only protection from slaughter. The site records honestly that practices such as castration and nose ropes are contested, including among cow carers.',
    seeAlso: ['animal-welfare', 'tensions'],
    source: 'valpey2020',
  },
  {
    slug: 'equal-vision',
    term: 'equal vision (sama-darśana)',
    category: 'Concept',
    definition:
      'Seeing all beings with an equal eye. The Gītā’s example — a learned brahmin, a cow, an elephant, a dog and a “dog-eater” — is used by Valpey to connect cow care with a wider non-anthropocentric ethic.',
    seeAlso: ['ahimsa', 'beautiful-action'],
    source: 'valpey2020',
  },
  {
    slug: 'go-seva',
    term: 'go-seva',
    category: 'Practice',
    definition:
      'Service to cows. Valpey presents go-seva as the daily, relational heart of cow care: feeding, cleaning, nursing and accompanying animals through life, understood by many practitioners as service to Kṛṣṇa’s beloved cows.',
    seeAlso: ['lifelong-cow-care', 'krishna-and-the-cows', 'goshala'],
    source: 'valpey2020',
  },
  {
    slug: 'gopala-govinda',
    term: 'Gopāla / Govinda',
    category: 'Concept',
    definition:
      'Names of Kṛṣṇa meaning “cowherd” and “protector of cows”. For Gauḍīya Vaiṣṇavas they name not a metaphor only but the divine person whose vocation is tending and protecting cows.',
    seeAlso: ['krishna-and-the-cows', 'bhakti'],
    source: 'bhagavatapurana',
  },
  {
    slug: 'goshala',
    term: 'goshala',
    category: 'Field',
    definition:
      'A shelter or institution for cow care. Valpey distinguishes temple-affiliated, charity/vāṇiya, public–private, and sadhu-founded goshalas, and insists that they vary enormously in standards and transparency.',
    seeAlso: ['go-seva', 'initiatives', 'lifelong-cow-care'],
    source: 'valpey2020',
  },
  {
    slug: 'govardhana',
    term: 'Govardhana',
    category: 'Place',
    definition:
      'The hill in Vraja that Kṛṣṇa lifts to protect the residents from Indra’s storm — read by Valpey as a model of linked leadership, divine care and a cosmic circular regenerative economy. It is also a pilgrimage place and, in some traditions, identified with Rādhā.',
    seeAlso: ['anticipatory-community', 'linked-leadership', 'krishna-and-the-cows'],
    source: 'valpey2025',
  },
  {
    slug: 'krishna-and-the-cows',
    term: 'Kṛṣṇa and the cows',
    category: 'Theology',
    definition:
      'The keystone theological claim of the Gaudīya Vaiṣṇava tradition: Kṛṣṇa tends, protects and loves the cows; care for a cow is received as participation in that relationship. Presented as a theological claim with textual and scholarly sources, not as an empirical finding.',
    seeAlso: ['gopala-govinda', 'go-seva', 'bhakti'],
    source: 'valpey2020',
  },
  {
    slug: 'lifelong-cow-care',
    term: 'lifelong cow care',
    category: 'Practice',
    definition:
      'The commitment to feed, shelter, nurse and protect a cow or bull through its natural life — not only while it produces milk or labour. It is the central practical test of cow-protection claims on this site.',
    seeAlso: ['go-seva', 'six-affirmations', 'goshala'],
    source: 'valpey2020',
  },
  {
    slug: 'linked-leadership',
    term: 'linked leadership',
    category: 'Concept',
    definition:
      'Valpey’s development of leadership as relational: leaders are linked to the divine, to other humans and to nonhuman beings, and lead by example, self-restraint and service rather than domination. Govardhana and Kṛṣṇa are its model.',
    seeAlso: ['anticipatory-community', 'govardhana'],
    source: 'valpey2025',
  },
  {
    slug: 'rasa',
    term: 'rasa',
    category: 'Concept',
    definition:
      'Taste, essence, relish. In bhakti traditions, rasa names the tasteful relationality of devotion; in Valpey’s argument it links “beautiful action”, aesthetics and the cultivation of desire, rather than a purely rule-based ethic.',
    seeAlso: ['beautiful-action', 'bhakti'],
    source: 'valpey2025',
  },
  {
    slug: 'sattva-rajas-tamas',
    term: 'three guṇas (sattva, rajas, tamas)',
    category: 'Concept',
    definition:
      'The three qualities or strands of nature in Sāṃkhya and Gītā thought: goodness/illumination, passion/activity, and darkness/inertia. Valpey uses them to analyse cow-protection activism, including how “correctness” in goodness can itself become a trap.',
    seeAlso: ['tensions', 'six-affirmations'],
    source: 'valpey2020',
  },
  {
    slug: 'six-affirmations',
    term: 'six affirmations of cow care',
    category: 'Concept',
    definition:
      'Valpey’s sixfold sketch of cow-care dharma: Care, Fairness, Liberty, Loyalty, Authority and Sanctity. They are proposed as a direction, not a description of what all goshalas actually achieve.',
    seeAlso: ['lifelong-cow-care', 'dharma'],
    source: 'valpey2020',
  },
  {
    slug: 'anticipatory-community',
    term: 'anticipatory community',
    category: 'Concept',
    definition:
      'A community that lives now according to a hoped-for future — “home places where it is possible to re-imagine society” (Valpey, drawing on the concept). Cow care, small-scale farming and devotional practice are its suggested concrete disciplines.',
    seeAlso: ['dharma-based-communitarianism', 'linked-leadership'],
    source: 'valpey2025',
  },
  {
    slug: 'yajna',
    term: 'yajña',
    category: 'Concept',
    definition:
      'Sacrifice, offering, service. In the Gītā’s “cosmic circular regenerative economy” (Valpey 2025, ch. 9), work offered as service sustains the cycle of giving and receiving; those who consume without offering are said to steal.',
    seeAlso: ['anticipatory-community', 'go-seva'],
    source: 'valpey2025',
  },
  {
    slug: 'yama-and-niyama',
    term: 'yama and niyama',
    category: 'Practice',
    definition:
      'The restraints and observances of Patañjali’s eightfold yoga. Valpey focuses on ahiṃsā, satya and other precepts as first-order moral training that supports animal ethics and a devotional culture.',
    seeAlso: ['ahimsa', 'beautiful-action'],
    source: 'valpey2025',
  },
];

export const GLOSSARY_MAP = Object.fromEntries(GLOSSARY.map((g) => [g.slug, g]));
