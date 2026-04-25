// ===================== APP STATE =====================
const STATE = {
  user: { name: '', visa: 'f1', ssn: 'none', time: 'new', phase: 1 },
  wallet: [],
  referrals: [],
  currentStep: 1,
  // Conversational interview state
  interview: {
    active: false,
    cardId: null,        // card being evaluated
    stage: 0,            // which question we're on
    answers: {},         // collected answers: { dining, grocery, travel, monthlyTotal }
  },
};

// ===================== PHASE DETECTION =====================
function detectPhase(ssn, time) {
  if (time === 'established' && ssn === 'ssn') return 3;
  if (time === 'established') return 2;
  if (ssn === 'none' && time === 'new') return 1;
  if (ssn === 'itin' || ssn === 'ssn') return 2;
  if (time === 'mid') return 2;
  return 1;
}

// ===================== ONBOARDING =====================
function selectChoice(el) {
  const group = el.dataset.group;
  document.querySelectorAll(`[data-group="${group}"]`).forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
}

function getSelected(group) {
  const el = document.querySelector(`[data-group="${group}"].selected`);
  return el ? el.dataset.val : null;
}

function obNext(step) {
  if (step === 1) {
    const name = document.getElementById('ob-name').value.trim();
    if (!name) { document.getElementById('ob-name').focus(); return; }
    STATE.user.name = name;
  }
  if (step === 2) STATE.user.visa = getSelected('visa') || 'f1';
  if (step === 3) STATE.user.ssn = getSelected('ssn') || 'none';

  document.getElementById(`ob-${step}`).classList.remove('active');
  document.getElementById(`ob-${step + 1}`).classList.add('active');
  const dotCur = document.getElementById(`ob-dot-${step}`);
  const dotNext = document.getElementById(`ob-dot-${step + 1}`);
  dotCur.classList.remove('active'); dotCur.classList.add('done');
  dotNext.classList.add('active');
  STATE.currentStep = step + 1;
  // Update progress bar
  const fill = document.getElementById('ob-progress-fill');
  if (fill) fill.style.width = `${(STATE.currentStep / 4) * 100}%`;
}

function obBack(step) {
  const prev = step - 1;
  document.getElementById(`ob-${step}`).classList.remove('active');
  document.getElementById(`ob-${prev}`).classList.add('active');
  const dotCur = document.getElementById(`ob-dot-${step}`);
  const dotPrev = document.getElementById(`ob-dot-${prev}`);
  dotCur.classList.remove('active');
  dotPrev.classList.remove('done'); dotPrev.classList.add('active');
  STATE.currentStep = prev;
  const fill = document.getElementById('ob-progress-fill');
  if (fill) fill.style.width = `${(STATE.currentStep / 4) * 100}%`;
}

function obSkip() {
  STATE.user.name = 'Terp';
  STATE.user.visa = 'f1';
  STATE.user.ssn = 'none';
  STATE.user.time = 'new';
  STATE.user.phase = 1;
  document.getElementById('onboarding').style.display = 'none';
  document.getElementById('main-app').style.display = 'block';
  initApp();
}

function obFinish() {
  STATE.user.time = getSelected('time') || 'new';
  STATE.user.phase = detectPhase(STATE.user.ssn, STATE.user.time);
  document.getElementById('onboarding').style.display = 'none';
  document.getElementById('main-app').style.display = 'block';
  initApp();
}

// ===================== INIT APP =====================
function initApp() {
  const { user } = STATE;
  const p = user.phase;

  // Nav
  document.getElementById('user-chip').textContent = user.name ? user.name[0].toUpperCase() : 'Y';
  const pill = document.getElementById('nav-phase-pill');
  pill.textContent = `Phase ${p} — ${p === 1 ? 'Survive' : p === 2 ? 'Build' : 'Optimize'}`;
  pill.className = `phase-pill ${p === 2 ? 'p2' : p === 3 ? 'p3' : ''}`;

  // Phase banner nodes
  updatePhaseBanner(p);
  updatePhaseDesc(p);

  // Chat init
  initChat();

  // Roadmap
  renderRoadmap();

  // Card Discovery
  renderCardGrid('all');

  // Wallet (empty initially)
  renderWallet();

  // Campus
  renderCampus();
}

function updatePhaseBanner(phase) {
  [1, 2, 3].forEach(n => {
    const node = document.getElementById(`phase-node-${n}`);
    if (!node) return;
    node.setAttribute('data-phase', n);
    node.classList.remove('active', 'done');
    if (n < phase) node.classList.add('done');
    else if (n === phase) node.classList.add('active');
  });
  [1, 2].forEach(n => {
    const line = document.getElementById(`phase-line-${n}`);
    if (line) line.classList.toggle('active', n < phase);
  });
}

function updatePhaseDesc(phase) {
  const titles = { 1: 'Phase 1: Survive (0–3 months)', 2: 'Phase 2: Build (3–18 months)', 3: 'Phase 3: Optimize (Year 2+)' };
  const bodies = {
    1: 'No SSN? No credit history? No problem. Get your first card today and start building. The Deserve EDU or Petal 2 requires only your visa and bank account.',
    2: 'You have history and possibly SSN/ITIN. Time to stack no-fee cash back cards and build toward 700+. Chase ecosystem starts here.',
    3: 'Score 700+, 18+ months of history. Unlock premium cards — Amex Gold, Chase Sapphire, Venture X. Optimize every dollar you spend.'
  };
  document.getElementById('phase-title-text').textContent = titles[phase];
  document.getElementById('phase-body-text').textContent = bodies[phase];
}

// ===================== TAB SWITCHING =====================
function switchTab(name, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name).classList.add('active');
  if (btn) btn.classList.add('active');
  else document.querySelector(`[data-tab="${name}"]`)?.classList.add('active');
}

// ===================== CHAT =====================
function initChat() {
  const phase = STATE.user.phase;
  const name = STATE.user.name;
  const chipEl = document.getElementById('chat-phase-chip');
  chipEl.textContent = `Phase ${phase}`;
  chipEl.className = `phase-chip ${phase === 2 ? 'p2' : phase === 3 ? 'p3' : ''}`;

  addMsg(`Hey ${name}! ✈️ I'm your ArriveAI Advisor — here to take you from freshmen to financially fluent.\n\nYou're in **Phase ${phase} — ${phase === 1 ? 'Survive' : phase === 2 ? 'Build' : 'Optimize'}**. I give personalized advice, not generic tips — I'll ask you a couple of questions before recommending anything.\n\nTry asking:\n• "Is Amex Gold worth it for me?"\n• "What's my next card?"\n• "Freedom Unlimited vs Freedom Flex"\n• "How do I build credit fast?"`, 'bot');

  const suggestions = {
    1: ["What's my first card?", "Do I need an SSN?", "How do I get an ITIN?", "How does credit score work?"],
    2: ["What's my next card?", "Freedom Unlimited vs Freedom Flex", "When do I request a CLI?", "Is SavorOne worth it?"],
    3: ["Is Amex Gold worth it for me?", "Amex Gold vs Chase Sapphire Preferred", "Venture X or Amex Platinum?", "How do I maximize Chase UR?"]
  };

  const suggDiv = document.getElementById('chat-suggestions');
  suggestions[phase].forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'sugg-btn';
    btn.textContent = s;
    btn.onclick = () => sendSugg(s);
    suggDiv.appendChild(btn);
  });
}

