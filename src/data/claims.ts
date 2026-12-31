export type ClaimType = 'Empirical' | 'Normative' | 'Theological';
export type Confidence = 'High' | 'Moderate' | 'Low' | 'Contested';

export type ArgumentLayer = {
  role: 'Reply' | 'Counter-reply' | 'Synthesis';
  text: string;
};

export type Claim = {
  id: string;
  statement: string;
  type: ClaimType;
  confidence: Confidence;
  evidence: string;
  counterpoint: string;
  layers: ArgumentLayer[];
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
    layers: [
      {
        role: 'Reply',
        text: 'The claim is deliberately modest: it concerns the cases documented in the survey, not every goshala in India. Even Pathmeda — often presented as the largest and most successful example — still combines a broad donor base with sales of cow products and rejects the language of simple self-sufficiency. A counterexample would need to be a named institution with audited accounts showing recurring self-sufficiency.',
      },
      {
        role: 'Counter-reply',
        text: 'A few self-sufficient cases would not refute a qualitative “most”, but the sample may still skew toward donation-dependent temple and charity goshalas while missing commercial dairy-linked institutions. “Self-sufficiency” is also ambiguous: it can mean fodder, land, labour, capital or operating cash, and in-kind support can hide dependence.',
      },
      {
        role: 'Synthesis',
        text: 'Retain Moderate confidence. The defensible claim is that donation and product income are prominent and recurring across the documented models, not that every goshala is insolvent. Any stronger claim needs a defined accounting boundary, a representative sample and current audited funding mixes.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The discrepancy itself is the robust finding. Whether the true number is closer to 3,000 or 12,000, the sources disagree by roughly a factor of four and do not state a consistent counting rule — registered versus unregistered, temple versus commercial, institutions versus cattle. That is enough to reject any single figure as a census.',
      },
      {
        role: 'Counter-reply',
        text: 'The 2002 official report may be the only count with an institutional basis, while higher figures may be rhetorical or include informal shelters. Emphasising the factor of four could give false precision to old numbers and distract from the more honest statement: nobody currently knows how many goshalas there are.',
      },
      {
        role: 'Synthesis',
        text: 'Keep Low confidence and treat the count as unknown rather than as a range. Do not use any of these figures in national cost or coverage models. Frontier question F-001 stands: rebuild the count from state registration records, field censuses and a clear definition of what counts as a goshala.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The snapshot still supports a narrower qualitative point: here is a documented goshala whose recurring donations covered about half of running costs, and whose announced biogas project had not been installed a year later. That gap between plans and operations is relevant regardless of whether the rupee figures remain current.',
      },
      {
        role: 'Counter-reply',
        text: 'One site cannot carry a general economic lesson. Its municipal partnership, land arrangement and compost income may be unusual, and the reported cost may omit in-kind land, family labour or capital expenditure. Treating “half of running costs” as typical would overstate what a single 2010s case can show.',
      },
      {
        role: 'Synthesis',
        text: 'Retain Moderate confidence only for the historical case facts, not for a benchmark. Use it as a worked example with explicit accounting caveats; current accounts from several goshalas using the same cost boundaries are needed for comparison.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'As a normative claim, lifelong care does not depend on universal compliance. The gap between the ideal and actual practice is precisely what the standard makes visible and auditable. Within the tradition, trust and non-betrayal are central to go-seva, so the norm has internal warrant even where institutions fail it.',
      },
      {
        role: 'Counter-reply',
        text: 'If the norm is rarely realised, it risks functioning as an ideal that shields institutions from criticism or imposes impossible burdens on resource-poor goshalas. A standard that says little about euthanasia, abandonment or limits on intake leaves institutions without practical guidance when care becomes unsustainable.',
      },
      {
        role: 'Synthesis',
        text: 'Keep High confidence as a normative commitment within the tradition, but always report it separately from practice. Define enforceable standards for lifelong intake, end-of-life care and surrender, and connect them to claim C-011 on governance and the verification fields in the initiatives directory.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The claim is explicitly about tactics and blind spots, not about the moral status of slaughter. The cited examples — neglect of the dairy industry, abuse while alive, and persecution of marginalised meat-eaters — show how a narrow prohibitionist frame can leave the cow’s vulnerability and other people’s suffering out of view.',
      },
      {
        role: 'Counter-reply',
        text: 'Tactical moderation can also blunt moral urgency. If slaughter is a fundamental wrong, movements may need single-issue clarity to mobilise support and resist normalisation. The evidence that broader welfare framing produces better outcomes for animals is itself limited and context-dependent.',
      },
      {
        role: 'Synthesis',
        text: 'Keep High confidence as a caution against one-dimensional activism, not as a universal rule against abolitionist voices. Judge tactics by whether they reduce harm without shifting burdens onto vulnerable people, and preserve room for both welfare reform and structural critique.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'Within Gaudīya Vaiṣṇava theology the claim is grounded in scripture, commentary and lived practice. It should be assessed by internal coherence, textual warrant and the kind of life it forms — not by demanding empirical proof of a theological relation. Dialogue partners can evaluate it on those terms without pretending it is a neutral description of nature.',
      },
      {
        role: 'Counter-reply',
        text: 'External readers may still see the claim as culturally conditioned, anthropocentric or entangled with caste and political projects. Other traditions give different accounts of the cow’s moral status, and even inside the tradition the ideal can coexist with neglect or hierarchy. Internal coherence does not settle external truth claims.',
      },
      {
        role: 'Synthesis',
        text: 'Keep High confidence as a disclosed theological claim of one tradition. Never use it as a premise in empirical or policy claims; continue the comparative sketch, give other traditions and secular views their strongest form, and test the tradition’s practices against its own standards.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The claim is practical rather than exclusively empirical: formation, ritual and cultivated taste can sustain care when duty alone becomes brittle. Virtue-ethics and contemplative traditions converge on the idea that repeated practice shapes attention; caring for specific animals daily is offered as a concrete school of that formation.',
      },
      {
        role: 'Counter-reply',
        text: 'Duty, incentives, law and social norms can change behaviour at scale, and “taste” can be cultivated for exclusionary or harmful ends. Aesthetic motivation may also be a luxury available to those with security and leisure. The psychological evidence is too unsettled to treat widened-self formation as a reliable lever.',
      },
      {
        role: 'Synthesis',
        text: 'Keep Moderate confidence and treat formation as a complementary mechanism, not a replacement for duties, rules and accountability. Test it longitudinally, design institutions that combine cultivation with enforceable standards, and watch for romanticising the gap between vision and transformation.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The classification is openly interpretive, but it has practical value: it directs attention to how desires and institutions are reproduced, not only to technology and policy. Valpey presents yoga and anticipatory communities as a candidate contribution to renewal, not as a proven consensus or single solution.',
      },
      {
        role: 'Counter-reply',
        text: 'Elevating culture to the decisive crisis can slip into idealism when energy, land, poverty and political power dominate material conditions. Yoga and devotional practice can also be privatised or used to pacify rather than transform, and there is no evidence that changing culture alone unlocks the other nine crises.',
      },
      {
        role: 'Synthesis',
        text: 'Keep Moderate confidence as a normative framework and hypothesis about causal roots. Pair cultural renewal with material and institutional reform, specify how cultural change would be observed, and treat it as one entry in a multi-dimensional response rather than a master key.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The thesis is framed as a contestable research programme, not a proven result. Its distinctive contribution is the accountability layer: transparent unit costs, funding mixes, lifelong-care records and verification could make cultural formation inspectable and open to refutation. Short-run alternatives may relieve symptoms without addressing how people are formed.',
      },
      {
        role: 'Counter-reply',
        text: 'Long time horizons and diffuse effects make “cultural leverage” nearly unfalsifiable, and the accountability layer can become a veneer of calculation over uncertain outcomes. Direct service, welfare and legal interventions deliver measurable harm reduction now. Donors with limited resources may reasonably prefer near-term, verifiable results rather than a wager on cultural transformation.',
      },
      {
        role: 'Synthesis',
        text: 'Contested is the right label. Keep it as a research programme with explicit falsification tests, compare it against direct alternatives, and require transparent costs, independent verification and no displacement of harm. Challenges Q-002, Q-003 and Q-004 define the work that could move it.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The passage gives a demanding ethical horizon: fearlessness as the highest gift challenges practices that inflict fear for gain, including industrial animal agriculture. As a theological and ethical ideal it can orient conduct without pretending to settle every hard case in advance.',
      },
      {
        role: 'Counter-reply',
        text: 'Classical texts contain multiple voices on ritual killing and violence, and a universal ideal still needs interpretation when obligations conflict — food security, self-defence, medical research, cultural practice. Invoking “all beings” can also override context or burden poor and marginalised people who did not choose their circumstances.',
      },
      {
        role: 'Synthesis',
        text: 'Keep High confidence as a theological claim within the textual tradition, not as a direct policy formula. Apply it through transparent interpretation alongside other traditions, distinguish principle from application, and reject uses that shame or coerce vulnerable people.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'Even without a prevalence estimate, documented failure cases are enough to reject the inference “this is called a goshala, therefore the animals are well cared for”. The claim concerns governance risk and variation, which is directly relevant to donors and to any directory that compares institutions.',
      },
      {
        role: 'Counter-reply',
        text: 'Anecdotes cannot establish how common poor care is, and the comparison baseline is not obvious: street life, slaughter or abandonment may also be harmful. A badly funded goshala might still be a net improvement for a particular animal. Highlighting failures can also stigmatise many responsible institutions.',
      },
      {
        role: 'Synthesis',
        text: 'Keep Moderate confidence and frame it as a risk against trusting labels, not a prevalence estimate. Support systematic welfare assessment, public reporting and governance standards; connect this claim to C-004’s norm and the directory’s verifiability fields without turning it into a blanket judgement.',
      },
    ],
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
    layers: [
      {
        role: 'Reply',
        text: 'The claim is already restrained: these communities exist as embryonic experiments, and Valpey himself calls them anticipatory rather than accomplished. Their value is as lived attempts at cultural renewal, not as evidence that they can replace the dominant economy at scale.',
      },
      {
        role: 'Counter-reply',
        text: 'Their dependence on donations, land and charismatic leadership limits replicability; small communities also face self-selection and survivorship bias. Without systematic data on finances, ecology, animal welfare and governance, celebration of “emerging examples” can romanticise precarious projects.',
      },
      {
        role: 'Synthesis',
        text: 'Keep Moderate confidence as existence-and-emergence evidence only. Longitudinal comparative studies should track financial sustainability, ecological performance, welfare outcomes and governance; define what scalability would actually require. Frontier question F-003 states the gap.',
      },
    ],
    sources: ['valpey2020', 'valpey2025'],
    page: '/frontier/#F-003',
  },
];

export const CLAIM_TYPES: ClaimType[] = ['Empirical', 'Normative', 'Theological'];
export const CLAIM_CONFIDENCE: Confidence[] = ['High', 'Moderate', 'Low', 'Contested'];
