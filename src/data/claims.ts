export type ClaimType = 'Empirical' | 'Normative' | 'Theological';
export type Confidence = 'High' | 'Moderate' | 'Low' | 'Contested';

export type Claim = {
  id: string;
  statement: string;
  type: ClaimType;
  confidence: Confidence;
  evidence: string;
  counterpoint: string;
  sources: string[];
  page: string;
};

export const CLAIMS: Claim[] = [
  {
    id: 'C-001',
    statement:
      'Most goshalas depend on donations and/or sales of bovine products; simple self-sufficiency is rare, even among large institutions.',
    type: 'Empirical',
    confidence: 'Moderate',
    evidence:
      'Valpey’s survey describes temple, vāṇiya, public–private and sadhu goshalas. At Pathmeda, daily operations and expansion rely on a broad donor base and sales of cow products; Valpey notes there is “no claim to having a simple self-sufficient economy,” though growing fodder year-round is an aspiration.',
    counterpoint:
      'Generalisability is limited: the survey is a qualitative sample, not a census; some goshalas may be more self-sufficient than the cases described. Figures are historical and need current verification.',
    sources: ['valpey2020'],
    page: '/problems/charity-effectiveness/',
  },
  {
    id: 'C-002',
    statement:
      'Estimates of the number of goshalas in India vary widely, by a factor of about four, and the basis of the counts is often unclear.',
    type: 'Empirical',
    confidence: 'Low',
    evidence:
      'Valpey reports three estimates in one discussion: a 2002 National Commission on Cattle report estimating ~3,000 goshalas with over 600,000 cattle; a quoted estimate of 12,000 goshalas; and a manager’s mention of 6,000. Valpey explicitly wonders whether only registered goshalas are counted in the first figure.',
    counterpoint:
      'These are dated secondary mentions, not a current statistical series. Any serious model must rebuild the count from primary records.',
    sources: ['valpey2020'],
    page: '/frontier/#F-001',
  },
  {
    id: 'C-003',
    statement:
      'At Kamdhenu Dham Gaushala (Gurugram), donations at the time of fieldwork were roughly ₹1 lakh (about US$1,400) per month, around ₹40 (about half a dollar) per day per cow, covering about half of running costs; a biogas unit was planned but not installed.',
    type: 'Empirical',
    confidence: 'Moderate',
    evidence:
      'Valpey 2020, ch. 4, reports the donation figure, per-cow cost and the manager’s clarification one year later that the biogas installation remained “on paper”. The goshala is a public–private partnership with the municipal government and Vishnu Charitable Trust, keeps no dairy, and sells dung-based compost.',
    counterpoint:
      'A single-institution snapshot from the 2010s, with currency and local cost conditions that have changed. Do not use it as a national benchmark or a current price.',
    sources: ['valpey2020'],
    page: '/problems/rural-economy/',
  },
  {
    id: 'C-004',
    statement:
      'Lifelong care means a cow or bull is cared for through its natural life, not only while productive; this is the central ethical commitment of cow care (go-seva).',
    type: 'Normative',
    confidence: 'High',
    evidence:
      'Valpey frames present-day cow care projects as caring for bovines throughout their natural lives, in explicit contrast to dairies that sell ageing cows or male calves for slaughter. The six affirmations treat trust not being betrayed and lifelong care as central.',
    counterpoint:
      'The commitment is not universally realised. Valpey documents poor standards, end-of-life euthanasia disputes, and the killing of bulls/cows in other settings. The norm and the practice must be assessed separately.',
    sources: ['valpey2020'],
    page: '/framework/six-affirmations/',
  },
  {
    id: 'C-005',
    statement:
      'Activism that focuses only on stopping slaughter can be counterproductive if it objectifies cows as symbols or ignores the lives of marginalised people and the abuses cows suffer while alive.',
    type: 'Normative',
    confidence: 'High',
    evidence:
      'Valpey 2020, ch. 6, analyses cow-protection activism through the three guṇas and draws on Yamini Narayanan’s critique of “casteised speciesism” and Jason Sunder on meat politics. He argues sacrality can obscure the cow’s vulnerability and that single-issue activism can miss the dairy industry and provoke persecution of marginalised meat-eaters.',
    counterpoint:
      'Protected space must still be left for those who see slaughter as a fundamental injustice; the claim is about tactics and blind spots, not about denying the harm of killing.',
    sources: ['valpey2020', 'narayanan2018', 'sunder2018'],
    page: '/tensions/reform-vs-orthodoxy/',
  },
  {
    id: 'C-006',
    statement:
      'In the Gaudīya Vaiṣṇava tradition, Kṛṣṇa tends, protects and loves the cows; caring for cows (go-seva) is understood as service to him.',
    type: 'Theological',
    confidence: 'High',
    evidence:
      'The Bhāgavata Purāṇa’s Vraja narratives present Kṛṣṇa as Gopāla and Govinda, tending and protecting cows; Valpey 2020 reads go-seva as “service to Krishna’s cows” in the lives of Care For Cows practitioners and frames bhakti as a “communion of subjects”.',
    counterpoint:
      'This is a theological claim internal to a tradition, not an empirical finding. Other Hindu traditions, Jain, Buddhist, Sikh and secular readers give different accounts of the cow’s moral status.',
    sources: ['bhagavatapurana', 'valpey2020', 'valpey2025'],
    page: '/theology/krishna-and-the-cows/',
  },
  {
    id: 'C-007',
    statement:
      'Care flows more readily from a “widened and deepened self” and cultivated taste than from duty-based appeals alone.',
    type: 'Normative',
    confidence: 'Moderate',
    evidence:
      'Valpey 2025, ch. 9, expounds Arne Naess: people more easily change through encouragement and deepened perception; care “flows naturally” when the self is widened. Valpey links this to the Gītā’s “skill in actions” and to rasa in bhakti.',
    counterpoint:
      'The empirical psychological claim is not settled; duty, incentives, law and social norms can also change behaviour. Valpey himself notes the gap between a utopian vision and actual transformation.',
    sources: ['valpey2025', 'naess2016', 'bhagavadgita'],
    page: '/problems/moral-motivation/',
  },
  {
    id: 'C-008',
    statement:
      'Smaje identifies ten global crises, the tenth being the crisis of culture; Valpey proposes yoga as a resource for cultural renewal.',
    type: 'Normative',
    confidence: 'Moderate',
    evidence:
      'Valpey 2025, ch. 9, summarizes Smaje’s ten crises — from energy consumption to soil degradation — and quotes Smaje on modernist culture and alienation. Valpey proposes yogic practice and anticipatory communities as a contribution to renewal.',
    counterpoint:
      'Classifying “culture” as the tenth crisis is an interpretive, normative proposal, not a measured empirical consensus. The claim that fixing culture unlocks the others remains contested; see the Calculated Charity thesis.',
    sources: ['valpey2025', 'smaje2020'],
    page: '/framework/cultural-renewal/',
  },
  {
    id: 'C-009',
    statement:
      'Calculated charity — deliberate giving aimed at cultural formation, with transparent unit economics and verification — is a high-leverage response to converging economic, ecological and humanistic crises.',
    type: 'Normative',
    confidence: 'Contested',
    evidence:
      'This is the platform’s own thesis, assembled from Valpey’s cultural-renewal argument and the economic survey. Supporting pieces: cultural root-cause argument, goshala economics, lived practice of go-seva. It is not a result established by a controlled trial or cost-effectiveness benchmark.',
    counterpoint:
      'Direct service delivery, legal protection, animal-welfare advocacy, education and public health each have stronger short-run evidence for specific harms. Cultural change is slow, hard to measure and vulnerable to utopianism. The thesis must be tested against those alternatives.',
    sources: ['valpey2020', 'valpey2025'],
    page: '/calculated-charity/',
  },
  {
    id: 'C-010',
    statement:
      'The “highest charity” is giving fearlessness (abhaya) to all beings, which includes not harming animals and treating all beings as one treats oneself.',
    type: 'Theological',
    confidence: 'High',
    evidence:
      'In the Mahābhārata’s Tulādhāra–Jājali dialogue (MBh 12.253–254), Tulādhāra teaches that dharma is friendliness and working for the welfare of all beings; giving fearlessness to all beings is the highest charity. Valpey 2025, ch. 3, discusses the passage and its critique of harming animals for gain.',
    counterpoint:
      'A classical ideal within a particular textual tradition; its application to complex modern farming, research or self-defence requires interpretation and is contested.',
    sources: ['mahabharata', 'valpey2025'],
    page: '/theology/krishna-and-the-cows/',
  },
  {
    id: 'C-011',
    statement:
      'Goshalas may be poorly governed; “cow protection” institutions can leave animals worse off than if left on the street, and standards vary over time with management.',
    type: 'Empirical',
    confidence: 'Moderate',
    evidence:
      'Valpey 2020, ch. 4, includes a footnote that stray bovines brought to poorly funded and managed goshalas may leave them worse off, mentioning a Vrindavan example; elsewhere he notes not all goshalas function at a high level and standards can change with management.',
    counterpoint:
      'No systematic prevalence estimate is offered in the book. The point is a caution against treating the label “goshala” as evidence of good care.',
    sources: ['valpey2020'],
    page: '/initiatives/',
  },
  {
    id: 'C-012',
    statement:
      'Anticipatory communities of the kind Valpey sketches — integrating cow care, small-scale farming, devotional practice and outreach — exist in embryonic form but are not yet proven scalable alternatives to the dominant economy.',
    type: 'Empirical',
    confidence: 'Moderate',
    evidence:
      'Valpey 2020, ch. 6, and 2025, ch. 8–9, present Mayapur, New Vraja Dhama, Govardhan Eco Village and others as emerging examples; he calls them “anticipatory” rather than accomplished, and notes financial, managerial and cultural precarity.',
    counterpoint:
      'These communities depend on donations, land and charismatic leadership; their ecological and economic performance has not been systematically compared with alternatives.',
    sources: ['valpey2020', 'valpey2025'],
    page: '/frontier/#F-003',
  },
];

export const CLAIM_TYPES: ClaimType[] = ['Empirical', 'Normative', 'Theological'];
export const CLAIM_CONFIDENCE: Confidence[] = ['High', 'Moderate', 'Low', 'Contested'];