function sendMsg() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  processChat(text);
}

function sendSugg(text) {
  processChat(text);
}

function processChat(text) {
  addMsg(text, 'user');
  showTyping();
  setTimeout(() => {
    removeTyping();
    const response = generateResponse(text);
    addMsg(response, 'bot');
  }, 700 + Math.random() * 500);
}

// Extract a dollar amount from a sentence like "$300", "about 200", "maybe 150-200", "not much, like 50"
function extractAmount(text) {
  const t = text.toLowerCase();
  // "$300" or "300 dollars"
  let m = text.match(/\$\s*(\d+)/);
  if (m) return parseInt(m[1]);
  // "around 200", "maybe 150", "about 300", "like 50"
  m = t.match(/(?:around|about|maybe|like|roughly|approx\.?|~)\s*(\d+)/);
  if (m) return parseInt(m[1]);
  // ranges "150-250" → average
  m = t.match(/(\d+)\s*[-–to]+\s*(\d+)/);
  if (m) return Math.round((parseInt(m[1]) + parseInt(m[2])) / 2);
  // bare number
  m = t.match(/\b(\d{2,4})\b/);
  if (m) return parseInt(m[1]);
  // "not much", "barely any", "nothing", "zero"
  if (/not much|barely|nothing|zero|none|n\/a|na\b|nope/.test(t)) return 0;
  return null;
}

// Interview question sets per card type
const INTERVIEW_FLOWS = {
  DINING_HEAVY:  ['AMEX_GOLD'],
  TRAVEL_HEAVY:  ['CHASE_CSP', 'CHASE_CSR', 'CAP1_VENTUREX', 'AMEX_PLATINUM'],
  GROCERY_HEAVY: ['AMEX_BCP'],
  GENERAL_PREMIUM: ['AMEX_GOLD', 'CHASE_CSP', 'CHASE_CSR', 'CAP1_VENTUREX', 'AMEX_PLATINUM'],
};

function getInterviewQuestions(cardId) {
  if (['AMEX_GOLD'].includes(cardId)) return [
    { key: 'dining',   q: `How much do you spend on **dining out** per month? (restaurants, DoorDash, Uber Eats, campus dining)\n\nJust give me a rough number — "around $200" works fine.` },
    { key: 'grocery',  q: `And how much on **groceries** at US supermarkets monthly? (Whole Foods, Safeway, Giant, Trader Joe's, etc.)` },
  ];
  if (['CHASE_CSP', 'CHASE_CSR'].includes(cardId)) return [
    { key: 'dining',   q: `How much do you spend on **dining out** per month? (restaurants, food delivery)` },
    { key: 'travel',   q: `How often do you travel — flights or hotels per year? Give me an estimate of your **annual travel spend**.` },
  ];
  if (cardId === 'CAP1_VENTUREX') return [
    { key: 'travel',   q: `How much do you spend on **travel annually**? (flights home, hotels, road trips — ballpark is fine)` },
    { key: 'monthly',  q: `And roughly what's your **total monthly spending** across all categories?` },
  ];
  if (cardId === 'AMEX_PLATINUM') return [
    { key: 'travel',   q: `How many **round trips** do you take per year? (include flights home)` },
    { key: 'monthly',  q: `Do you use **streaming services** (Hulu, Disney+, Peacock, etc.)? Roughly how much per month?` },
  ];
  // fallback for any other card
  return [
    { key: 'monthly',  q: `What's your **total monthly spending** roughly? (all purchases combined)` },
    { key: 'dining',   q: `How much of that is **dining + food delivery** specifically?` },
  ];
}

