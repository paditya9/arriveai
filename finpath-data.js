// ===================== CARD DATABASE =====================
// Annual fees, credits, and rewards verified as of 2024

const CARDS = {

  // ---- INTERNATIONAL / NO SSN TIER ----

  DESERVE_EDU: {
    id: 'DESERVE_EDU',
    name: 'Deserve EDU Mastercard',
    issuer: 'Deserve',
    annualFee: 0,
    phase: [1, 2],
    requiresSSN: false,
    requiresITIN: false,
    creditScoreMin: null,
    tags: ['No SSN', 'Student', 'International'],
    rewards: { base: '1% on everything', dining: '1%', grocery: '1%', travel: '1%' },
    highlights: ['No SSN required', 'Amazon Prime Student (1 yr free)', 'No annual fee', 'No foreign transaction fee'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'The #1 first card for new international students. Uses your visa + passport + US bank account instead of SSN. Apply the week you arrive.',
    icon: '🎓',
    color: '#4F46E5',
    applyUrl: 'https://www.deserve.com/edu',
    referralBonus: { referrer: 2000, referee: 2000, currency: 'Points', condition: 'upon approval' }
  },

  PETAL2: {
    id: 'PETAL2',
    name: 'Petal 2 Visa Credit Card',
    issuer: 'WebBank / Petal',
    annualFee: 0,
    phase: [1, 2],
    requiresSSN: false,
    requiresITIN: false,
    creditScoreMin: null,
    tags: ['No SSN', 'Student', 'Cash Flow Based'],
    rewards: { base: '1.5% after 12 on-time payments', dining: '2–10% at select merchants', grocery: '2–10%', travel: '1.5%' },
    highlights: ['No credit check — uses bank account cash flow', 'No SSN required', 'Up to 1.5% base cashback', 'No annual fee'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'Approved based on your bank account cash flow, not credit score. Perfect for students who have consistent deposits but zero US credit history.',
    icon: '🌿',
    color: '#10B981',
    applyUrl: 'https://www.petalcard.com',
    referralBonus: { referrer: 0, referee: 0, currency: 'Cashback', condition: 'No referral program currently' }
  },

  // ---- STUDENT / STARTER TIER ----

  DISCOVER_STUDENT: {
    id: 'DISCOVER_STUDENT',
    name: 'Discover it® Student Cash Back',
    issuer: 'Discover',
    annualFee: 0,
    phase: [1, 2],
    requiresSSN: false,
    requiresITIN: true,
    creditScoreMin: null,
    tags: ['Student', 'ITIN Accepted', 'Rotating 5%'],
    rewards: { base: '1%', dining: '5% (rotating Q)', grocery: '5% (rotating Q)', travel: '1%' },
    highlights: ['5% rotating categories (Amazon, gas, groceries)', 'Cashback Match at end of Year 1', 'ITIN accepted', 'Free FICO score monthly'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'Accepts ITIN — huge for new arrivals. Discover doubles ALL your cashback at the end of Year 1. The Cashback Match alone is worth hundreds.',
    icon: '🔄',
    color: '#F59E0B',
    applyUrl: 'https://www.discover.com/credit-cards/student/',
    referralBonus: { referrer: 50, referee: 50, currency: 'Statement Credit', condition: 'friend approved + first purchase' }
  },

  CAP1_SAVOR_STUDENT: {
    id: 'CAP1_SAVOR_STUDENT',
    name: 'Capital One SavorOne Student',
    issuer: 'Capital One',
    annualFee: 0,
    phase: [1, 2],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: null,
    tags: ['Student', 'Dining', 'Grocery'],
    rewards: { base: '1%', dining: '3%', grocery: '3%', streaming: '3%', entertainment: '3%' },
    highlights: ['3% dining, groceries, streaming, entertainment', 'No annual fee', 'No foreign transaction fee', 'Good first approval odds'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'Best no-fee student card for foodies. 3% on dining and groceries with no annual fee. Great early card once you have SSN.',
    icon: '🍔',
    color: '#EF4444',
    applyUrl: 'https://www.capitalone.com/credit-cards/savorone-student/',
    referralBonus: { referrer: 30, referee: 30, currency: 'Statement Credit', condition: 'friend approved' }
  },

  CAP1_QS_STUDENT: {
    id: 'CAP1_QS_STUDENT',
    name: 'Capital One Quicksilver Student',
    issuer: 'Capital One',
    annualFee: 0,
    phase: [1, 2],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: null,
    tags: ['Student', 'Flat Cashback'],
    rewards: { base: '1.5%', dining: '1.5%', grocery: '1.5%', travel: '1.5%' },
    highlights: ['1.5% on everything, no thinking required', 'No annual fee', '$50 bonus after $100 spend'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'The set-it-and-forget-it student card. 1.5% everywhere, no rotating categories. Simple and reliable for building history.',
    icon: '⚡',
    color: '#6366F1',
    applyUrl: 'https://www.capitalone.com/credit-cards/quicksilver-student/',
    referralBonus: { referrer: 30, referee: 30, currency: 'Statement Credit', condition: 'friend approved' }
  },

  // ---- NO-FEE CASH BACK TIER ----

  CHASE_CFU: {
    id: 'CHASE_CFU',
    name: 'Chase Freedom Unlimited',
    issuer: 'Chase',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 670,
    tags: ['Chase UR', 'Flat Cashback', 'No Fee'],
    rewards: { base: '1.5%', dining: '3%', drugstore: '3%', travel: '5% (Chase portal)' },
    highlights: ['1.5% on everything', '3% dining + drugstores', 'Earns Chase Ultimate Rewards', 'Pairs perfectly with Sapphire'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'The everyday workhorse of the Chase ecosystem. Earns transferable UR points. Stack with Freedom Flex for category 5x and Sapphire for travel transfers.',
    icon: '🏃',
    color: '#2563EB',
    applyUrl: 'https://creditcards.chase.com/cash-back-credit-cards/freedom/unlimited',
    referralBonus: { referrer: 20000, referee: 20000, currency: 'Chase UR Points', condition: 'friend approved + $500 spend' }
  },

  CHASE_CFF: {
    id: 'CHASE_CFF',
    name: 'Chase Freedom Flex',
    issuer: 'Chase',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 670,
    tags: ['Chase UR', '5x Rotating', 'No Fee'],
    rewards: { base: '1%', dining: '3%', drugstore: '3%', rotating: '5% (up to $1,500/quarter)', travel: '5% (Chase portal)' },
    highlights: ['5% rotating categories (Amazon, gas, Walmart, restaurants)', '3% permanent dining + drugstores', 'Earns Chase UR points', '$200 bonus after $500 spend'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'Max out the 5% rotating categories every quarter, then use the CFU for everything else. The core of an optimal no-fee Chase setup.',
    icon: '🔄',
    color: '#1D4ED8',
    applyUrl: 'https://creditcards.chase.com/cash-back-credit-cards/freedom/flex',
    referralBonus: { referrer: 20000, referee: 20000, currency: 'Chase UR Points', condition: 'friend approved + $500 spend' }
  },

  WF_ACTIVE: {
    id: 'WF_ACTIVE',
    name: 'Wells Fargo Active Cash',
    issuer: 'Wells Fargo',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 670,
    tags: ['2% Flat', 'No Fee', 'Simple'],
    rewards: { base: '2%', dining: '2%', grocery: '2%', travel: '2%' },
    highlights: ['2% unlimited cashback on everything', 'No annual fee', '$200 cash rewards after $500 spend', 'Cell phone protection'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'The best flat-rate no-fee card. 2% on every single purchase. If you hate thinking about categories, this is your card.',
    icon: '💵',
    color: '#DC2626',
    applyUrl: 'https://www.wellsfargo.com/credit-cards/active-cash/',
    referralBonus: { referrer: 0, referee: 0, currency: 'N/A', condition: 'No referral program' }
  },

  WF_AUTOGRAPH: {
    id: 'WF_AUTOGRAPH',
    name: 'Wells Fargo Autograph',
    issuer: 'Wells Fargo',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 680,
    tags: ['3x Multiple Categories', 'No Fee', 'Travel'],
    rewards: { base: '1x', dining: '3x', travel: '3x', gas: '3x', transit: '3x', streaming: '3x', phone: '3x' },
    highlights: ['3x on 6 categories: dining, travel, gas, transit, streaming, phone plans', '$200 cash rewards after $1K spend', 'No annual fee', 'No foreign transaction fee'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'Underrated gem. 3x on travel AND dining AND gas AND streaming — all with no annual fee. Strong everyday card that beats most category cards.',
    icon: '✍️',
    color: '#B91C1C',
    applyUrl: 'https://www.wellsfargo.com/credit-cards/autograph/',
    referralBonus: { referrer: 0, referee: 0, currency: 'N/A', condition: 'No referral program' }
  },

  CAP1_QS: {
    id: 'CAP1_QS',
    name: 'Capital One Quicksilver',
    issuer: 'Capital One',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 670,
    tags: ['1.5% Flat', 'No Fee'],
    rewards: { base: '1.5%', dining: '1.5%', grocery: '1.5%', travel: '1.5%' },
    highlights: ['1.5% unlimited cashback', '$200 bonus after $500 spend', 'No annual fee', 'No foreign transaction fee'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'The non-student version with a $200 sign-up bonus. Solid everyday 1.5% card from Capital One.',
    icon: '🌪️',
    color: '#7C3AED',
    applyUrl: 'https://www.capitalone.com/credit-cards/quicksilver/',
    referralBonus: { referrer: 50, referee: 50, currency: 'Statement Credit', condition: 'friend approved' }
  },

  CAP1_SAVOR: {
    id: 'CAP1_SAVOR',
    name: 'Capital One SavorOne',
    issuer: 'Capital One',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 670,
    tags: ['3% Dining', 'No Fee', 'Grocery'],
    rewards: { base: '1%', dining: '3%', grocery: '3%', entertainment: '3%', streaming: '3%' },
    highlights: ['3% dining, 3% grocery, 3% entertainment, 3% streaming', 'No annual fee', '$200 bonus after $500 spend', 'No foreign transaction fee'],
    annualCredits: 0,
    netAnnualCost: 0,
    creditBreakdown: [],
    description: 'Best no-fee dining + grocery card outside of premium tier. Perfect second or third card when you have SSN and some history.',
    icon: '🥘',
    color: '#EA580C',
    applyUrl: 'https://www.capitalone.com/credit-cards/savorone/',
    referralBonus: { referrer: 50, referee: 50, currency: 'Statement Credit', condition: 'friend approved' }
  },

  AMEX_BCE: {
    id: 'AMEX_BCE',
    name: 'Amex Blue Cash Everyday',
    issuer: 'American Express',
    annualFee: 0,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 670,
    tags: ['3% Grocery', 'No Fee', 'Amex'],
    rewards: { base: '1%', grocery: '3% (up to $6K/yr)', gas: '3% (up to $6K/yr)', online: '3% (up to $6K/yr)' },
    highlights: ['3% US supermarkets (up to $6K/year)', '3% US gas stations', '3% US online retail', '$84 Disney Bundle credit', 'No annual fee'],
    annualCredits: 84,
    netAnnualCost: -84,
    creditBreakdown: [
      { label: '$7/month Disney Bundle credit', value: 84, type: 'credit' }
    ],
    description: 'Amex\'s no-fee grocery powerhouse. Entry point into the Amex ecosystem. The Disney Bundle credit makes it essentially free.',
    icon: '💙',
    color: '#2563EB',
    applyUrl: 'https://www.americanexpress.com/us/credit-cards/card/blue-cash-everyday/',
    referralBonus: { referrer: 10000, referee: 10000, currency: 'Amex MR Points', condition: 'friend approved + spend met' }
  },

  // ---- MID-TIER ANNUAL FEE ----

  AMEX_BCP: {
    id: 'AMEX_BCP',
    name: 'Amex Blue Cash Preferred',
    issuer: 'American Express',
    annualFee: 95,
    phase: [2, 3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 680,
    tags: ['6% Grocery', 'Streaming', 'Amex'],
    rewards: { base: '1%', grocery: '6% (up to $6K/yr)', grocery_note: 'then 1%', gas: '3%', transit: '3%', streaming: '6%' },
    highlights: ['6% US supermarkets (up to $6K/year)', '6% select streaming services', '3% US gas + transit', '$84 Disney Bundle credit'],
    annualCredits: 84,
    netAnnualCost: 11,
    creditBreakdown: [
      { label: 'Annual fee', value: -95, type: 'cost' },
      { label: '$7/month Disney Bundle credit', value: 84, type: 'credit' }
    ],
    description: 'If you spend $400+/month on groceries, the 6% rate pays for the fee easily. Best grocery card in the US market.',
    icon: '🛒',
    color: '#1E40AF',
    applyUrl: 'https://www.americanexpress.com/us/credit-cards/card/blue-cash-preferred/',
    referralBonus: { referrer: 10000, referee: 10000, currency: 'Amex MR Points', condition: 'friend approved + spend met' }
  },

  CHASE_CSP: {
    id: 'CHASE_CSP',
    name: 'Chase Sapphire Preferred',
    issuer: 'Chase',
    annualFee: 95,
    phase: [3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 700,
    tags: ['Chase UR', 'Travel', 'Transfer Partners'],
    rewards: { base: '1x', dining: '3x', travel: '3x (Chase portal)', hotel: '5x (Chase Hotels)', streaming: '3x', grocery_online: '3x' },
    highlights: ['3x travel + dining', '13 airline & hotel transfer partners', '$50 annual hotel credit', '60,000 point sign-up bonus', 'Points worth 25% more via Chase portal'],
    annualCredits: 50,
    netAnnualCost: 45,
    creditBreakdown: [
      { label: 'Annual fee', value: -95, type: 'cost' },
      { label: '$50 annual hotel credit', value: 50, type: 'credit' }
    ],
    description: 'The most popular travel card in the US. Unlocks Chase\'s 13 transfer partners (Hyatt, United, BA). Combine with Freedom Flex/Unlimited for max UR earnings.',
    icon: '🌍',
    color: '#1E3A5F',
    applyUrl: 'https://creditcards.chase.com/travel-credit-cards/sapphire/preferred',
    referralBonus: { referrer: 15000, referee: 60000, currency: 'Chase UR Points', condition: 'friend approved + $4K spend in 3 months' }
  },

  // ---- PREMIUM TIER ----

  AMEX_GOLD: {
    id: 'AMEX_GOLD',
    name: 'American Express Gold Card',
    issuer: 'American Express',
    annualFee: 325,
    phase: [3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 700,
    tags: ['4x Dining', '4x Grocery', 'Amex MR', 'Premium'],
    rewards: { base: '1x', dining: '4x (worldwide)', grocery: '4x (US supermarkets, up to $25K/yr)', flights: '3x (direct from airline)' },
    highlights: [
      '4x at restaurants worldwide',
      '4x at US supermarkets (up to $25K/year)',
      '3x on flights booked direct',
      '$120 Uber Cash ($10/month)',
      '$120 dining credit ($10/month at Grubhub, Goldbelly, etc.)',
      '$84 Dunkin\' credit ($7/month)',
      '$100 Resy credit (annual)',
      'Access to Amex Offers'
    ],
    annualCredits: 424,
    netAnnualCost: -99,
    creditBreakdown: [
      { label: 'Annual fee', value: -325, type: 'cost' },
      { label: '$120 Uber Cash ($10/mo)', value: 120, type: 'credit' },
      { label: '$120 Dining credit ($10/mo)', value: 120, type: 'credit' },
      { label: '$84 Dunkin\' credit ($7/mo)', value: 84, type: 'credit' },
      { label: '$100 Resy credit (annual)', value: 100, type: 'credit' }
    ],
    description: 'The best everyday rewards card if you dine out or buy groceries. $424 in annual credits vs $325 fee = net +$99 before you earn a single point. 4x dining is unmatched.',
    icon: '🥇',
    color: '#D97706',
    applyUrl: 'https://www.americanexpress.com/us/credit-cards/card/gold-card/',
    referralBonus: { referrer: 15000, referee: 75000, currency: 'Amex MR Points', condition: 'friend approved + $6K spend in 6 months' }
  },

  AMEX_PLATINUM: {
    id: 'AMEX_PLATINUM',
    name: 'American Express Platinum Card',
    issuer: 'American Express',
    annualFee: 695,
    phase: [3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 720,
    tags: ['5x Flights', 'Lounge Access', 'Travel', 'Amex MR', 'Premium'],
    rewards: { base: '1x', flights: '5x (direct + Amex Travel)', hotels: '5x (Amex Travel)', other: '1x' },
    highlights: [
      '5x flights booked direct or via Amex Travel',
      '$200 airline fee credit (annual)',
      '$200 Uber Cash ($15/mo + $20 in December)',
      '$240 digital entertainment credit ($20/mo)',
      '$189 CLEAR Plus credit',
      '$100 Saks Fifth Avenue credit ($50 semi-annual)',
      '$155 Walmart+ credit',
      'Centurion Lounge + Priority Pass + Delta Sky Club access',
      'Global Entry / TSA PreCheck credit ($100)'
    ],
    annualCredits: 1584,
    netAnnualCost: -889,
    creditBreakdown: [
      { label: 'Annual fee', value: -695, type: 'cost' },
      { label: '$200 airline fee credit', value: 200, type: 'credit' },
      { label: '$200 Uber Cash', value: 200, type: 'credit' },
      { label: '$240 digital entertainment', value: 240, type: 'credit' },
      { label: '$189 CLEAR Plus', value: 189, type: 'credit' },
      { label: '$100 Saks credit', value: 100, type: 'credit' },
      { label: '$155 Walmart+ credit', value: 155, type: 'credit' },
      { label: '$100 Global Entry/PreCheck', value: 100, type: 'credit' }
    ],
    description: 'The ultimate travel card. $1,584 in potential credits vs $695 fee — net +$889 if you maximize everything. Best for frequent flyers who use lounges.',
    icon: '🏆',
    color: '#9CA3AF',
    applyUrl: 'https://www.americanexpress.com/us/credit-cards/card/platinum/',
    referralBonus: { referrer: 15000, referee: 80000, currency: 'Amex MR Points', condition: 'friend approved + $8K spend in 6 months' }
  },

  CHASE_CSR: {
    id: 'CHASE_CSR',
    name: 'Chase Sapphire Reserve',
    issuer: 'Chase',
    annualFee: 550,
    phase: [3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 720,
    tags: ['Chase UR', 'Travel', 'Lounge', 'Premium'],
    rewards: { base: '1x', dining: '3x', travel: '3x', lyft: '10x', hotels_chase: '10x', flights_chase: '5x' },
    highlights: [
      '$300 annual travel credit (auto)',
      '3x travel + dining worldwide',
      'Priority Pass Select (unlimited guests)',
      '1.5¢ per point through Chase portal',
      '$100 Global Entry / TSA PreCheck credit',
      '10x Lyft, 10x Chase Hotels',
      'Complimentary DashPass'
    ],
    annualCredits: 300,
    netAnnualCost: 250,
    creditBreakdown: [
      { label: 'Annual fee', value: -550, type: 'cost' },
      { label: '$300 travel credit (automatic)', value: 300, type: 'credit' }
    ],
    description: 'After the $300 travel credit, effective fee is $250. Points worth 1.5¢ each through Chase Travel. Pairs with CFU + CFF for the most powerful no-AF combo.',
    icon: '💎',
    color: '#374151',
    applyUrl: 'https://creditcards.chase.com/travel-credit-cards/sapphire/reserve',
    referralBonus: { referrer: 10000, referee: 60000, currency: 'Chase UR Points', condition: 'friend approved + $4K spend in 3 months' }
  },

  CAP1_VENTUREX: {
    id: 'CAP1_VENTUREX',
    name: 'Capital One Venture X',
    issuer: 'Capital One',
    annualFee: 395,
    phase: [3],
    requiresSSN: true,
    requiresITIN: false,
    creditScoreMin: 720,
    tags: ['2x Everywhere', 'Lounge', 'Travel', 'Premium'],
    rewards: { base: '2x', hotels: '10x (Cap1 Travel)', rentals: '10x', flights: '5x (Cap1 Travel)' },
    highlights: [
      '2x miles on every purchase',
      '$300 annual travel portal credit',
      '10,000 bonus miles on anniversary ($100 value)',
      'Unlimited Priority Pass + Capital One Lounge',
      '$100 Global Entry / TSA PreCheck',
      'No foreign transaction fee'
    ],
    annualCredits: 400,
    netAnnualCost: -5,
    creditBreakdown: [
      { label: 'Annual fee', value: -395, type: 'cost' },
      { label: '$300 travel portal credit', value: 300, type: 'credit' },
      { label: '10K anniversary miles ($100)', value: 100, type: 'credit' }
    ],
    description: 'Net cost is essentially $0 after credits. Lounge access, 2x everywhere, and 10K anniversary miles make this the most accessible premium travel card.',
    icon: '🚀',
    color: '#DC2626',
    applyUrl: 'https://www.capitalone.com/credit-cards/venture-x/',
    referralBonus: { referrer: 25000, referee: 75000, currency: 'Capital One Miles', condition: 'friend approved + $4K spend in 3 months' }
  }
};

// ===================== FRIEND NETWORK (Demo) =====================
const FRIENDS = [
  {
    id: 'alex',
    name: 'Alex Chen',
    initials: 'AC',
    visa: 'F-1',
    year: 'Year 3 at UMD',
    phase: 3,
    wallet: ['AMEX_GOLD', 'CHASE_CFU', 'CHASE_CSP', 'CHASE_CFF'],
    avatar: 'linear-gradient(135deg, #6366F1, #10B981)'
  },
  {
    id: 'maria',
    name: 'Maria Santos',
    initials: 'MS',
    visa: 'F-1',
    year: 'Year 2 at UMD',
    phase: 2,
    wallet: ['DISCOVER_STUDENT', 'CHASE_CFF', 'WF_ACTIVE'],
    avatar: 'linear-gradient(135deg, #EC4899, #F59E0B)'
  },
  {
    id: 'priya',
    name: 'Priya Sharma',
    initials: 'PS',
    visa: 'F-1',
    year: 'Year 2 at UMD',
    phase: 2,
    wallet: ['CAP1_SAVOR', 'PETAL2', 'AMEX_BCE'],
    avatar: 'linear-gradient(135deg, #0EA5E9, #7C3AED)'
  },
  {
    id: 'jake',
    name: 'Jake Kim',
    initials: 'JK',
    visa: 'OPT',
    year: 'Alumni — Year 4',
    phase: 3,
    wallet: ['AMEX_PLATINUM', 'AMEX_GOLD', 'CHASE_CSR', 'CAP1_VENTUREX', 'CHASE_CFF'],
    avatar: 'linear-gradient(135deg, #F59E0B, #EF4444)'
  },
  {
    id: 'sara',
    name: 'Sara Patel',
    initials: 'SP',
    visa: 'F-1',
    year: 'Year 1 at UMD',
    phase: 1,
    wallet: ['DESERVE_EDU', 'DISCOVER_STUDENT'],
    avatar: 'linear-gradient(135deg, #10B981, #6366F1)'
  }
];

// ===================== UMD CAMPUS RESOURCES =====================
const UMD_RESOURCES = [
  {
    icon: '🌍',
    cat: 'International Students',
    name: 'UMD ISSS — International Student & Scholar Services',
    desc: 'Your most important UMD resource. ITIN application guidance, work authorization, OPT/CPT advising, and financial literacy events for F-1 and J-1 students.',
    url: 'https://isss.umd.edu',
    urlLabel: 'isss.umd.edu',
    tag: 'ITIN Help • Work Auth'
  },
  {
    icon: '💵',
    cat: 'Financial Aid',
    name: 'Financial Aid for International Students',
    desc: 'UMD\'s official financial aid resources page for international students — scholarships, funding opportunities, and policy guidance specific to your visa status.',
    url: 'https://financialaid.umd.edu/resources-policies/international-students',
    urlLabel: 'financialaid.umd.edu',
    tag: 'Scholarships • Funding'
  },
  {
    icon: '💼',
    cat: 'On-Campus Jobs',
    name: 'UMD Handshake — Student Employment',
    desc: 'F-1 students can work up to 20 hrs/week on campus. On-campus income counts toward credit card income requirements and helps qualify for higher credit limits. Search "on-campus" filter.',
    url: 'https://careers.umd.edu/handshake',
    urlLabel: 'careers.umd.edu/handshake',
    tag: 'F-1 Authorized • 20 hrs/week'
  },
  {
    icon: '🆘',
    cat: 'Emergency Funding',
    name: 'Emergency Funding & Basic Needs (Engineering)',
    desc: 'Emergency financial assistance for unexpected hardship. International students are eligible. Also covers basic needs support. Apply through this portal.',
    url: 'https://eng.umd.edu/scholarships/emergency-funding-basic-needs',
    urlLabel: 'eng.umd.edu',
    tag: 'Emergency Aid • Basic Needs'
  },
  {
    icon: '📚',
    cat: 'Financial Literacy',
    name: 'UMD Libraries — Financial Literacy Guide',
    desc: 'UMD\'s curated guide to financial literacy resources — budgeting, investing, credit building tools, and free databases available to all UMD students.',
    url: 'https://lib.guides.umd.edu/financialliteracy/UMD',
    urlLabel: 'lib.guides.umd.edu',
    tag: 'Free Resources'
  },
  {
    icon: '🏦',
    cat: 'Financial Workshops',
    name: 'M&T Bank @ Stamp — Financial Education Workshops',
    desc: 'Free in-person financial education workshops at the Stamp Student Union, hosted with M&T Bank. Topics include credit building, budgeting, and banking basics.',
    url: 'https://stamp.umd.edu/dine_shop/mt_bank/financial_education_workshops',
    urlLabel: 'stamp.umd.edu',
    tag: 'Free Workshops • Stamp Union'
  },
  {
    icon: '🌱',
    cat: 'Wellness & Support',
    name: 'Thrive Center — Student Affairs',
    desc: 'UMD\'s holistic student wellness hub. Financial stress counseling, connecting students to emergency resources, and wellbeing programs including for international students.',
    url: 'https://studentaffairs.umd.edu/support-resources/thrive-center',
    urlLabel: 'studentaffairs.umd.edu',
    tag: 'Counseling • Wellbeing'
  },
  {
    icon: '📋',
    cat: 'Tax ID',
    name: 'Apply for an ITIN (IRS Form W-7)',
    desc: 'An ITIN unlocks Discover, Capital One, and some Amex cards without an SSN. File IRS Form W-7 — your ISSS office can guide you. Takes 6–8 weeks to receive.',
    url: 'https://www.irs.gov/individuals/individual-taxpayer-identification-number',
    urlLabel: 'irs.gov',
    tag: 'Opens More Card Options'
  }
];

// ===================== AI KNOWLEDGE BASE =====================
const AI_KB = {

  // --- CARD PATTERN DETECTION ---
  detectCards(text) {
    const t = text.toLowerCase();
    const found = [];
    const patterns = [
      { id: 'AMEX_GOLD', patterns: ['amex gold', 'american express gold', 'gold card', 'gold amex'] },
      { id: 'AMEX_PLATINUM', patterns: ['amex platinum', 'american express platinum', 'platinum card', 'amex plat', 'the platinum'] },
      { id: 'AMEX_BCE', patterns: ['blue cash everyday', 'amex bce', 'amex blue cash everyday', 'bce'] },
      { id: 'AMEX_BCP', patterns: ['blue cash preferred', 'amex bcp', 'amex blue cash preferred', 'bcp'] },
      { id: 'CHASE_CFU', patterns: ['freedom unlimited', 'chase freedom unlimited', 'cfu'] },
      { id: 'CHASE_CFF', patterns: ['freedom flex', 'chase freedom flex', 'cff', 'chase flex'] },
      { id: 'CHASE_CSP', patterns: ['sapphire preferred', 'chase sapphire preferred', 'csp'] },
      { id: 'CHASE_CSR', patterns: ['sapphire reserve', 'chase sapphire reserve', 'csr'] },
      { id: 'WF_ACTIVE', patterns: ['wells fargo active', 'active cash', 'wf active'] },
      { id: 'WF_AUTOGRAPH', patterns: ['wells fargo autograph', 'autograph card', 'wf autograph'] },
      { id: 'CAP1_QS', patterns: ['capital one quicksilver', 'quicksilver card', 'cap1 qs'] },
      { id: 'CAP1_SAVOR', patterns: ['savorone', 'savor one', 'capital one savor', 'cap1 savor'] },
      { id: 'CAP1_VENTUREX', patterns: ['venture x', 'capital one venture x', 'venturex', 'cap1 venture x'] },
      { id: 'DISCOVER_STUDENT', patterns: ['discover it student', 'discover student', 'discover it', 'discover card'] },
      { id: 'DESERVE_EDU', patterns: ['deserve edu', 'deserve card', 'deserve'] },
      { id: 'PETAL2', patterns: ['petal 2', 'petal card', 'petal visa'] },
    ];
    for (const p of patterns) {
      if (p.patterns.some(pat => t.includes(pat))) found.push(p.id);
    }
    // Generic brand detection
    if (!found.some(id => id.startsWith('AMEX'))) {
      if (t.includes('amex') || t.includes('american express')) found.push('AMEX_GOLD');
    }
    if (!found.some(id => id.startsWith('CHASE'))) {
      if (t.includes('chase')) found.push('CHASE_CFU');
    }
    if (!found.some(id => id.startsWith('CAP1'))) {
      if (t.includes('capital one') || t.includes('cap one')) found.push('CAP1_QS');
    }
    return [...new Set(found)];
  },

  detectIntent(text) {
    const t = text.toLowerCase();
    if (/worth it|should i get|should i pay|is it worth|pay .* for|get .* card|next card/.test(t)) return 'WORTH_IT';
    if (/compare|vs\.?|versus|or the|difference between|better|which one/.test(t)) return 'COMPARE';
    if (/annual fee|yearly fee|fee worth|paying \$|cost \$|\$\d+/.test(t)) return 'FEE_ANALYSIS';
    if (/first card|starter|no ssn|no credit|just arrived|new here|beginner|start/.test(t)) return 'FIRST_CARD';
    if (/credit score|build credit|improve|fico|increase score|boost/.test(t)) return 'BUILD_CREDIT';
    if (/credit limit|cli|raise limit|increase limit|higher limit/.test(t)) return 'CLI';
    if (/points|rewards|miles|cashback|cash back|maximize|optimize|transfer/.test(t)) return 'REWARDS';
    if (/referral|refer a friend|refer me|bonus points|sign.?up bonus/.test(t)) return 'REFERRAL';
    if (/wallet|my cards|what cards do i|how many cards/.test(t)) return 'WALLET';
    if (/utilization|balance|how much to charge|spend on card/.test(t)) return 'UTILIZATION';
    if (/authorized user|piggyback|add me|add to card/.test(t)) return 'AUTH_USER';
    if (/itin|ssn|social security|tax id|w.?7/.test(t)) return 'ITIN_SSN';
    if (/phase|what phase|am i in|which phase|roadmap/.test(t)) return 'PHASE';
    if (/umd|university of maryland|campus|isss|financial aid/.test(t)) return 'CAMPUS';
    return 'GENERAL';
  },

  // --- RESPONSE GENERATORS ---

  respondWorthIt(cardId, userPhase, spending) {
    const card = CARDS[cardId];
    if (!card) return AI_KB.respondGeneral(userPhase);
    const phaseOk = card.phase.includes(userPhase);
    if (!phaseOk) {
      return `**${card.name}** is a ${card.phase[0] === 3 ? 'premium' : 'mid-tier'} card — not the right fit for Phase ${userPhase} yet.\n\n` +
        (userPhase === 1
          ? `Right now, focus on getting your first card (Deserve EDU or Petal 2) and starting your credit history. The ${card.name} will be unlocked in Phase ${card.phase[0]}.\n\n**Your Phase 1 action:** Get Deserve EDU or Discover it Student → build 6 months of history → come back to this question.`
          : `You're in Phase 2 — build to a 680+ score first. ${card.name} requires Phase ${card.phase[0]}. Focus on Freedom Unlimited or Capital One SavorOne for now.`);
    }

    const monthlySpend = spending || 500;
    let analysis = `**Is the ${card.name} worth it for you?**\n\n`;

    if (card.annualFee === 0) {
      analysis += `✅ **Zero annual fee — automatically worth it.** No math needed. Just pick it up.\n\n`;
      analysis += `**Best reason to get it:** ${card.rewards.dining !== '1%' ? `${card.rewards.dining} on dining` : card.rewards.grocery !== '1%' ? `${card.rewards.grocery} on groceries` : `${card.rewards.base} on everything`}.`;
      return analysis;
    }

    // Fee math
    analysis += `**Annual fee:** $${card.annualFee}\n`;
    analysis += `**Annual credits:** $${card.annualCredits}\n`;
    const net = card.annualFee - card.annualCredits;
    if (net <= 0) {
      analysis += `**Net cost (credits alone):** +$${Math.abs(net)} in your favor ✅\n\n`;
      analysis += `Before you earn a single point, this card pays you $${Math.abs(net)}/year.\n\n`;
    } else {
      analysis += `**Net cost (after credits):** $${net}/year\n\n`;
    }

    // Rewards math
    if (cardId === 'AMEX_GOLD') {
      const dining = monthlySpend * 0.4 * 0.04 * 0.015 * 12;
      const grocery = monthlySpend * 0.3 * 0.04 * 0.015 * 12;
      const totalRewards = Math.round(dining + grocery);
      analysis += `**Your spending math** (at $${monthlySpend}/month):\n`;
      analysis += `• ~$${Math.round(monthlySpend * 0.4)}/mo on dining × 4x = ~$${Math.round(dining)} value/yr\n`;
      analysis += `• ~$${Math.round(monthlySpend * 0.3)}/mo on groceries × 4x = ~$${Math.round(grocery)} value/yr\n\n`;
      analysis += `**Total estimated annual value:** ~$${Math.round(totalRewards + Math.abs(net))}\n`;
      analysis += `**Net benefit:** ~$${Math.round(totalRewards + Math.abs(net))} vs $${card.annualFee} fee\n\n`;
      analysis += net <= 0
        ? `✅ **Verdict: Absolutely worth it.** Credits alone cover the fee and then some.`
        : totalRewards > net
          ? `✅ **Verdict: Worth it** — rewards easily cover the remaining $${net} net cost.`
          : `⚠️ **Verdict: Borderline** — increase dining/grocery spend to justify the fee fully.`;
    } else if (cardId === 'AMEX_PLATINUM') {
      analysis += `**Reality check on $695 fee:**\n`;
      analysis += `• $1,584 in total credits — but you have to USE them\n`;
      analysis += `• Realistic capture rate is 60–70% = ~$950–$1,100 in actual value\n`;
      analysis += `• Key credits: $200 airline, $200 Uber, $240 digital entertainment\n\n`;
      analysis += `✅ **Worth it IF:** You travel frequently (lounge access pays off at 6+ trips), use the Uber Cash monthly, and subscribe to streaming services.`;
    } else if (cardId === 'CHASE_CSP') {
      analysis += `**The real cost is $45/year** after the $50 hotel credit.\n\n`;
      analysis += `At $${monthlySpend}/month with 30% on dining/travel:\n`;
      const annualPoints = Math.round(monthlySpend * 0.3 * 3 * 12);
      analysis += `• ~${annualPoints.toLocaleString()} UR points/year from 3x categories\n`;
      analysis += `• Worth ~$${Math.round(annualPoints * 0.02).toLocaleString()} transferred to Hyatt/United\n\n`;
      analysis += `✅ **Worth it** — the transfer partners (Hyatt especially) are elite for international students flying home.`;
    } else {
      const estValue = Math.round(monthlySpend * 12 * 0.025);
      analysis += `At $${monthlySpend}/month, estimated annual rewards: ~$${estValue}\n\n`;
      analysis += estValue > card.annualFee
        ? `✅ **Worth it** based on your spending level.`
        : `⚠️ **Borderline** — you'd need to spend more to fully justify the fee.`;
    }
    return analysis;
  },

  respondFirstCard(userPhase, ssn) {
    if (userPhase === 1) {
      return `**Your first card — Phase 1 playbook:**\n\n**Option A: No SSN, no ITIN**\n• **Deserve EDU Mastercard** — apply today, uses passport + visa + bank account. This is your card.\n• **Petal 2 Visa** — uses your bank cash flow to approve. Backup option.\n\n**Option B: Have ITIN**\n• **Discover it® Student Cash Back** — 5% rotating categories + Cashback Match at year-end. Best rewards starter card.\n\n**What to do the moment you get approved:**\n1. Set up autopay for the FULL balance immediately\n2. Keep spending under 10% of your limit\n3. Use it for small regular purchases (coffee, groceries)\n\n⏱️ Come back in 6 months for your next move.`;
    }
    if (userPhase === 2) {
      return `**Phase 2 — your next card(s):**\n\nYou have some history now. It's time to start earning real rewards.\n\n**Best options:**\n• **Chase Freedom Unlimited** — 1.5% base + 3% dining. Sets up the Chase ecosystem for Sapphire later.\n• **Chase Freedom Flex** — 5% rotating categories. Stack with CFU for maximum UR earning.\n• **Capital One SavorOne** — 3% dining + groceries + streaming. No annual fee. Simple.\n• **Wells Fargo Autograph** — 3x on travel, dining, gas, transit. Underrated no-fee option.\n\n**Pro tip:** Get Chase cards before other brands — Chase has a 5/24 rule that blocks you after 5 cards in 24 months. Prioritize Chase now.`;
    }
    return `**Phase 3 — premium card time:**\n\nYou've built history. Now optimize.\n\n• **Amex Gold** — best card in existence for dining + groceries. The $424 credits vs $325 fee math is hard to beat.\n• **Chase Sapphire Preferred** ($95) or **Reserve** ($550) — unlock Chase's transfer partners for travel redemptions.\n• **Capital One Venture X** — nearly free after credits, unlimited lounge access.\n\nAsk me "is Amex Gold worth it for me?" and I'll run the math on your spending.`;
  },

  respondCompare(cardIds, userPhase) {
    if (cardIds.length < 2) {
      return `Tell me which two cards you're comparing! For example: "Amex Gold vs Chase Sapphire Preferred" or "Freedom Unlimited vs Freedom Flex" — I'll break down the differences.`;
    }
    const [c1id, c2id] = cardIds;
    const c1 = CARDS[c1id];
    const c2 = CARDS[c2id];
    if (!c1 || !c2) return AI_KB.respondGeneral(userPhase);

    let resp = `**${c1.name} vs ${c2.name}**\n\n`;
    resp += `| | ${c1.name.split(' ').slice(-2).join(' ')} | ${c2.name.split(' ').slice(-2).join(' ')} |\n`;
    resp += `|---|---|---|\n`;
    resp += `| Annual Fee | $${c1.annualFee} | $${c2.annualFee} |\n`;
    resp += `| Net Cost | $${c1.netAnnualCost} | $${c2.netAnnualCost} |\n`;
    resp += `| Base Rewards | ${c1.rewards.base} | ${c2.rewards.base} |\n`;
    resp += `| Dining | ${c1.rewards.dining || '1%'} | ${c2.rewards.dining || '1%'} |\n\n`;

    if (c1.annualFee === 0 && c2.annualFee > 0) {
      resp += `**Bottom line:** ${c1.name} has no fee — lower commitment. ${c2.name}'s fee is offset by $${c2.annualCredits} in credits, making the real cost $${c2.netAnnualCost <= 0 ? `0 (actually pays you $${Math.abs(c2.netAnnualCost)})` : c2.netAnnualCost}.\n\n`;
    } else if (c1.annualFee > 0 && c2.annualFee > 0) {
      resp += `**Both have fees.** ${c1.name}'s effective cost is $${c1.netAnnualCost} after credits. ${c2.name}'s is $${c2.netAnnualCost}.\n\n`;
    }

    resp += c1.phase.includes(userPhase)
      ? `✅ ${c1.name} is available in your current phase.`
      : `⚠️ ${c1.name} is a Phase ${c1.phase[0]}+ card.`;
    resp += '\n';
    resp += c2.phase.includes(userPhase)
      ? `✅ ${c2.name} is available in your current phase.`
      : `⚠️ ${c2.name} is a Phase ${c2.phase[0]}+ card.`;

    return resp;
  },

  respondBuildCredit(userPhase) {
    return `**How to build your credit score fast — Phase ${userPhase} edition:**\n\n**The 5 factors:**\n• Payment history (35%) — autopay the FULL balance. Always.\n• Utilization (30%) — keep under 10%. This is your biggest lever.\n• Account age (15%) — don't close old cards.\n• Credit mix (10%) — card + student loan is ideal.\n• New inquiries (10%) — space applications 3+ months apart.\n\n**Timeline:**\n• Month 6: First score appears (~640–660)\n• Year 1: 680–710 with consistent payment + low utilization\n• Year 2: 720–750 with 2+ cards\n• Year 3+: 760–800 with a full credit profile\n\n**The fastest lever:** Pay your balance DOWN before your statement closes — not just before the due date. Banks report the statement balance, not what you pay.`;
  },

  respondCLI(userPhase) {
    return `**How to get a credit limit increase (CLI):**\n\n**When to ask:**\n• After 6 months of on-time payments\n• After any income increase\n• Then every 6 months after that\n\n**How to ask correctly:**\nCall the number on the back of your card:\n*"I'd like to request a credit limit increase. Can I do this with a soft pull only?"*\n\n**Soft pull options by issuer:**\n• Discover ✅ — soft pull available\n• Capital One ✅ — soft pull available\n• Amex ✅ — soft pull available\n• Chase ⚠️ — usually hard pull\n\n**Why this matters for you:** Higher limit = lower utilization = higher score. If you have a $500 limit and charge $100, that's 20% utilization. After CLI to $2,000, the same $100 is just 5%.`;
  },

  respondRewards(userPhase) {
    if (userPhase === 1) {
      return `**Phase 1 rewards — keep it simple:**\n\nYou don't have many options yet, but here's what to do:\n\n• **Deserve EDU:** 1% back — just use it and pay it off. Building history is more valuable than rewards right now.\n• **Discover it Student (with ITIN):** 5% rotating categories. Activate every quarter. The Cashback Match at Year 1 doubles everything.\n\nCome back in Phase 2 for the real rewards strategy.`;
    }
    if (userPhase === 2) {
      return `**Phase 2 rewards strategy:**\n\n**No-fee powerhouse combo:**\n• **Chase Freedom Flex** (5% rotating) + **Freedom Unlimited** (1.5% base) + **SavorOne** (3% dining/grocery)\n→ This triple combo earns 3–5% on almost every purchase with zero annual fees\n\n**Starting to think about transfers:**\n• Both Freedom cards earn Chase Ultimate Rewards — stack them now\n• When you upgrade to Sapphire Preferred in Phase 3, you unlock 13 transfer partners\n• 1 Chase UR point = up to 5¢ transferred to Hyatt for hotels`;
    }
    return `**Phase 3 rewards optimization:**\n\n**The elite stack:**\n• Amex Gold (4x dining + 4x grocery) for everyday spend\n• Chase Sapphire Preferred/Reserve for travel + transfer partner access\n• Freedom Flex for 5% rotating categories → transfer to Sapphire for max value\n\n**Best transfer partners:**\n• Chase UR → Hyatt (best hotel value), United, BA (for Europe/Asia)\n• Amex MR → Air France Flying Blue (cheap business class home)\n• Cap1 Miles → Air Canada Aeroplan, Turkish Airlines\n\n**The $17M UMD insight:** Most international students leave 3–5% on every purchase on the table. Optimizing rewards on $1,500/month = ~$500–900/year in free flights.`;
  },

  respondGeneral(userPhase) {
    return `Here's what I can help you with based on your **Phase ${userPhase}** profile:\n\n` +
      (userPhase === 1
        ? `• **"What's my first card?"** — No SSN? I have you covered.\n• **"How do I build credit fast?"** — The exact playbook.\n• **"What is ITIN and do I need one?"** — Yes, and here's why.\n• **"Is Deserve EDU good?"** — Yes, get it today.`
        : userPhase === 2
        ? `• **"What's my next card?"** — I'll pick the right one for your spend.\n• **"Is Chase Freedom Unlimited worth it?"** — Yes. Here's why.\n• **"Freedom Flex vs Freedom Unlimited"** — Both. Different roles.\n• **"How do I request a CLI?"** — Full script included.`
        : `• **"Is Amex Gold worth it for me?"** — I'll run the math on your spending.\n• **"Amex Gold vs Chase Sapphire Preferred"** — Different strengths.\n• **"How to maximize Chase UR points?"** — Transfer partner strategy.\n• **"Is Venture X or Platinum better?"** — Depends on travel habits.`);
  }
};
