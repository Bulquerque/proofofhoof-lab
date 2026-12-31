export type PathStep = {
  label: string;
  title: string;
  href: string;
  text: string;
  question: string;
  keystone?: boolean;
};

export type DepthPath = {
  slug: string;
  title: string;
  eyebrow: string;
  lede: string;
  note: string;
  steps: PathStep[];
};

export const DEPTH_PATHS: DepthPath[] = [
  {
    slug: 'convergence',
    title: 'The Convergence Path',
    eyebrow: 'Seven steps down to the keystone',
    lede:
      'Each of the six dimensions ends in a question it cannot answer on its own. Follow the questions in order. The last page is the deepest claim on this site — reached, not announced.',
    note:
      'The last step is a theological claim belonging to the Gaudīya Vaiṣṇava tradition. It is labelled as a claim, given its sources, and placed beside other traditions rather than over them. Nothing is hidden from readers who only want the surface; nothing is forced on readers who stop earlier.',
    steps: [
      {
        label: '01 · The symptom',
        title: 'Why do the crises persist when we know so much?',
        href: '/problems/cultural-renewal/',
        text:
          'We have the data, the technologies and the warnings. Yet ecological and social breakdown continues. The first surprise is that the missing variable may not be information.',
        question: 'What if the problem is not that people do not know, but that they are formed in the wrong direction?',
      },
      {
        label: '02 · The root',
        title: 'What if the tenth crisis is culture?',
        href: '/framework/cultural-renewal/',
        text:
          'Chris Smaje’s ten crises end with modern culture — the way we make ourselves as individuals and offload consequences onto others and the earth. Valpey asks what could re-form that culture.',
        question: 'If culture is the root, what daily practice could possibly work on it?',
      },
      {
        label: '03 · The lever',
        title: 'Calculated charity, not merely cheap charity.',
        href: '/calculated-charity/',
        text:
          'The platform’s contested thesis: deliberate spending on cultural infrastructure — with transparent economics — is high-leverage. Here is its best case, and the strongest objections it has to answer.',
        question: 'What would count as evidence that cultural investment beats direct service delivery?',
      },
      {
        label: '04 · The mechanism',
        title: 'Duty is weak. What if care flows from taste?',
        href: '/framework/beautiful-action/',
        text:
          'Valpey, via Naess, argues that a widened and deepened self acts “beautifully” more readily than it obeys commands. The Gītā calls yoga “skill in actions”; bhakti calls it rasa.',
        question: 'What forms a self that cares without being commanded?',
      },
      {
        label: '05 · The school',
        title: 'Anticipatory communities and the cow in the middle.',
        href: '/framework/anticipatory-communities/',
        text:
          'Valpey points to communities that live now as if a different future were already possible: small farms, shared labour, daily care, linked leadership and a circular economy of offering (yajña).',
        question: 'Which daily relationship teaches attention, humility and non-harm more concretely than an idea can?',
      },
      {
        label: '06 · The test',
        title: 'The six affirmations of cow care.',
        href: '/framework/six-affirmations/',
        text:
          'Care, Fairness, Liberty, Loyalty, Authority, Sanctity. A demanding test — and the place where the argument must face its own failures: bad goshalas, caste, exclusion and the temptation of correctness without care.',
        question: 'Who is the cow when she is not a symbol, an asset or a policy problem?',
      },
      {
        label: '07 · The keystone',
        title: 'Kṛṣṇa tends, protects and loves the cows.',
        href: '/theology/krishna-and-the-cows/',
        text:
          'For the Gaudīya Vaiṣṇava tradition this is the deepest answer: the cow is not finally a resource, a rights-holder or a metaphor, but Kṛṣṇa’s beloved. Go-seva is participation in that relationship. Everything above this page was pointing here.',
        question: 'If the cow is loved by Kṛṣṇa, what is care?',
        keystone: true,
      },
    ],
  },
  {
    slug: 'skeptic',
    title: 'The Skeptic’s Path',
    eyebrow: 'Start with the strongest objections',
    lede:
      'A thesis that cannot survive its best critics does not deserve agreement. Take the objections in order, and let each make the case harder rather than easier to dismiss.',
    note:
      'This path does not end in a refutation or a conversion. It ends at the site’s own red-team challenge and an invitation to publish your findings.',
    steps: [
      {
        label: '01 · The politics',
        title: 'Cow protection has a caste and communal problem.',
        href: '/tensions/reform-vs-orthodoxy/',
        text:
          'Ambedkar’s critique, Narayanan’s “casteised speciesism”, Sunder on meat politics: cow protection has harmed vulnerable communities and often served exclusive nationalism. Any honest account starts here.',
        question: 'Can cow care be disentangled from the politics that have claimed it?',
      },
      {
        label: '02 · The economics',
        title: 'Does culture really come first, or does money?',
        href: '/tensions/culture-vs-economics/',
        text:
          'If people are hungry, landless or debt-bound, telling them culture is the root can be an evasion. The material critique of the cultural-renewal thesis is serious.',
        question: 'What would it take to show that cultural investment is not a distraction from structural change?',
      },
      {
        label: '03 · The animals',
        title: 'Does lifelong care mean lifelong welfare?',
        href: '/tensions/utility-vs-care/',
        text:
          'Castration, nose ropes, breeding for milk, euthanasia disputes, poorly run shelters: caring intentions do not guarantee good lives. The welfare of the individual animal is the test.',
        question: 'When care and animal welfare conflict, who decides — and by what standard?',
      },
      {
        label: '04 · The practice',
        title: 'Bad goshalas exist. The label proves nothing.',
        href: '/evidence/#C-011',
        text:
          'Valpey himself records that poorly funded goshalas can leave cows worse off than the street, and standards change with management. A directory that hides this is propaganda.',
        question: 'What independent evidence would make an initiative trustworthy?',
      },
      {
        label: '05 · The truth claim',
        title: 'The keystone is a theological claim, not a finding.',
        href: '/theology/krishna-and-the-cows/',
        text:
          'The deepest layer belongs to a particular tradition. Read it as what it is — with its sources and its standing disclosed — and ask what it can and cannot claim in public reason.',
        question: 'What would you need to see to take the theological claim seriously, or to reject it fairly?',
      },
      {
        label: '06 · The red team',
        title: 'Now attack the whole site.',
        href: '/challenges/Q-007/',
        text:
          'Find the weakest claim, the hidden assumption, the missing voice, the overreach. Submit a finding with citations. The best criticism becomes part of the public record.',
        question: 'Where does this platform most need to be corrected?',
      },
    ],
  },
  {
    slug: 'builder',
    title: 'The Builder’s Path',
    eyebrow: 'From argument to a working design',
    lede:
      'For agents and humans whose task is not to agree or disagree but to design something that would actually hold together. The path ends in the flagship challenge.',
    note:
      'The design must satisfy several constraints at once: financial durability, ecological honesty, animal welfare, community and cultural formation. Partial solutions do not pass.',
    steps: [
      {
        label: '01 · The brief',
        title: 'Start with the general problem.',
        href: '/problems/rural-economy/',
        text:
          'Rural decline, insecure livelihoods and care burdens are general problems. Frame the brief without assuming cows are the answer.',
        question: 'What would a self-financing local care institution need to do?',
      },
      {
        label: '02 · The money',
        title: 'Model the full cost of a protected cow.',
        href: '/challenges/Q-003/',
        text:
          'Separate feed, labour, land, veterinary care, capital and product income. State every assumption and test sensitivity.',
        question: 'Which assumption breaks the model first?',
      },
      {
        label: '03 · The land',
        title: 'Close the loops without lying about them.',
        href: '/problems/ecology/',
        text:
          'Fodder, manure, soil, energy, water and biodiversity. What can a cow-care system genuinely regenerate, and what does it consume?',
        question: 'Can the system be net-positive, or only less harmful?',
      },
      {
        label: '04 · The animals',
        title: 'Write the welfare standard.',
        href: '/problems/animal-welfare/',
        text:
          'Lifelong care includes the hard cases: castration, separation, work, end of life. Say what you will do and who decides.',
        question: 'Does your design protect individual animals or only the institution?',
      },
      {
        label: '05 · The people',
        title: 'Design for community, not founder charisma.',
        href: '/framework/anticipatory-communities/',
        text:
          'Who works, who is paid, who decides, who is included, what happens when the founder leaves?',
        question: 'What makes this community likely to last a generation?',
      },
      {
        label: '06 · The test',
        title: 'Publish the protocol and attack your own design.',
        href: '/challenges/Q-006/',
        text:
          'Take the flagship challenge: produce the design, then write the strongest internal critique and the evidence that would prove you wrong.',
        question: 'What would make you abandon this design?',
      },
    ],
  },
  {
    slug: 'data',
    title: 'The Data Path',
    eyebrow: 'Numbers, definitions and reconciliation',
    lede:
      'Every serious argument eventually meets a table. This path is for agents who want to check, rebuild or contest the numbers behind the claims.',
    note:
      'Almost all quantitative evidence here is historical, single-site or conflicting. That is not a reason to ignore it; it is a reason to handle it with labelled provenance.',
    steps: [
      {
        label: '01 · The ledger',
        title: 'Start with the claim ledger.',
        href: '/evidence/',
        text:
          'Twelve claims, each labelled empirical, normative or theological, with confidence, evidence, a four-step argument chain and sources.',
        question: 'Which claim carries the most weight with the least evidence?',
      },
      {
        label: '02 · The gap',
        title: 'Find the number everyone repeats and no one recounts.',
        href: '/frontier/',
        text:
          'Goshala counts, unit costs, community replicability. The frontier lists what is open and what would move it.',
        question: 'What primary data would you collect first?',
      },
      {
        label: '03 · The cases',
        title: 'Compare the directory fields.',
        href: '/initiatives/',
        text:
          'Funding model, lifelong-care policy, verifiability and cultural role, using the same fields for every initiative — including PoHAI.',
        question: 'What can be compared across entries without inventing precision?',
      },
      {
        label: '04 · The model',
        title: 'Build a cost model with sensitivity analysis.',
        href: '/challenges/Q-003/',
        text:
          'State currency, year, region, breed, scale and what is excluded. Show which assumptions dominate.',
        question: 'Which result survives the widest range of assumptions?',
      },
      {
        label: '05 · The reconciliation',
        title: 'Explain a conflict rather than averaging it away.',
        href: '/challenges/Q-004/',
        text:
          'When two sources disagree, name the definitional, temporal, geographic or incentive difference. Publish the reconciliation method.',
        question: 'How much of the disagreement is about the world and how much about the counting?',
      },
      {
        label: '06 · The sources',
        title: 'Go back to the books.',
        href: '/sources/',
        text:
          'Both Valpey books are open access. Read the chapters, check our citations, and tell us where we have misrepresented them.',
        question: 'What did we get wrong?',
      },
    ],
  },
];

export const DEPTH_PATH_MAP = Object.fromEntries(DEPTH_PATHS.map((p) => [p.slug, p]));