function runInterviewMath(cardId, answers, phase) {
  const card = CARDS[cardId];
  if (!card) return AI_KB.respondGeneral(phase);
  const { dining = 0, grocery = 0, travel = 0, monthly = 500 } = answers;
  const annualDining  = dining  * 12;
  const annualGrocery = grocery * 12;
  const annualTravel  = travel  > 500 ? travel : travel * 12; // if they gave annual directly

  let analysis = `**Is the ${card.name} worth it for you?**\n\nHere's the math based on your spending:\n\n`;

  if (cardId === 'AMEX_GOLD') {
    const diningPts  = annualDining  * 4;
    const groceryPts = annualGrocery * 4;
    const diningVal  = Math.round(diningPts  * 0.016); // 1.6¢/pt conservative MR value
    const groceryVal = Math.round(groceryPts * 0.016);
    const creditsVal = card.annualCredits; // $424
    const totalVal   = diningVal + groceryVal + creditsVal;
    const net        = totalVal - card.annualFee;

    analysis += `**Your annual rewards:**\n`;
    analysis += `• $${dining}/mo dining × 4x × 12 = **${diningPts.toLocaleString()} MR pts** ≈ $${diningVal}/yr\n`;
    analysis += `• $${grocery}/mo grocery × 4x × 12 = **${groceryPts.toLocaleString()} MR pts** ≈ $${groceryVal}/yr\n`;
    analysis += `• Annual credits (Uber Cash + Dining + Dunkin' + Resy) = **+$${creditsVal}**\n\n`;
    analysis += `**Total annual value:** ~$${totalVal}\n`;
    analysis += `**Annual fee:** $${card.annualFee}\n`;
    analysis += `**Net benefit:** **$${net > 0 ? '+' : ''}${net}/year**\n\n`;

    if (net >= 150) {
      analysis += `✅ **Verdict: Absolutely worth it.** You're getting $${net} more value than you're paying.`;
    } else if (net >= 0) {
      analysis += `✅ **Verdict: Worth it** — you break even or come out ahead. The credits alone justify the fee if you use them.`;
    } else if (dining < 150 && grocery < 100) {
      analysis += `⚠️ **Verdict: Not yet.** At your current spend level, the fee doesn't pay off. Aim for $150+/mo dining or $100+/mo groceries first.\n\nBetter fit right now: **Capital One SavorOne** (3% dining + grocery, no fee).`;
    } else {
      analysis += `⚠️ **Verdict: Borderline** — maximize the $424 in credits and it becomes positive. Set up Uber Cash as default payment and enroll in the dining credit.`;
    }

    if (dining > 200 || grocery > 150) {
      analysis += `\n\n💡 **Pro tip:** At your spend level, you'll hit the $25K grocery cap in ${Math.ceil(25000 / Math.max(annualGrocery, 1))} year${Math.ceil(25000 / Math.max(annualGrocery, 1)) === 1 ? '' : 's'}. After that, switch grocery spend to Blue Cash Preferred (6%).`;
    }
  }

  else if (['CHASE_CSP', 'CHASE_CSR'].includes(cardId)) {
    const isReserve = cardId === 'CHASE_CSR';
    const annualFee = card.annualFee;
    const travelCredit = isReserve ? 300 : 50;
    const diningPts = annualDining * (isReserve ? 3 : 3);
    const travelPts = annualTravel * (isReserve ? 3 : 3);
    const diningVal = Math.round(diningPts * 0.02);
    const travelVal = Math.round(travelPts * (isReserve ? 0.025 : 0.0175)); // Reserve = 1.5¢, CSP = 1.25¢ portal
    const net = diningVal + travelVal + travelCredit - annualFee;

    analysis += `**Your annual rewards (${isReserve ? 'Reserve' : 'Preferred'}):**\n`;
    analysis += `• $${dining}/mo dining × 3x × 12 ≈ $${diningVal} value/yr\n`;
    analysis += `• ~$${Math.round(annualTravel / 12)}/mo travel × 3x ≈ $${travelVal} value/yr\n`;
    analysis += `• Annual travel credit: $${travelCredit}\n\n`;
    analysis += `**Net benefit:** **$${net > 0 ? '+' : ''}${net}/year**\n\n`;
    analysis += net >= 0
      ? `✅ **Worth it** — especially for the transfer partners (Hyatt, United, BA). Even 1 hotel redemption via Hyatt can be worth $300+.`
      : `⚠️ **Not yet** — you'd need to travel more to justify the fee. Try Chase Freedom Unlimited first and upgrade later.`;
  }

  else if (cardId === 'CAP1_VENTUREX') {
    const annualTrav = travel > 500 ? travel : travel * 12;
    const travelPts  = annualTrav * 5; // 5x on Cap1 Travel portal
    const baseVal    = (monthly * 12 * 0.02); // 2x everywhere
    const credits    = card.annualCredits; // $400
    const totalVal   = Math.round(baseVal + credits);
    const net        = totalVal - card.annualFee;

    analysis += `• $${monthly}/mo total spend × 2x = ${(monthly * 12 * 2).toLocaleString()} miles ≈ $${Math.round(baseVal)} value\n`;
    analysis += `• Annual credits (portal credit + anniversary miles): $${credits}\n\n`;
    analysis += `**Net benefit:** **$${net > 0 ? '+' : ''}${net}/year**\n\n`;
    analysis += `✅ **Almost certainly worth it.** The $300 travel credit + 10K anniversary miles alone cover $400 — the card pays for itself before you swipe it once. Unlimited lounge access is the real bonus.`;
  }

  else if (cardId === 'AMEX_PLATINUM') {
    const trips = travel || 3; // number of trips
    const streamingVal = Math.min((monthly || 20) * 12, 240); // $240 cap
    const uberVal = 200;
    const loungeVal = trips >= 4 ? 200 : trips * 50;
    const totalVal = Math.round(streamingVal + uberVal + loungeVal + 200 + 189 + 100);
    const net = totalVal - card.annualFee;

    analysis += `With ${trips} trips/year + streaming:\n`;
    analysis += `• Lounge access value: ~$${loungeVal}\n`;
    analysis += `• $200 Uber Cash + $${Math.round(streamingVal)} streaming + $200 airline: $${200 + Math.round(streamingVal) + 200}\n`;
    analysis += `• CLEAR + Saks: $${189 + 100}\n\n`;
    analysis += `**Estimated net:** **$${net > 0 ? '+' : ''}${net}/year**\n\n`;
    analysis += trips >= 5
      ? `✅ **Worth it** for frequent flyers. Lounge access alone pays off at 4+ trips/year.`
      : `⚠️ **Only worth it if you fly 4+ times/year AND use most credits.** At ${trips} trips, you may want to wait.`;
  }

  else {
    return AI_KB.respondWorthIt(cardId, phase, monthly || dining + grocery || 500);
  }

  return analysis;
}

