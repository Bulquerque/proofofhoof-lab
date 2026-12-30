export type Source = {
  id: string;
  author: string;
  year: string;
  title: string;
  kind: 'book' | 'primary-text' | 'article' | 'project-document';
  publisher?: string;
  doi?: string;
  url?: string;
  license?: string;
  openAccess?: boolean;
  citation: string;
  note: string;
  usedFor: string[];
};

export const SOURCES: Source[] = [
  {
    id: 'valpey2020',
    author: 'Kenneth R. Valpey',
    year: '2020',
    title: 'Cow Care in Hindu Animal Ethics',
    kind: 'book',
    publisher: 'Palgrave Macmillan',
    doi: '10.1007/978-3-030-28408-4',
    url: 'https://doi.org/10.1007/978-3-030-28408-4',
    license: 'CC BY 4.0',
    openAccess: true,
    citation:
      'Valpey, Kenneth R. Cow Care in Hindu Animal Ethics. Palgrave Macmillan, 2020. https://doi.org/10.1007/978-3-030-28408-4. Open access under CC BY 4.0.',
    note: 'Fieldwork-based survey of present-day cow care, Hindu animal ethics, and a sixfold “dharma of cow care”. Fieldwork was largely conducted in the 2010s; numbers and organisational details are historical snapshots, not current audited data. Some figures/illustrations in the book are third-party licensed — reuse text only unless a figure is explicitly cleared.',
    usedFor: ['Cow care field survey', 'Goshala economics', 'Six affirmations', 'Critique of activism', 'Anticipatory communities'],
  },
  {
    id: 'valpey2025',
    author: 'Kenneth R. Valpey',
    year: '2025',
    title: 'Yoga and Animal Ethics',
    kind: 'book',
    publisher: 'Palgrave Macmillan',
    doi: '10.1007/978-3-031-93361-5',
    url: 'https://doi.org/10.1007/978-3-031-93361-5',
    license: 'CC BY 4.0',
    openAccess: true,
    citation:
      'Valpey, Kenneth R. Yoga and Animal Ethics. Palgrave Macmillan, 2025. https://doi.org/10.1007/978-3-031-93361-5. Open access under CC BY 4.0.',
    note: 'Argues that yoga — yama/niyama, ahiṃsā, bhakti-yoga, rasa and “beautiful action” — is a resource for cultural renewal and for relating ethically to animals and the environment. Read alongside Valpey 2020, not instead of it.',
    usedFor: ['Cultural renewal', 'Beautiful action', 'Yama and niyama', 'Bhakti-yoga', 'Linked leadership', 'Cosmic circular regenerative economy'],
  },
  {
    id: 'bhagavadgita',
    author: 'Vyāsa (attributed)',
    year: 'c. 2nd c. BCE–2nd c. CE',
    title: 'Bhagavad Gītā',
    kind: 'primary-text',
    citation:
      'Bhagavad Gītā. Cited by chapter and verse; translations vary. Short renderings used here follow those quoted in Valpey 2025 (e.g. Goswami 2015) or are marked as paraphrase.',
    note: 'A primary text of Hindu tradition, read differently across schools. The site uses short phrases and paraphrases; verse numbering follows the standard critical numbering.',
    usedFor: ['Yoga karmasu kauśalam (2.50)', 'Three guṇas and action (18.23–25)', 'Austerities (17.14–16)', 'Kāmadhenu among cows (10.28)', 'Equal vision (5.18)'],
  },
  {
    id: 'bhagavatapurana',
    author: 'Vyāsa (attributed)',
    year: 'c. 1st millennium CE',
    title: 'Bhāgavata Purāṇa (Śrīmad Bhāgavatam)',
    kind: 'primary-text',
    citation:
      'Bhāgavata Purāṇa. Cited by canto and chapter; translations vary. Narratives discussed here are drawn from the Vraja cycle and the tenth canto, as discussed in Valpey 2020 and 2025.',
    note: 'The main scriptural source for the Kṛṣṇa–cow relationship in Gauḍīya Vaiṣṇava tradition. The site paraphrases and cites; it does not reproduce a full protected translation.',
    usedFor: ['Kṛṣṇa as Gopāla and Govinda', 'Govardhana līlā', 'Vraja pastoral theology'],
  },
  {
    id: 'mahabharata',
    author: 'Vyāsa (attributed)',
    year: 'c. 4th c. BCE–4th c. CE',
    title: 'Mahābhārata (Śānti Parvan, Tulādhāra–Jājali dialogue)',
    kind: 'primary-text',
    citation:
      'Mahābhārata, Śānti Parvan, Tulādhāra–Jājali dialogue (MBh 12.253–254). Discussed in Valpey 2025, ch. 3.',
    note: 'Source of the “highest charity is giving fearlessness (abhaya) to all beings” teaching and the critique of harming animals for gain.',
    usedFor: ['Fearlessness as highest charity', 'Ahiṃsā and trade', 'Dharma of householders'],
  },
  {
    id: 'smaje2020',
    author: 'Chris Smaje',
    year: '2020',
    title: 'A Small Farm Future',
    kind: 'book',
    publisher: 'Chelsea Green',
    citation:
      'Smaje, Chris. A Small Farm Future: Making the Case for a Society Built Around Local Economies, Self-Provisioning, Agricultural Diversity and a Shared Earth. Chelsea Green, 2020. Cited here through Valpey 2025, ch. 9.',
    note: 'Not an open-access source and not independently reviewed by this site. The ten-crises framing and the “crisis of culture” quotation are cited as Valpey presents them. For the full argument, read Smaje directly.',
    usedFor: ['Ten crises', 'Crisis of culture', 'Small farm future'],
  },
  {
    id: 'naess2016',
    author: 'Arne Naess',
    year: '2008 / 2016',
    title: 'Ecology of Wisdom',
    kind: 'book',
    publisher: 'Penguin',
    citation:
      'Naess, Arne. Ecology of Wisdom. Penguin, 2016 (earlier ed. 2008). Quoted in Valpey 2025, ch. 9.',
    note: 'Deep ecology and the “widened and deepened self”; the distinction between acting from duty and acting beautifully is quoted via Valpey. Not independently verified against a copy of Naess by this site.',
    usedFor: ['Widened and deepened self', 'Beautiful action', 'Deep ecology'],
  },
  {
    id: 'narayanan2018',
    author: 'Yamini Narayanan',
    year: '2018',
    title: 'Cow Protection as “Casteised Speciesism”: Sacralisation, Commercialisation and Politicisation',
    kind: 'article',
    publisher: 'South Asia: Journal of South Asian Studies 41(2)',
    doi: '10.1080/00856401.2018.1419794',
    url: 'https://doi.org/10.1080/00856401.2018.1419794',
    citation:
      'Narayanan, Yamini. “Cow Protection as ‘Casteised Speciesism’: Sacralisation, Commercialisation and Politicisation.” South Asia 41, no. 2 (2018): 331–351. Cited through Valpey 2020, ch. 6.',
    note: 'Critical analysis of cow protection politics, caste, and sacralisation. Included as an objection the site takes seriously; read directly for the full argument.',
    usedFor: ['Critique of cow protection politics', 'Casteised speciesism', 'Objections'],
  },
  {
    id: 'sunder2018',
    author: 'Jason Sunder',
    year: '2018',
    title: 'Religious Beef: Dalit Literature, Bare Life, and Cow Protection in India',
    kind: 'article',
    publisher: 'Interventions',
    doi: '10.1080/1369801X.2018.1558097',
    url: 'https://doi.org/10.1080/1369801X.2018.1558097',
    citation:
      'Sunder, Jason. “Religious Beef: Dalit Literature, Bare Life, and Cow Protection in India.” Interventions (2018): 1–17. Cited through Valpey 2020, ch. 6.',
    note: 'Critical account of meat politics, caste and animal advocacy in India. A necessary counterweight to devotional and animal-welfare framings.',
    usedFor: ['Dalit critique', 'Meat politics', 'Objections'],
  },
  {
    id: 'pohai',
    author: 'Proof of a Hoof project',
    year: '2026',
    title: 'Proof of a Hoof — MVP README',
    kind: 'project-document',
    citation:
      'Proof of a Hoof. “Proof of a Hoof — MVP” project README (local project document, consulted 2026).',
    note: 'Self-description of the PoHAI blockchain MVP: cow records, non-transferable Stasis reputation, attestation, charitable pool, HerdCouncil. Included as a technology initiative, not an independent audit.',
    usedFor: ['PoHAI directory entry'],
  },
];

export const SOURCE_MAP = Object.fromEntries(SOURCES.map((s) => [s.id, s])) as Record<string, Source>;

export function sourceRef(id: string): Source | undefined {
  return SOURCE_MAP[id];
}