function generateResponse(text) {
  const phase = STATE.user.phase;

  // ── INTERVIEW IN PROGRESS ──────────────────────────────
  if (STATE.interview.active) {
    const iv = STATE.interview;
    const questions = getInterviewQuestions(iv.cardId);
    const currentQ = questions[iv.stage];

    if (currentQ) {
      const amount = extractAmount(text);
      if (amount === null && !/skip|pass|no idea|not sure|idk|dunno/.test(text.toLowerCase())) {
        return `I didn't catch a number there. Can you give me a rough estimate? Something like "$150" or "around 200" works perfectly.\n\n*(Or type "skip" to skip this question)*`;
      }
      // Store answer
      iv.answers[currentQ.key] = amount || 0;
      iv.stage++;

      // More questions?
      if (iv.stage < questions.length) {
        return questions[iv.stage].q;
      }

      // All answers collected — run the math
      iv.active = false;
      const result = runInterviewMath(iv.cardId, iv.answers, phase);
      // Reset interview state
      STATE.interview = { active: false, cardId: null, stage: 0, answers: {} };
      return result;
    }
  }

  // ── NORMAL FLOW ────────────────────────────────────────
  const cards = AI_KB.detectCards(text);
  const intent = AI_KB.detectIntent(text);
  const spendMatch = text.match(/\$(\d+)/);
  const spending = spendMatch ? parseInt(spendMatch[1]) : 500;

  switch (intent) {
    case 'WORTH_IT': {
      if (cards.length === 0) return AI_KB.respondGeneral(phase);
      const cardId = cards[0];
      const card = CARDS[cardId];
      if (!card) return AI_KB.respondGeneral(phase);

      // Phase gate
      if (!card.phase.includes(phase)) {
        return AI_KB.respondWorthIt(cardId, phase, spending);
      }
      // No annual fee → no interview needed
      if (card.annualFee === 0) {
        return AI_KB.respondWorthIt(cardId, phase, spending);
      }
      // Premium card → start interview
      const questions = getInterviewQuestions(cardId);
      STATE.interview = { active: true, cardId, stage: 0, answers: {} };
      return `Great question! To give you the **real math** — not just a generic answer — I need to know a bit about your spending.\n\n${questions[0].q}`;
    }

    case 'COMPARE':
      return AI_KB.respondCompare(cards, phase);

    case 'FIRST_CARD':
      return AI_KB.respondFirstCard(phase, STATE.user.ssn);

    case 'BUILD_CREDIT':
      return AI_KB.respondBuildCredit(phase);

    case 'CLI':
      return AI_KB.respondCLI(phase);

    case 'REWARDS':
      return AI_KB.respondRewards(phase);

    case 'FEE_ANALYSIS': {
      if (cards.length === 0) return `To analyze an annual fee, tell me the card! For example: "Is the $325 Amex Gold annual fee worth it?"`;
      const feeCardId = cards[0];
      const feeCard = CARDS[feeCardId];
      if (feeCard && feeCard.annualFee > 0 && feeCard.phase.includes(phase)) {
        const feeQs = getInterviewQuestions(feeCardId);
        STATE.interview = { active: true, cardId: feeCardId, stage: 0, answers: {} };
        return `To run the real math on the ${feeCard.name}'s $${feeCard.annualFee} fee, I need to know your spending.\n\n${feeQs[0].q}`;
      }
      return AI_KB.respondWorthIt(feeCardId, phase, spending);
    }

    case 'ITIN_SSN': {
      const hasSSN = STATE.user.ssn;
      if (hasSSN === 'none') {
        return `**ITIN vs SSN — what you need to know:**\n\nYou currently have neither, which means you're on Path 1:\n\n**Right now (no SSN, no ITIN):**\n• Deserve EDU — uses visa + passport + bank account ✅\n• Petal 2 — uses your bank cash flow ✅\n\n**Get an ITIN (opens more options):**\n• File IRS Form W-7 at UMD's ISSS office (isss.umd.edu)\n• Takes 6–8 weeks\n• Unlocks: Discover it Student, some Capital One cards\n\n**Get an SSN (best option — requires work auth):**\n• On-campus job + work authorization = SSN eligible\n• UMD Handshake has on-campus job listings: careers.umd.edu/handshake`;
      }
      return `You have ${hasSSN === 'itin' ? 'an ITIN' : 'an SSN'} — that puts you ahead. ${hasSSN === 'itin' ? 'You can apply for Discover it Student, some Capital One cards, and select Amex products.' : 'You have full access to all major credit cards. Focus on building your history with good cards now.'}`;
    }

    case 'UTILIZATION':
      return `**Credit utilization — the fastest score lever:**\n\n**Formula:** (balance ÷ limit) × 100\n\n**Target zones:**\n• 1–6%: Optimal — pushes score up fastest\n• 7–15%: Good\n• 16–30%: Okay\n• 31–50%: Hurts your score\n• 50%+: Serious damage\n\n**The key trick most miss:**\nBanks report your STATEMENT balance, not what you pay. Pay down your card BEFORE your statement closes.\n\n**Example:** $500 limit → charge $40 → pay it before statement date → reports 8% → score improves.`;

    case 'AUTH_USER':
      return `**Authorized user strategy — the underrated hack:**\n\nIf someone (friend, family) has a card that's:\n• 2+ years old\n• Clean payment history (zero late payments)\n• Low utilization\n\n→ Ask them to add you as an authorized user.\n\n**What happens:** Their entire history on that card gets added to YOUR credit report INSTANTLY.\n\nExample: They have a 5-year-old Amex with perfect history → you get 5 years of history overnight → score jumps significantly.\n\nYou don't even need to use the card. Just being listed is enough.\n\n⚠️ If they miss a payment, it hurts your score too — only do this with someone you fully trust.`;

    case 'REFERRAL':
      return `**The ArriveAI referral system:**\n\nYou and your friends can maximize sign-up bonuses together:\n\n**How it works:**\n1. Add a card to your wallet in the 👛 My Wallet tab\n2. Share your referral link with friends\n3. When they apply and get approved, both of you earn bonus points\n\n**Best referral bonuses right now:**\n• Amex Gold: You + friend each get **15,000 Amex MR points** (~$180+ in travel value)\n• Chase Sapphire Preferred: Friend gets **60,000 UR points** + you get **15,000 UR points**\n• Venture X: Friend gets **75,000 Cap1 miles** + you get **25,000 miles**\n\nGo to 👛 My Wallet → click "Share Referral Link" on any card you own.`;

    case 'WALLET':
      return `**Your wallet** currently has ${STATE.wallet.length} card${STATE.wallet.length !== 1 ? 's' : ''}.\n\n${STATE.wallet.length === 0
        ? 'Head to 💳 Card Discovery → find a card → click "Add to Wallet" to track your cards and unlock referral links.'
        : `Your cards: ${STATE.wallet.map(id => CARDS[id]?.name).join(', ')}.\n\nGo to 👛 My Wallet to share referral links and see your annual value.`}`;

    case 'PHASE':
      return `**You're in Phase ${phase} — ${phase === 1 ? 'Survive' : phase === 2 ? 'Build' : 'Optimize'}.**\n\n${
        phase === 1
          ? 'This is the foundation phase. Your only job is: get your first card (Deserve EDU or Petal 2), pay it in full every month, keep utilization under 10%. Do that for 6 months and you\'ll have a credit score.'
          : phase === 2
          ? 'You\'re building. Key moves: stack 2–3 no-fee cash back cards (Chase Freedom Unlimited, SavorOne, Wells Fargo Autograph), request CLIs every 6 months, and get your score to 700+.'
          : 'Optimization mode. Pick 1–2 premium cards based on your spending, maximize transfer partner value, and build toward $200K+ in credit limits over time.'
      }\n\n📍 See the full roadmap in the 🗺️ Roadmap tab.`;

    case 'CAMPUS':
      return `**UMD Resources — key links:**\n\n• **ISSS (ITIN + work auth):** isss.umd.edu\n• **Financial Aid:** financialaid.umd.edu/resources-policies/international-students\n• **On-campus jobs:** careers.umd.edu/handshake\n• **Emergency funding:** eng.umd.edu/scholarships/emergency-funding-basic-needs\n• **Financial workshops:** stamp.umd.edu (M&T Bank @ Stamp)\n• **Thrive Center:** studentaffairs.umd.edu/support-resources/thrive-center\n\nHead to the 🏫 UMD Resources tab for clickable links to all of these.`;

    default:
      if (cards.length > 0) {
        const card = CARDS[cards[0]];
        if (card) {
          const phaseOk = card.phase.includes(phase);
          return `**${card.name}** — quick summary:\n\n• **Annual fee:** $${card.annualFee}\n• **Net cost after credits:** $${card.netAnnualCost <= 0 ? `0 (pays you $${Math.abs(card.netAnnualCost)}/yr)` : card.netAnnualCost}\n• **Best reward:** ${card.rewards.dining && card.rewards.dining !== '1%' ? card.rewards.dining + ' on dining' : card.rewards.grocery && card.rewards.grocery !== '1%' ? card.rewards.grocery + ' on groceries' : card.rewards.base + ' everywhere'}\n• **Your phase:** ${phaseOk ? '✅ Available now' : `⚠️ Phase ${card.phase[0]} required`}\n\nAsk me "Is ${card.name} worth it for me?" for the full fee math analysis.`;
        }
      }
      return AI_KB.respondGeneral(phase);
  }
}

function addMsg(text, role) {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = `msg ${role}`;
  const content = role === 'bot' ? formatMD(text) : escapeHtml(text);
  div.innerHTML = `<div class="msg-bubble">${content}</div><div class="msg-time">${getTime()}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'msg bot'; div.id = 'typing-indicator';
  div.innerHTML = `<div class="msg-bubble"><div class="typing"><span></span><span></span><span></span></div></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function removeTyping() {
  document.getElementById('typing-indicator')?.remove();
}

function formatMD(text) {
  return text
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n•/g, '<br>•')
    .replace(/\n→/g, '<br>→')
    .replace(/\n\*/g, '<br>•')
    .replace(/\n/g, '<br>');
}

function escapeHtml(text) {
  return text.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function getTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// ===================== ROADMAP =====================
function renderRoadmap() {
  const phase = STATE.user.phase;
  const container = document.getElementById('roadmap-content');

  const phases = [
    {
      num: 1, title: 'Phase 1: Survive', sub: '0–3 months — No Credit, No SSN',
      badgeClass: 'p1-badge', scoreRange: '0 → 640', scoreWidth: 18,
      steps: [
        { icon: '🛬', title: 'Apply for Deserve EDU or Petal 2', detail: 'No SSN needed. Uses your visa, passport, and bank account. Apply the week you arrive on campus.' },
        { icon: '🔄', title: 'Set up autopay for the full balance', detail: 'Do this before your first purchase. Never pay interest. Never miss a payment.' },
        { icon: '📉', title: 'Keep utilization under 10%', detail: 'If your limit is $500, never carry more than $50 at statement close. Pay BEFORE the statement date.' },
        { icon: '📋', title: 'Start your ITIN application at ISSS', detail: 'Visit isss.umd.edu. ITIN takes 6–8 weeks and unlocks Discover it Student + more cards.' },
      ],
      cards: ['DESERVE_EDU', 'PETAL2', 'DISCOVER_STUDENT'],
    },
    {
      num: 2, title: 'Phase 2: Build', sub: '3–18 months — Score 640→720',
      badgeClass: 'p2-badge', scoreRange: '640 → 720', scoreWidth: 55,
      steps: [
        { icon: '📈', title: 'Add 1–2 cash back cards (no annual fee)', detail: 'Chase Freedom Unlimited, Capital One SavorOne, or Wells Fargo Autograph. Stack them for different categories.' },
        { icon: '💬', title: 'Request a CLI every 6 months', detail: 'Call and ask: "I\'d like a CLI with no hard pull." Most banks comply after 6 months of good history.' },
        { icon: '🏆', title: 'Target 700+ score', detail: 'With 2+ cards, low utilization, and 12 months of history, 700 is achievable. Check Credit Karma weekly.' },
        { icon: '🔗', title: 'Chase 5/24 — apply Chase cards first', detail: 'Chase blocks applications if you have 5+ cards in 24 months. Get Freedom Flex/Unlimited before other brands.' },
      ],
      cards: ['CHASE_CFU', 'CHASE_CFF', 'CAP1_SAVOR', 'WF_AUTOGRAPH', 'WF_ACTIVE'],
    },
    {
      num: 3, title: 'Phase 3: Optimize', sub: 'Year 2+ — Score 720→800+',
      badgeClass: 'p3-badge', scoreRange: '720 → 800+', scoreWidth: 90,
      steps: [
        { icon: '🥇', title: 'Apply for Amex Gold (if you dine out)', detail: '$424 in credits vs $325 fee = net +$99 before you earn a point. 4x dining + 4x groceries is unbeatable.' },
        { icon: '✈️', title: 'Add Chase Sapphire Preferred or Reserve', detail: 'Unlocks 13 transfer partners. Combine with Freedom cards for the ultimate Chase UR earning machine.' },
        { icon: '🚀', title: 'Consider Capital One Venture X', detail: 'Net cost ~$0 after $300 travel credit + 10K anniversary miles. Lounge access. The most accessible premium card.' },
        { icon: '📊', title: 'Optimize, don\'t just collect', detail: 'Every card should serve a purpose: dining, grocery, travel, or flat-rate base. Audit annually.' },
      ],
      cards: ['AMEX_GOLD', 'CHASE_CSP', 'CAP1_VENTUREX', 'AMEX_PLATINUM', 'CHASE_CSR'],
    }
  ];

  container.innerHTML = phases.map(ph => {
    const status = ph.num < phase ? 'done' : ph.num === phase ? 'current' : 'locked';
    const statusLabel = status === 'current' ? '📍 You Are Here' : status === 'done' ? '✓ Completed' : '🔒 Locked';
    const statusClass = status === 'current' ? 'status-current' : status === 'done' ? 'status-done' : 'status-locked';

    const stepsHtml = ph.steps.map(s => `
      <div class="rm-step">
        <span class="rm-step-icon">${s.icon}</span>
        <div><strong>${s.title}</strong><span>${s.detail}</span></div>
      </div>`).join('');

    const miniCards = ph.cards.map(cid => {
      const c = CARDS[cid];
      return c ? `<span class="mini-card" onclick="openCardModal('${cid}')">${c.icon} ${c.name.split(' ').slice(-2).join(' ')}</span>` : '';
    }).join('');

    // Current phase: show a "complete & advance" button at the bottom
    const advanceBtn = status === 'current' && ph.num < 3
      ? `<button class="phase-complete-btn" onclick="setPhase(${ph.num + 1})">
           ✓ I've completed Phase ${ph.num} — Unlock Phase ${ph.num + 1} →
         </button>`
      : status === 'locked'
      ? `<button class="phase-advance-btn" onclick="event.stopPropagation(); setPhase(${ph.num})">
           📍 I'm already in Phase ${ph.num}
         </button>`
      : '';

    return `
      <div class="phase-block ${status === 'current' ? 'current' : ''} ${status === 'locked' ? '' : ''}" id="phase-block-${ph.num}">
        <div class="phase-block-header" onclick="togglePhaseBlock(this)">
          <div class="phase-num-badge ${ph.badgeClass}">${ph.num}</div>
          <div>
            <div class="phase-block-title">${ph.title}</div>
            <div class="phase-block-meta">${ph.sub} · Target: ${ph.scoreRange}</div>
          </div>
          <span class="phase-block-status ${statusClass}">${statusLabel}</span>
        </div>
        <div class="phase-block-body" ${status === 'locked' ? 'style="display:none"' : ''}>
          <div class="phase-score-section">
            <div class="phase-score-label"><span>Credit Score Target</span><span>${ph.scoreRange}</span></div>
            <div class="score-bar"><div class="score-fill" style="width:0%" data-width="${ph.scoreWidth}%"></div></div>
          </div>
          <div class="phase-steps">${stepsHtml}</div>
          <div class="phase-cards-preview">
            <h4>Cards in this phase</h4>
            <div class="mini-cards">${miniCards}</div>
          </div>
          ${advanceBtn}
        </div>
      </div>`;
  }).join('');

  // Animate score bars after render
  setTimeout(() => {
    document.querySelectorAll('.score-fill[data-width]').forEach(el => {
      el.style.width = el.dataset.width;
    });
  }, 100);
}

function togglePhaseBlock(header) {
  const body = header.nextElementSibling;
  if (!body) return;
  body.style.display = body.style.display === 'none' ? 'block' : 'none';
}

function setPhase(newPhase) {
  STATE.user.phase = newPhase;
  // Update phase banner + pill
  updatePhaseBanner(newPhase);
  updatePhaseDesc(newPhase);
  const pill = document.getElementById('nav-phase-pill');
  pill.textContent = `Phase ${newPhase} — ${newPhase === 1 ? 'Survive' : newPhase === 2 ? 'Build' : 'Optimize'}`;
  pill.className = `phase-pill ${newPhase === 2 ? 'p2' : newPhase === 3 ? 'p3' : ''}`;
  // Update chat phase chip
  const chip = document.getElementById('chat-phase-chip');
  if (chip) { chip.textContent = `Phase ${newPhase}`; chip.className = `phase-chip ${newPhase === 2 ? 'p2' : newPhase === 3 ? 'p3' : ''}`; }
  // Re-render roadmap + card grid
  renderRoadmap();
  const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  renderCardGrid(activeFilter);
  // Notify in chat
  const prevPhase = newPhase - 1;
  const phaseName = newPhase === 1 ? 'Survive' : newPhase === 2 ? 'Build' : 'Optimize';
  const prevName  = prevPhase === 1 ? 'Survive' : 'Build';
  const msg = prevPhase >= 1
    ? `🎉 **Phase ${prevPhase} — ${prevName} complete!** You've unlocked **Phase ${newPhase} — ${phaseName}**.\n\nYour card picks and advice are now updated for where you actually are. ${newPhase === 2 ? 'Ask me **"what\'s my next card?"** to start stacking real cash-back cards.' : 'Ask me **"is Amex Gold worth it for me?"** — it\'s time to talk premium.'}`
    : `✅ Phase set to **Phase ${newPhase} — ${phaseName}**.`;
  addMsg(msg, 'bot');
  // Switch to chat so they see the confirmation
  switchTab('chat', document.querySelector('[data-tab="chat"]'));
}

// ===================== CARD DISCOVERY =====================
function getFriendsForCard(cardId) {
  return FRIENDS.filter(f => f.wallet.includes(cardId));
}

function renderCardGrid(filter) {
  const grid = document.getElementById('card-discovery-grid');
  const phase = STATE.user.phase;
  let cardIds = Object.keys(CARDS);

  if (filter === 'phase') cardIds = cardIds.filter(id => CARDS[id].phase.includes(phase));
  if (filter === 'no-fee') cardIds = cardIds.filter(id => CARDS[id].annualFee === 0);
  if (filter === 'student') cardIds = cardIds.filter(id => CARDS[id].tags.some(t => ['No SSN','Student','ITIN Accepted'].includes(t)));
  if (filter === 'travel') cardIds = cardIds.filter(id => CARDS[id].tags.some(t => ['Travel','Transfer Partners'].includes(t)));
  if (filter === 'dining') cardIds = cardIds.filter(id => CARDS[id].rewards.dining && CARDS[id].rewards.dining !== '1%' && CARDS[id].rewards.dining !== '1x');

  grid.innerHTML = cardIds.map(id => {
    const card = CARDS[id];
    const friends = getFriendsForCard(id);
    const phaseMatch = card.phase.includes(phase);
    const phaseTag = `P${card.phase[0]}`;
    const phaseClass = `dc-phase-${card.phase[0]}`;
    const inWallet = STATE.wallet.includes(id);

    const friendsHtml = friends.length > 0 ? `
      <div class="dc-friends">
        <div class="dc-friend-avatars">
          ${friends.slice(0, 3).map(f => `<div class="dc-friend-av" style="background:${f.avatar}">${f.initials}</div>`).join('')}
        </div>
        ${friends.length === 1 ? friends[0].name.split(' ')[0] + ' has this' : friends.length + ' friends have this'}
      </div>` : '';

    const rewardSummary = [
      card.rewards.dining && card.rewards.dining !== '1%' && card.rewards.dining !== '1x' ? `${card.rewards.dining} dining` : null,
      card.rewards.grocery && card.rewards.grocery !== '1%' && card.rewards.grocery !== '1x' ? `${card.rewards.grocery} grocery` : null,
      card.rewards.travel && card.rewards.travel !== '1%' && card.rewards.travel !== '1x' ? `${card.rewards.travel} travel` : null,
    ].filter(Boolean).slice(0, 2).join(' · ') || card.rewards.base + ' everywhere';

    return `
      <div class="discovery-card ${phaseMatch ? 'phase-match' : ''}" onclick="openCardModal('${id}')">
        <span class="dc-phase-tag ${phaseClass}">Phase ${card.phase[0]}${card.phase.length > 1 ? '+' : ''}</span>
        <div class="dc-issuer">${card.issuer}</div>
        <div class="dc-name">${card.icon} ${card.name}</div>
        <div class="dc-fee ${card.annualFee === 0 ? 'free' : 'paid'}">
          ${card.annualFee === 0 ? 'No annual fee' : `$${card.annualFee}/yr`}
          ${card.annualFee > 0 && card.annualCredits > 0 ? `<span style="color:var(--muted);font-weight:400;font-size:11px"> · $${card.annualCredits} credits</span>` : ''}
        </div>
        <div class="dc-rewards">${rewardSummary}</div>
        <div class="dc-chips">
          ${card.tags.slice(0, 3).map(t => `<span class="dc-chip">${t}</span>`).join('')}
          ${inWallet ? '<span class="dc-chip" style="color:var(--green);border-color:var(--green)">✓ In Wallet</span>' : ''}
        </div>
        ${friendsHtml}
      </div>`;
  }).join('');
}

function filterCards(filter, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCardGrid(filter);
}

// ===================== CARD DETAIL MODAL =====================
function openCardModal(cardId) {
  const card = CARDS[cardId];
  if (!card) return;
  const friends = getFriendsForCard(cardId);
  const inWallet = STATE.wallet.includes(cardId);
  const phase = STATE.user.phase;
  const phaseOk = card.phase.includes(phase);

  // Fee breakdown
  let feeHtml = '';
  if (card.creditBreakdown.length > 0) {
    feeHtml = card.creditBreakdown.map(row => `
      <div class="cm-fee-row">
        <span>${row.label}</span>
        <span class="${row.type === 'credit' ? 'credit' : 'cost'}">
          ${row.type === 'credit' ? '+' : ''}$${Math.abs(row.value)}
        </span>
      </div>`).join('');
    const net = card.netAnnualCost;
    feeHtml += `<div class="cm-fee-net">
      <span>Net annual cost</span>
      <span class="${net <= 0 ? 'net-positive' : 'net-negative'}">
        ${net <= 0 ? `+$${Math.abs(net)} in your favor` : `$${net}`}
      </span>
    </div>`;
  } else if (card.annualFee === 0) {
    feeHtml = `<div class="cm-fee-row"><span>Annual fee</span><span class="credit">$0 — Free forever</span></div>`;
  }

  // Rewards grid
  const rewardItems = [
    ['Base', card.rewards.base],
    ['Dining', card.rewards.dining],
    ['Grocery', card.rewards.grocery],
    ['Travel', card.rewards.travel],
    ['Gas', card.rewards.gas],
    ['Streaming', card.rewards.streaming],
    ['Rotating', card.rewards.rotating],
  ].filter(([, v]) => v && v !== undefined && v !== '1%' && v !== '1x');

  const rewardsHtml = rewardItems.map(([cat, val]) => `
    <div class="cm-reward-item">
      <div class="cm-reward-rate">${val}</div>
      <div class="cm-reward-cat">${cat}</div>
    </div>`).join('') || `<div class="cm-reward-item"><div class="cm-reward-rate">${card.rewards.base}</div><div class="cm-reward-cat">All purchases</div></div>`;

  // Friends section
  let friendsHtml = '';
  if (friends.length > 0) {
    friendsHtml = `
      <div class="cm-friends-section">
        <div class="cm-section-title">Friends who have this card — ask for a referral</div>
        ${friends.map(f => `
          <div class="cm-friend-row">
            <div class="cm-friend-av" style="background:${f.avatar}">${f.initials}</div>
            <div class="cm-friend-info">
              <div class="cm-friend-name">${f.name}</div>
              <div class="cm-friend-meta">${f.year} · Phase ${f.phase}</div>
            </div>
            <button class="cm-ref-btn" onclick="openReferralModal('${f.id}','${cardId}','${card.name}')">
              Ask for Referral
            </button>
          </div>`).join('')}
        <div style="font-size:12px;color:var(--muted);margin-top:8px;">
          You get <strong style="color:var(--gold)">${card.referralBonus.referrer.toLocaleString()} ${card.referralBonus.currency}</strong> ·
          They get <strong style="color:var(--gold)">${card.referralBonus.referee.toLocaleString()} ${card.referralBonus.currency}</strong> · ${card.referralBonus.condition}
        </div>
      </div>`;
  }

  const phaseWarning = !phaseOk ? `
    <div style="background:rgba(245,158,11,0.08);border:1px solid rgba(245,158,11,0.3);border-radius:10px;padding:12px 14px;margin-bottom:16px;font-size:13px;color:var(--amber);">
      ⚠️ This is a Phase ${card.phase[0]} card. You're in Phase ${phase}. Build your history and come back for this one.
    </div>` : '';

  document.getElementById('card-modal-content').innerHTML = `
    <div class="cm-header">
      <div class="cm-issuer">${card.issuer}</div>
      <div class="cm-name">${card.icon} ${card.name}</div>
      <div class="cm-chips">
        ${card.tags.map(t => `<span class="cm-chip">${t}</span>`).join('')}
      </div>
    </div>

    ${phaseWarning}

    <div style="font-size:14px;color:var(--muted);line-height:1.6;margin-bottom:18px;">${card.description}</div>

    ${card.creditBreakdown.length > 0 || card.annualFee === 0 ? `
    <div class="cm-section">
      <div class="cm-section-title">Annual Fee Breakdown</div>
      ${feeHtml}
    </div>` : ''}

    <div class="cm-section">
      <div class="cm-section-title">Rewards Rates</div>
      <div class="cm-rewards-grid">${rewardsHtml}</div>
    </div>

    <div class="cm-section">
      <div class="cm-section-title">Key Highlights</div>
      ${card.highlights.map(h => `<div style="font-size:13px;color:var(--muted);padding:5px 0;border-bottom:1px solid var(--border);">✓ ${h}</div>`).join('')}
    </div>

    ${friendsHtml}

    <div class="cm-action-row">
      <button class="cm-add-wallet ${inWallet ? 'added' : ''}"
        id="wallet-btn-${cardId}"
        onclick="${inWallet ? '' : `addToWallet('${cardId}')`}">
        ${inWallet ? '✓ In Your Wallet' : '+ Add to My Wallet'}
      </button>
      <a href="${card.applyUrl}" target="_blank" class="cm-apply-btn" style="text-decoration:none;display:flex;align-items:center;justify-content:center;">
        Apply Now ↗
      </a>
    </div>`;

  document.getElementById('card-modal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// ===================== REFERRAL MODAL =====================
function openReferralModal(friendId, cardId, cardName) {
  const friend = FRIENDS.find(f => f.id === friendId);
  const card = CARDS[cardId];
  if (!friend || !card) return;

  const code = `FINPATH-${friendId.toUpperCase()}-${cardId.split('_')[0]}${Math.random().toString(36).substr(2, 4).toUpperCase()}`;

  document.getElementById('referral-modal-content').innerHTML = `
    <div class="ref-modal-icon">🤝</div>
    <div class="ref-modal-title">Referral from ${friend.name}</div>
    <div class="ref-modal-sub">
      ${friend.name} is referring you to the <strong>${cardName}</strong>.
      Use their referral link and both of you earn bonus rewards.
    </div>
    <div class="ref-bonus-row">
      <div class="ref-bonus-item">
        <div class="ref-bonus-pts">+${card.referralBonus.referee.toLocaleString()}</div>
        <div class="ref-bonus-who">${card.referralBonus.currency} for you</div>
      </div>
      <div class="ref-bonus-item">
        <div class="ref-bonus-pts">+${card.referralBonus.referrer.toLocaleString()}</div>
        <div class="ref-bonus-who">${card.referralBonus.currency} for ${friend.name.split(' ')[0]}</div>
      </div>
    </div>
    <div class="cm-section-title">Your Referral Code</div>
    <div class="ref-code-box">
      <span class="ref-code">${code}</span>
      <button class="ref-copy-btn" onclick="copyCode('${code}', this)">Copy</button>
    </div>
    <div style="font-size:12px;color:var(--muted);text-align:center;">
      ${card.referralBonus.condition}
    </div>`;

  // Track referral
  const existingRef = STATE.referrals.find(r => r.friendId === friendId && r.cardId === cardId);
  if (!existingRef) {
    STATE.referrals.push({ friendId, cardId, status: 'pending', pts: card.referralBonus.referee, currency: card.referralBonus.currency, friendName: friend.name, cardName });
  }

  closeModal('card-modal');
  document.getElementById('referral-modal').classList.add('open');
  renderWallet();
}

function copyCode(code, btn) {
  navigator.clipboard?.writeText(code).catch(() => {});
  btn.textContent = 'Copied!';
  btn.style.background = 'var(--green-dark)';
  setTimeout(() => { btn.textContent = 'Copy'; btn.style.background = ''; }, 2000);
}

// ===================== WALLET =====================
function addToWallet(cardId) {
  if (STATE.wallet.includes(cardId)) return;
  STATE.wallet.push(cardId);
  updateWalletCount();
  renderWallet();

  // Update the button in modal
  const btn = document.getElementById(`wallet-btn-${cardId}`);
  if (btn) {
    btn.textContent = '✓ In Your Wallet';
    btn.classList.add('added');
    btn.onclick = null;
  }

  // Refresh card grid to show "In Wallet" chip
  const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  renderCardGrid(activeFilter);
}

function removeFromWallet(cardId) {
  STATE.wallet = STATE.wallet.filter(id => id !== cardId);
  updateWalletCount();
  renderWallet();
  const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
  renderCardGrid(activeFilter);
}

function updateWalletCount() {
  document.getElementById('wallet-count').textContent = STATE.wallet.length;
}

function renderWallet() {
  const container = document.getElementById('wallet-cards-list');
  const statsContainer = document.getElementById('wallet-stats');
  const refContainer = document.getElementById('referral-activity');

  if (STATE.wallet.length === 0) {
    container.innerHTML = `
      <div class="wallet-empty">
        <div class="we-icon">👛</div>
        <p>No cards in your wallet yet.<br>Go to 💳 Card Discovery → click any card → "Add to My Wallet".</p>
        <button class="add-card-btn" onclick="switchTab('cards', document.querySelector('[data-tab=cards]'))">Browse Cards</button>
      </div>`;
    statsContainer.innerHTML = '';
  } else {
    const totalAnnualFee = STATE.wallet.reduce((sum, id) => sum + (CARDS[id]?.annualFee || 0), 0);
    const totalCredits = STATE.wallet.reduce((sum, id) => sum + (CARDS[id]?.annualCredits || 0), 0);
    const netCost = totalAnnualFee - totalCredits;

    statsContainer.innerHTML = `
      <div class="w-stat"><div class="w-stat-num">${STATE.wallet.length}</div><div class="w-stat-label">Cards in wallet</div></div>
      <div class="w-stat"><div class="w-stat-num">$${totalAnnualFee}</div><div class="w-stat-label">Total annual fees</div></div>
      <div class="w-stat"><div class="w-stat-num">$${totalCredits}</div><div class="w-stat-label">Total annual credits</div></div>
      <div class="w-stat"><div class="w-stat-num" style="color:${netCost <= 0 ? 'var(--green)' : 'var(--gold)'}">$${Math.abs(netCost)}</div><div class="w-stat-label">${netCost <= 0 ? 'Net benefit/year' : 'Net cost/year'}</div></div>`;

    container.innerHTML = STATE.wallet.map(id => {
      const card = CARDS[id];
      if (!card) return '';
      const friends = getFriendsForCard(id);
      const hasReferral = card.referralBonus.referrer > 0;
      return `
        <div class="wallet-card-item">
          <div class="wc-icon" style="background:rgba(99,102,241,0.1)">${card.icon}</div>
          <div class="wc-info">
            <div class="wc-name">${card.name}</div>
            <div class="wc-meta">${card.issuer} · ${card.annualFee === 0 ? 'No annual fee' : `$${card.annualFee}/yr`}${card.annualCredits > 0 ? ` · $${card.annualCredits} in credits` : ''}</div>
          </div>
          <div class="wc-actions">
            ${hasReferral ? `<button class="wc-ref-btn" onclick="shareMyReferral('${id}')">🔗 Share Referral</button>` : ''}
            <button class="wc-remove-btn" onclick="removeFromWallet('${id}')">✕</button>
          </div>
        </div>`;
    }).join('');
  }

  // Referral activity
  if (STATE.referrals.length === 0) {
    refContainer.innerHTML = `<div style="color:var(--muted);font-size:14px;padding:16px 0;">No referrals yet. When you share a referral link and a friend applies, it appears here.</div>`;
  } else {
    refContainer.innerHTML = STATE.referrals.map(r => `
      <div class="ref-item">
        <div class="ref-av">${FRIENDS.find(f => f.id === r.friendId)?.initials || '?'}</div>
        <div class="ref-info">
          <div class="ref-name">Referral from ${r.friendName}</div>
          <div class="ref-meta">${r.cardName} · ${r.status === 'pending' ? 'Pending approval' : 'Approved'}</div>
        </div>
        <div>
          <div class="ref-pts">+${r.pts.toLocaleString()} ${r.currency}</div>
          <div class="ref-pending">${r.status === 'pending' ? '⏳ Pending' : '✅ Earned'}</div>
        </div>
      </div>`).join('');
  }
}

function shareMyReferral(cardId) {
  const card = CARDS[cardId];
  const name = STATE.user.name || 'You';
  const code = `FINPATH-${name.slice(0,3).toUpperCase()}-${cardId.split('_')[0]}${Math.random().toString(36).substr(2,4).toUpperCase()}`;

  document.getElementById('referral-modal-content').innerHTML = `
    <div class="ref-modal-icon">🔗</div>
    <div class="ref-modal-title">Share Your ${card.name} Referral</div>
    <div class="ref-modal-sub">
      Send this to friends considering the ${card.name}.
      When they apply and are approved, you both earn bonus ${card.referralBonus.currency}.
    </div>
    <div class="ref-bonus-row">
      <div class="ref-bonus-item">
        <div class="ref-bonus-pts">+${card.referralBonus.referrer.toLocaleString()}</div>
        <div class="ref-bonus-who">${card.referralBonus.currency} for you</div>
      </div>
      <div class="ref-bonus-item">
        <div class="ref-bonus-pts">+${card.referralBonus.referee.toLocaleString()}</div>
        <div class="ref-bonus-who">${card.referralBonus.currency} for friend</div>
      </div>
    </div>
    <div class="cm-section-title">Your Referral Code</div>
    <div class="ref-code-box">
      <span class="ref-code">${code}</span>
      <button class="ref-copy-btn" onclick="copyCode('${code}', this)">Copy</button>
    </div>
    <div style="font-size:12px;color:var(--muted);text-align:center;margin-top:8px;">
      ${card.referralBonus.condition}
    </div>`;

  document.getElementById('referral-modal').classList.add('open');
}

// ===================== CAMPUS RESOURCES =====================
function renderCampus() {
  const grid = document.getElementById('campus-resources-grid');
  grid.innerHTML = UMD_RESOURCES.map(r => `
    <div class="resource-card">
      <div class="resource-icon">${r.icon}</div>
      <div class="resource-cat">${r.cat}</div>
      <div class="resource-name">${r.name}</div>
      <div class="resource-desc">${r.desc}</div>
      <a href="${r.url}" target="_blank" class="resource-link">↗ ${r.urlLabel}</a>
      <div><span class="resource-tag">${r.tag}</span></div>
    </div>`).join('');
}
