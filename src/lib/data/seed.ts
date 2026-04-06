// ─── Boards, Services, Entry Types ───────────────────────────────────────────

// Army — Selection Centre East (SCE), Allahabad / Prayagraj
// Army — Selection Centre Central (SCC), Bhopal
// Army — Selection Centre South (SCS), Bangalore
// Army — Selection Centre North (SCN), Kapurthala
// Navy SSB Boards
// Air Force (AFSB)
export const SSB_BOARDS = [
  // Army — SCE Allahabad
  '11 SSB — Allahabad (SCE)',
  '14 SSB — Allahabad (SCE)',
  '18 SSB — Allahabad (SCE)',
  '19 SSB — Allahabad (SCE)',
  '34 SSB — Allahabad (SCE)',
  // Army — SCC Bhopal
  '20 SSB — Bhopal (SCC)',
  '21 SSB — Bhopal (SCC)',
  '22 SSB — Bhopal (SCC)',
  // Army — SCS Bangalore
  '17 SSB — Bangalore (SCS)',
  '24 SSB — Bangalore (SCS)',
  // Army — SCN Kapurthala
  '31 SSB — Kapurthala (SCN)',
  '32 SSB — Kapurthala (SCN)',
  // Navy
  '12 SSB — Bangalore (Navy)',
  '33 SSB — Bhopal (Navy)',
  'NSB — Coimbatore (INS Agrani)',
  'NSB — Visakhapatnam',
  'NSB — Kolkata',
  // Air Force
  '1 AFSB — Dehradun',
  '2 AFSB — Mysore',
  '3 AFSB — Gandhinagar',
  '4 AFSB — Varanasi',
  '5 AFSB — Guwahati',
]

export const SERVICES = ['Army', 'Navy', 'Air Force', 'Coast Guard']

export const ENTRY_TYPES = ['NDA', 'CDS', 'AFCAT', 'TA', 'SSC', 'TGC', 'UES', 'ACC']

export const ARTICLE_CATEGORIES = [
  'All',
  'Defence News',
  'SSB Tips',
  'GTO',
  'Psychology',
  'Personal Interview',
  'Current Affairs',
]

// ─── Mentors ─────────────────────────────────────────────────────────────────

export const SEED_MENTORS = [
  // Verified Veterans
  {
    id: 'arun-kumar',
    name: 'Cdr Arun Kumar (Retd)',
    board_cleared: 'NSB — Coimbatore (INS Agrani)',
    service: 'Navy',
    entry_type: 'CDS',
    year_cleared: 2002,
    attempts: 1,
    bio: 'Retired Commander with over 18 years of service in the Indian Navy. Cleared NSB — Coimbatore (INS Agrani) on his very first attempt via CDS entry. After a distinguished career spanning operational and administrative roles, he now dedicates his time to guiding the next generation. Brings unmatched institutional knowledge and a genuine commitment to authentic mentorship.',
    help_tags: ['Naval SSB Prep', 'Personal Interview', 'OLQ Development', 'Career Guidance', 'Leadership'],
    specializations: ['Geopolitics', 'Defence & Security'],
    sessions_count: 60,
    is_verified: true,
    mentor_category: 'veteran' as const,
    is_ambassador: false,
    success_story_slug: null as string | null,
  },
  {
    id: '7',
    name: 'Cmde Suresh Pillai (Retd)',
    board_cleared: 'NSB — Coimbatore (INS Agrani)',
    service: 'Navy',
    entry_type: 'SSC',
    year_cleared: 2008,
    attempts: 2,
    bio: 'Retired Commodore with over 20 years of service in the Indian Navy. Cleared NSB — Coimbatore (INS Agrani) via SSC on his second attempt. Specialises in naval-specific SSB preparation and helping candidates understand what the Navy looks for — beyond the standard prep material.',
    help_tags: ['NSB Specific', 'Naval Knowledge', 'GTO', 'Psychology'],
    specializations: ['Naval / Maritime Strategy', 'Leadership & Personality Development'],
    sessions_count: 18,
    is_verified: true,
    mentor_category: 'veteran' as const,
    is_ambassador: false,
    success_story_slug: null as string | null,
  },
  {
    id: '6',
    name: 'Wg Cdr Karan Bhatia (Retd)',
    board_cleared: '2 AFSB — Mysore',
    service: 'Air Force',
    entry_type: 'NDA',
    year_cleared: 2017,
    attempts: 1,
    bio: 'Retired Wing Commander with over 22 years of service in the Indian Air Force. Cleared 2 AFSB — Mysore via NDA on first attempt. Helps aspirants understand what AFSB specifically looks for — the pilot aptitude component, PABT, and how the Air Force assessment philosophy differs fundamentally from Army SSB.',
    help_tags: ['AFSB Specific', 'Pilot Aptitude', 'Psychology', 'GTO'],
    specializations: ['Air Power & Aerospace', 'Current Affairs & GK'],
    sessions_count: 45,
    is_verified: true,
    mentor_category: 'veteran' as const,
    is_ambassador: false,
    success_story_slug: null as string | null,
  },
  // Recommended Candidates
  {
    id: '1',
    name: 'Arjun Sharma',
    board_cleared: '11 SSB — Allahabad (SCE)',
    service: 'Army',
    entry_type: 'NDA',
    year_cleared: 2021,
    attempts: 2,
    bio: 'SSB recommended via NDA — awaiting joining at IMA. Cleared 11 SSB Allahabad on his second attempt after a heartbreaking conference out on the first. His journey taught him that the SSB is not a skills test — it\'s a personality assessment. Guides aspirants on GTO, self-description, and how to genuinely prepare rather than perform.',
    help_tags: ['GTO', 'Psychology', 'PI', 'Current Affairs'],
    specializations: ['SSB Prep', 'Psychology & PPDT'],
    sessions_count: 14,
    is_verified: true,
    mentor_category: 'recommended' as const,
    is_ambassador: false,
    success_story_slug: 'conference-out-at-19-how-failure-made-me-ready-arjun-sharma',
  },
  {
    id: '2',
    name: 'Priya Mehta',
    board_cleared: '1 AFSB — Dehradun',
    service: 'Air Force',
    entry_type: 'AFCAT',
    year_cleared: 2022,
    attempts: 1,
    bio: 'SSB recommended via AFCAT — medically discharged after 8 months of training due to an injury. Cleared 1 AFSB Dehradun on first attempt. Expertise in PPDT, lecturette, and Command Task. Mentors aspirants preparing for AFCAT entries and helps them understand the nuances of AFSB that coaching institutes miss.',
    help_tags: ['PPDT', 'Lecturette', 'Command Task', 'Psychology'],
    specializations: ['Current Affairs & GK', 'Geopolitics', 'SSB Prep'],
    sessions_count: 9,
    is_verified: true,
    mentor_category: 'recommended' as const,
    is_ambassador: false,
    success_story_slug: null as string | null,
  },
  {
    id: '3',
    name: 'Rohit Verma',
    board_cleared: 'NSB — Visakhapatnam',
    service: 'Navy',
    entry_type: 'CDS',
    year_cleared: 2020,
    attempts: 3,
    bio: 'SSB recommended via CDS — medically discharged after 2 years of service due to a medical condition. It took three attempts at NSB Visakhapatnam — but each failure taught him something the previous attempt could not. Specialises in helping candidates understand the psychology battery and develop genuine self-awareness rather than rehearsed answers.',
    help_tags: ['Psychology', 'TAT', 'WAT', 'SRT', 'SDT'],
    specializations: ['Naval / Maritime Strategy', 'Current Affairs & GK'],
    sessions_count: 22,
    is_verified: true,
    mentor_category: 'recommended' as const,
    is_ambassador: false,
    success_story_slug: 'three-attempts-nsb-visakhapatnam-rohit-verma',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    board_cleared: '20 SSB — Bhopal (SCC)',
    service: 'Army',
    entry_type: 'TGC',
    year_cleared: 2019,
    attempts: 1,
    bio: 'SSB recommended via TGC — left IMA during training due to a medical condition. Cleared 20 SSB Bhopal on first attempt. Focuses on helping aspirants develop genuine OLQ awareness and build authentic leadership qualities rather than memorising the textbook list of 15 traits.',
    help_tags: ['OLQ', 'GTO', 'Command Task', 'PI'],
    specializations: ['Indian Military History', 'Leadership & Personality Development'],
    sessions_count: 31,
    is_verified: true,
    mentor_category: 'recommended' as const,
    is_ambassador: false,
    success_story_slug: null as string | null,
  },
  {
    id: '5',
    name: 'Ananya Nair',
    board_cleared: '17 SSB — Bangalore (SCS)',
    service: 'Army',
    entry_type: 'NDA',
    year_cleared: 2023,
    attempts: 2,
    bio: 'SSB recommended via NDA — currently awaiting joining at IMA. Cleared 17 SSB Bangalore on her second attempt. Passionate about mentoring aspirants — especially women candidates — on the personal interview, WAT/TAT, and how to walk into the SSB as yourself rather than a performance.',
    help_tags: ['Personal Interview', 'WAT', 'TAT', 'Confidence Building'],
    specializations: ['SSB Prep', 'Psychology & PPDT'],
    sessions_count: 7,
    is_verified: true,
    mentor_category: 'recommended' as const,
    is_ambassador: false,
    success_story_slug: 'walking-into-history-nda-journey-ananya-nair',
  },
  {
    id: '8',
    name: 'Devika Rao',
    board_cleared: '31 SSB — Kapurthala (SCN)',
    service: 'Army',
    entry_type: 'CDS',
    year_cleared: 2021,
    attempts: 1,
    bio: 'SSB recommended via CDS — medically discharged during pre-commission medical after clearing 31 SSB Kapurthala on first attempt. Guides aspirants — especially women candidates — through SSB with a focus on confidence, authenticity, and practical preparation that works in the actual board environment.',
    help_tags: ['Psychology', 'Personal Interview', 'Self Development', 'Confidence'],
    specializations: ['Leadership & Personality Development', 'Psychology & PPDT'],
    sessions_count: 12,
    is_verified: true,
    mentor_category: 'recommended' as const,
    is_ambassador: false,
    success_story_slug: null as string | null,
  },
]

// ─── Articles ─────────────────────────────────────────────────────────────────

export const SEED_ARTICLES = [
  {
    id: '1',
    slug: 'how-i-cleared-11-ssb-allahabad-second-attempt',
    title: 'How I Cleared 11 SSB Allahabad on My Second Attempt',
    excerpt: 'After a heartbreaking conference out on my first attempt, I spent six months rebuilding — not my SSB skills, but my actual personality. Here\'s what changed everything.',
    category: 'SSB Tips',
    author: 'Arjun Sharma',
    read_time: '8 min read',
    published_at: '2024-12-18',
    thumbnail_url: null,
    specialization: 'SSB Prep',
    content: `My first attempt at 1 SSB Allahabad was textbook. I had practiced every GTO task, memorized model answers for PI questions, knew the differences between all officer-like qualities. I was "prepared."

And I was conferenced out on Day 5.

The feedback from the assessors (unofficially, through a senior I knew) was something I hadn't expected: "He seemed like he was performing rather than being."

That one line changed everything about how I approached my second attempt.

## The Problem With Most SSB Preparation

Most of us prepare for SSB the way we prepare for board exams — study the material, practice the format, memorize the "right" answers. We learn that we should say "I am hardworking, disciplined, and a team player" in our Self Description. We know we should show "initiative" in GTO tasks.

But the SSB is not testing your knowledge of OLQs. It's testing whether you actually have them. And a board of experienced officers can tell the difference in about 30 seconds.

## What I Actually Did Differently

For my second attempt, I spent almost no time on SSB-specific preparation. Instead:

**I read actual military history.** Not to answer current affairs questions, but because I genuinely wanted to understand the institution I was trying to join. I read "1965: A Western Sunrise" by Shiv Kunal Verma. I read Sam Manekshaw's biography. I started seeing the military as something real, not as a goal to achieve.

**I took up genuine leadership in my daily life.** I was pursuing my degree at the time. I stopped avoiding group activities and started genuinely leading them — not performing leadership, but actually trying to make my team succeed. The subtle difference in my energy when doing this was profound.

**I worked on my anxiety.** SSB anxiety is real. I started meditation and breathwork six months before my second attempt. Not to "perform calm" in the board — but because chronic anxiety was making me inauthentic everywhere.

## The Result

Second attempt at 1 SSB Allahabad. Recommended.

The assessors don't want a soldier. They already have soldiers. They want officers — people with genuine drive, authentic confidence, and the mental framework to lead in adversity.

Be real. Be prepared. But most importantly, be genuinely ready to serve.`,
  },
  {
    id: '10',
    slug: 'developing-olqs-authentic-approach',
    title: 'You Cannot Fake OLQs — Here\'s How to Actually Develop Them',
    excerpt: 'Every SSB coach will give you the list of 15 Officer Like Qualities. Memorising them creates exactly what the board is trying to filter out. Here\'s a fundamentally different approach.',
    category: 'SSB Tips',
    author: 'Lt Arjun Sharma',
    read_time: '7 min read',
    published_at: '2025-01-08',
    thumbnail_url: null,
    specialization: 'Leadership & Personality Development',
    content: `Walk into any SSB coaching class in India and within the first hour, you\'ll have a handout listing the 15 Officer Like Qualities. Effective Intelligence, Reasoning Ability, Organising Ability, Power of Expression, Social Adaptability, Cooperation, Sense of Responsibility, Initiative, Self-Confidence, Speed of Decision, Ability to Influence the Group, Liveliness, Determination, Courage, and Stamina.

Most aspirants try to demonstrate these traits. This is a fundamental mistake.

## Why You Cannot Perform OLQs

The SSB runs for 5 days. Over those 5 days, you\'re observed in structured tests, unstructured situations, meals, recreation time, and sometimes even how you interact with others in the dorms. The assessors are looking for consistency.

A person who performs "Initiative" in the GTO but is passive at every other moment will be caught. The human brain cannot sustain a performance for 120 hours. We revert to who we actually are.

This is by design. The SSB is specifically engineered to expose the gap between who you are and who you\'re trying to seem.

## What Actually Develops OLQs

OLQs are not a set of skills to acquire. They\'re a description of a certain type of person — someone who genuinely functions as a leader in real situations.

**Social Adaptability** is developed by deliberately putting yourself in unfamiliar social situations. Join a club outside your comfort zone. Travel alone. Work with people from different backgrounds. You cannot get this from a coaching class.

**Effective Intelligence** comes from reading broadly — history, science, current affairs, fiction. It\'s the ability to connect dots. It develops over years, not weeks.

**Determination** is built from finishing difficult things. Run a half marathon. Complete a difficult academic project without shortcuts. The board can see real determination versus rehearsed stories about it.

## The Practical Approach

Start 12-18 months before your SSB date. Not with SSB preparation — with life preparation.

Read. Lead real things. Build real relationships. Solve real problems. Then in the final 2-3 months, learn the format of the tests so you can express who you\'ve genuinely become within the SSB structure.

The aspirants who get recommended are not the ones who prepared the hardest for SSB. They\'re the ones who prepared the most genuinely for life.`,
  },
  {
    id: '2',
    slug: 'understanding-ppdt-complete-guide',
    title: 'Understanding the PPDT — A Complete Guide for SSB Aspirants',
    excerpt: 'The Picture Perception and Discussion Test separates aspirants who understand group dynamics from those who just want to talk the most. Here\'s the complete breakdown.',
    category: 'GTO',
    author: 'Flt Lt Priya Mehta',
    read_time: '10 min read',
    published_at: '2024-12-10',
    thumbnail_url: null,
    specialization: 'Psychology & PPDT',
    content: `The Picture Perception and Discussion Test (PPDT) is one of the most misunderstood tests in the SSB process. Most aspirants prepare for it by practising story writing and trying to talk loudly during the discussion. Both approaches miss the point entirely.

## What Is PPDT Actually Testing?

The PPDT is a two-part test:
1. **Picture Perception:** You see a hazy image for 30 seconds, then write a story about it in 4 minutes
2. **Group Discussion:** Your group of 10-15 candidates must arrive at a common story within 15 minutes

The assessors are watching for:
- Clarity of thought under pressure
- Quality of story (not length)
- Leadership and communication in the group discussion
- Whether you listen as well as speak
- How you handle conflict and disagreement

## The Story Writing Portion

Keep your story structure simple: **Protagonist → Problem → Action → Result**

Every story should have a positive outcome and an active hero. The hero should be close to your own age and gender — this makes your story more authentic and psychologically meaningful.

Common mistakes:
- Stories without a clear protagonist
- Passive heroes who wait for things to happen
- Negative or ambiguous endings
- Overly complex plots that don't fit in 4 minutes

## The Group Discussion

This is where most aspirants fail. Here's what actually works:

**Listen first.** When discussion begins, let 2-3 people speak. Understand the different stories. Then synthesise.

**Add, don't argue.** Say "That's an interesting point. We could build on that by..." rather than "No, my story is different."

**Push for consensus.** The test requires a common story. Be the person who actively works toward it, not the person who defends their individual story.

**Speak clearly, not loudly.** A calm, clear voice carries more authority than volume.

## The One Metric That Matters

Ask yourself after a group discussion: Did the group reach a better outcome because I was there? If yes, you likely did well. If you mostly defended your own story without contributing to the group's goal, you probably didn't.`,
  },
  {
    id: '3',
    slug: 'union-budget-2025-defence-aspirant-guide',
    title: 'Union Budget 2025 and Indian Defence — What Every Aspirant Must Know',
    excerpt: 'The Union Budget 2025 saw significant allocations for defence modernisation. Here\'s a clear breakdown of the key figures and what they mean, structured for SSB Personal Interview preparation.',
    category: 'Current Affairs',
    author: 'Editorial Team',
    read_time: '6 min read',
    published_at: '2025-02-05',
    thumbnail_url: null,
    specialization: 'Current Affairs & GK',
    content: `The Union Budget 2025-26 is critical knowledge for any SSB aspirant. The Personal Interview, GD, and lecturette will inevitably touch on India's defence preparedness, and the budget numbers tell a clear story.

## Key Defence Budget Figures 2025-26

**Total Defence Allocation:** ₹6.81 lakh crore
This represents approximately 13% of the total Union Budget and about 2% of India's GDP — broadly in line with NATO's benchmark.

**Capital Expenditure:** ₹1.80 lakh crore
This covers equipment procurement, modernisation, and infrastructure. Notably, 75% of this is earmarked for domestic procurement — a significant push for Atmanirbhar Bharat in defence.

**Revenue Expenditure:** ₹4.39 lakh crore
Covers salaries, maintenance, and operational costs. The large share of revenue expenditure (compared to capital) reflects the ongoing challenge of pension liabilities.

## Key Initiatives

**Agnipath Scheme Continuation:** The budget continues funding for Agniveer intake, with over 40,000 Agniveers to be inducted across services.

**iDEX (Innovations for Defence Excellence):** Enhanced funding for defence startups, with over 300 startups now in the ecosystem.

**Defence Corridors:** Both UP and Tamil Nadu corridors received continued investment, targeting ₹20,000 crore investment by 2025.

## What to Say in Your PI

When the interviewer asks about the defence budget, avoid just reciting numbers. Connect them to concepts:

- "The emphasis on domestic procurement aligns with the goal of reducing import dependence, which is strategically important because..."
- "The capital-to-revenue ratio reflects a structural challenge that OROP and the Agnipath scheme are trying to address..."

Show that you understand the *why* behind the numbers, not just the numbers themselves.`,
  },
  {
    id: '4',
    slug: 'psychology-tests-ssb-tat-wat-srt-sdt',
    title: 'Cracking the Psychology Battery: TAT, WAT, SRT, and SDT Explained',
    excerpt: 'The psychological tests at SSB are not tests you can "crack" with tricks. But you can absolutely prepare authentically. Here\'s how each test works and what genuinely helps.',
    category: 'Psychology',
    author: 'Sub Lt Rohit Verma',
    read_time: '12 min read',
    published_at: '2024-11-28',
    thumbnail_url: null,
    specialization: 'Psychology & PPDT',
    content: `After three SSB attempts and finally getting recommended at NSB Visakhapatnam, I can say with confidence: the psychology tests are both the most feared and the most misunderstood part of SSB.

Let me break down each test and what actually matters.

## Thematic Apperception Test (TAT)

You'll see 11 pictures + 1 blank card. For each, write a story in about 4 minutes.

**What it measures:** Your unconscious drives, achievement motivation, social orientation, and emotional health.

**What actually works:** Write about real situations that resonate with you. If you've genuinely overcome adversity, write about that. The stories should feel natural, not constructed.

**Red flags assessors look for:** Themes of excessive violence, helplessness, social isolation, or stories where the protagonist consistently fails. These don't disqualify you, but patterns matter.

## Word Association Test (WAT)

60 words, 15 seconds each, write the first sentence that comes to mind.

**What it measures:** Speed of positive response, emotional associations, and psychological health.

**The honest truth:** You cannot fake this test. If you're genuinely a positive, socially-oriented person, your responses will reflect that. If you're carrying unresolved anger or cynicism, it will show.

**What helps:** In the months before SSB, actively work on your mental health. Meditate. Read. Resolve conflicts in your personal life. The WAT captures your default mental state.

## Situation Reaction Test (SRT)

60 situations, 30 seconds each.

**What it measures:** Practical judgement, ethical orientation, and leadership instinct.

**The pattern:** Good SRT responses are: Active (you do something), Positive (you help someone), Practical (it could actually work).

## Self Description Test (SDT)

Write what your parents, teachers, friends, and you yourself think of you.

**The key insight:** Consistency matters. What you write in SDT should be consistent with how you present in the GTO and PI. If your SDT says "my friends think I'm a great listener" but in the Group Discussion you never let anyone speak, the assessors notice.

Write honestly. Write about real growth areas too — the SDT that claims perfection is less credible than one that shows self-awareness.`,
  },
  {
    id: '11',
    slug: 'current-affairs-preparation-ssb-pi',
    title: 'How to Read Current Affairs for SSB — A Practical Weekly Routine',
    excerpt: 'The PI isn\'t a quiz. Assessors don\'t want answers — they want to see how you think. Here\'s how to build a current affairs practice that actually prepares you for that.',
    category: 'Current Affairs',
    author: 'Sub Lt Rohit Verma',
    read_time: '6 min read',
    published_at: '2025-01-14',
    thumbnail_url: null,
    specialization: 'Current Affairs & GK',
    content: `Most SSB aspirants approach current affairs the wrong way. They open a monthly magazine, read headlines, and try to memorise facts. Then in the PI, when the interviewing officer asks "what do you think about the situation in the Indo-Pacific?", they recite facts at the interviewer and wait for approval.

The IO doesn't want your recitation. They want to see how you process information and form views.

## What the PI Is Actually Testing With Current Affairs

The interviewing officer is a senior military officer — they almost certainly know more about the topic they're asking you about than you do. They're not checking whether you know the answer. They're watching:

1. Can you engage with a complex topic confidently without pretending to know more than you do?
2. Do you have a perspective, or do you just collect facts?
3. Can you connect current events to their strategic, historical, or human context?

## A Practical Weekly Routine

**15 minutes every morning:** Read one article from The Hindu or Indian Express (defence/foreign affairs section). Don't just read — ask yourself: Why is this happening? What are the implications for India? What would I do differently if I were in charge?

**One deep-dive per week:** Pick one topic from that week's news and read it from multiple angles. Read the government's position, an opposition critique, and an expert analysis. Form your own view.

**One magazine per month:** Frontline or The Wire for long-form analysis. These train you to think in context, not headlines.

## How to Discuss in the PI

When asked about a current topic:
1. State what you know factually (brief)
2. Offer your perspective (this is what they want)
3. Acknowledge complexity ("On the other hand...")
4. Connect to India's strategic interest

"I'm not sure about all the details, but my understanding is..." is a perfectly good way to start. Intellectual honesty is an OLQ. False confidence is a red flag.`,
  },
  {
    id: '5',
    slug: 'personal-interview-ssb-preparation-guide',
    title: 'The SSB Personal Interview — How to Prepare Without Losing Yourself',
    excerpt: 'Most PI preparation focuses on current affairs and model answers. But the interview is actually designed to assess authenticity above all else. Here\'s a different approach.',
    category: 'Personal Interview',
    author: 'Capt Vikram Singh',
    read_time: '9 min read',
    published_at: '2024-11-15',
    thumbnail_url: null,
    specialization: 'SSB Prep',
    content: `The Personal Interview is the most variable part of SSB. Some candidates get 45 minutes of intense grilling on current affairs. Others spend most of the time talking about their childhood village. One of my friends was asked to explain cricket scoring to his interviewing officer for 20 minutes.

The format varies because the PI isn't a quiz. It's a conversation designed to answer one question: "Is this person genuine?"

## What the Interviewing Officer Is Actually Doing

The IO has read your PIQ (Personal Information Questionnaire). They have 45-60 minutes. They will probe the things that interest them about you specifically.

This means:
1. Your PIQ is crucial — fill it thoughtfully
2. There are no "standard" PI questions that work for everyone
3. Authenticity is not just a cliche here — it is the literal evaluation criterion

## Preparing Your PIQ

The PIQ is filled on Day 1. It's the foundation of your PI. Key sections:

**Hobbies and Interests:** Only list things you actually do. If you write "reading" and can't name three books you've read in the last year, you're in trouble.

**Strengths and Weaknesses:** Be specific and honest. "I am hardworking" is not a strength. "I tend to take on too much and then have to manage my bandwidth carefully" is real.

**Why Indian Army/Navy/Air Force?** This should be a genuine answer. Think about it seriously before writing.

## The Questions That Trip People Up

**"Tell me about yourself"** — Don't give your resume. Give a narrative. Why are you here, what has shaped you, where are you going.

**"What is your biggest failure?"** — Have a real answer. The candidate who says "I don't think I've had any major failures" has just failed the PI.

**"Why do you want to join the armed forces?"** — This is the most important question. Spend serious time on a genuine answer.`,
  },
  {
    id: '7',
    slug: 'women-at-ssb-myths-and-reality',
    title: 'Being a Woman Aspirant at SSB — What the Assessors Actually Look For',
    excerpt: 'There are more myths about women at SSB than facts. Having gone through 3 SSB Bangalore as an NDA aspirant, here\'s what I actually observed and experienced.',
    category: 'SSB Tips',
    author: 'Lt Ananya Nair',
    read_time: '7 min read',
    published_at: '2024-10-15',
    thumbnail_url: null,
    specialization: 'SSB Prep',
    content: `When I decided to appear for NDA, I was told a lot of things. That the assessors mark women differently. That you need to act "more like an officer" (code for: more masculine). That the competition was harder because of quotas. That physical tests would be calibrated unfairly.

Almost none of this turned out to be true.

## What I Actually Observed at 3 SSB Bangalore

The SSB assessors are trained to evaluate Officer Like Qualities, not gender conformity. When I was in the GTO tasks, I was not evaluated on whether I was strong enough to lift a particular weight — I was evaluated on whether I organised my team effectively, communicated the plan clearly, and led from the front when leadership was needed.

In my personal interview, the IO asked me about my motivations, my awareness of the service, and my understanding of what commissioning would mean. He asked the same kinds of questions I'd heard from male candidates who'd cleared the same board.

## The Real Difference

Where gender does show up is not in the assessment criteria — it's in your own preparation.

Women aspirants often over-correct. They either try to be "one of the boys" in their presentation (which reads as inauthentic) or they downplay their natural leadership style because they've been told it won't work (which also reads as inauthentic).

The assessors at SSB want to see who you genuinely are. A woman who leads a GTO task by listening carefully, synthesising perspectives quickly, and communicating a clear plan is demonstrating exactly the OLQs the board is looking for. It looks different from how a male candidate might lead the same task. That's fine. That's expected.

## What Actually Helped Me

I prepared the same way I'd recommend to any candidate: genuinely, over a long period. I took up positions of real responsibility. I practised thinking on my feet. I read broadly about the armed forces and current affairs.

I did not try to modify my personality to fit a template. That is the one mistake that consistently shows up in candidates who don't make it — not gender, not background, not appearance.

Be the most genuine, prepared version of yourself. That is what the SSB is trying to find.`,
  },
  {
    id: '8',
    slug: 'afsb-vs-ssb-key-differences',
    title: 'AFSB vs SSB — How the Air Force Board is Fundamentally Different',
    excerpt: 'The AFSB is not just an SSB with extra tests. The entire assessment philosophy is different. Here\'s what every Air Force aspirant must understand before walking in.',
    category: 'SSB Tips',
    author: 'Sqn Ldr Karan Bhatia',
    read_time: '8 min read',
    published_at: '2024-09-22',
    thumbnail_url: null,
    specialization: 'Air Power & Aerospace',
    content: `Most Air Force aspirants walk into the AFSB expecting an SSB. They've read the guides, practised GTO tasks, done mock PIs. Then they get screened out on Day 1, or they make it through but miss something fundamental that costs them the final recommendation.

The AFSB is a fundamentally different assessment from the Army's SSB. Understanding this difference is not optional.

## The Additional Tests in AFSB

**PABT (Pilot Aptitude Battery Test):** For flying branch aspirants, the PABT is the first filter. It tests spatial awareness, psychomotor coordination, and instrument reading speed. Crucially, you can fail the PABT and still be recommended for ground duties (ATC, Technical, Logistics). But you cannot pass PABT in coaching — it tests native aptitude, not learned skills.

**CPSS (Computerised Pilot Selection System):** For NDA entries to flying branch, this is an updated, computerised version of PABT. Same principle applies: genuine aptitude, not coachable.

## The Different Assessment Philosophy

The Army SSB assesses OLQs in the context of ground combat leadership. The AFSB assesses the same OLQs but in the context of a service where most officers will operate sophisticated equipment, work in small high-pressure teams, and make decisions that have very little room for error.

What this means in practice:

**Technical awareness matters more.** An Air Force officer candidate who cannot demonstrate awareness of aviation technology, defence systems, or scientific concepts will stand out negatively in the PI.

**Composure under cognitive load is assessed more directly.** GTO tasks are designed to create information overload. How you process and prioritise under pressure is visible.

**Precision in communication.** The Air Force values exactness. An Army GTO assessor might overlook ambiguous instructions; an AFSB assessor is likely paying attention to how precisely you brief your team.

## What to Do Differently

If you're preparing for AFSB:
- Study aviation and aeronautics basics (even for non-flying branch aspirants)
- Follow IAF news and understand their operational context
- Practise giving clear, precise verbal instructions
- Work on cognitive speed — comfort with processing multiple inputs quickly
- Prepare for PABT/CPSS with genuine practice, not shortcuts

The Air Force wants officers who think like engineers and lead like commanders. Prepare for both.`,
  },
  {
    id: '9',
    slug: 'naval-leadership-lessons-for-aspirants',
    title: 'What 15 Years in the Navy Taught Me About the OLQs Assessors Actually Want',
    excerpt: 'Officer Like Qualities on paper and in practice are very different things. After 15 years in operational and command roles, here\'s what those 15 traits actually look like in uniform.',
    category: 'Defence News',
    author: 'Lt Cdr Bijay Nair',
    read_time: '6 min read',
    published_at: '2025-01-20',
    thumbnail_url: null,
    specialization: 'Naval / Maritime Strategy',
    content: `I have been on both sides of the SSB. I was once a young aspirant trying to clear NSB Coimbatore. Later, in my service, I interacted with officers at every level — junior, mid-career, and senior — and I observed, very clearly, which OLQs actually separated the excellent officers from the average ones.

Here is what I observed.

## The OLQs That Matter Most in Practice

**Effective Intelligence** — This is not academic intelligence. I've seen officers with engineering degrees from IITs struggle operationally because they couldn't quickly assess a fluid situation and act with incomplete information. The most effective officers I served with could size up a situation within minutes and make a decision that was 80% right immediately, rather than waiting for 100% certainty.

**Responsibility** — On a naval vessel, there is no ambiguity about accountability. The most respected officers I served under took responsibility for their teams' failures without hedging. The least respected ones were always explaining why a failure was someone else's problem. The SSB assessors see this in microcosm during GTO tasks. When things go wrong (and they always do), who do you become?

**Ability to Influence the Group** — This is often misunderstood as "being loud" or "being forceful." The officers who could actually move people were the ones who built genuine credibility, communicated with clarity, and listened before they spoke. I saw this in wardroom meetings, in crisis situations, and in the everyday social dynamics of naval postings.

## What This Means for Your Preparation

When you walk into the SSB, you're not performing for 5 days. You're revealing who you've been building yourself to become.

If you genuinely take responsibility in your daily life, the assessors will see it. If you genuinely listen before speaking, it will show in every GTO interaction. If you've genuinely been developing your ability to make decisions under pressure, the unstable elements of a task won't unsettle you.

The SSB is a window, not a stage. Build the person. The assessment will follow.`,
  },
  {
    id: '6',
    slug: 'gto-tasks-complete-breakdown',
    title: 'GTO Tasks at SSB — A Complete Breakdown of What\'s Actually Assessed',
    excerpt: 'Group Testing Officer tasks are where most aspirants feel they either excel or fail visibly. Understanding what\'s actually being evaluated changes your entire approach.',
    category: 'GTO',
    author: 'Capt Devika Rao',
    read_time: '11 min read',
    published_at: '2024-10-30',
    thumbnail_url: null,
    specialization: 'SSB Prep',
    content: `Group Testing Officer (GTO) tasks span two days and include nine distinct activities. Most aspirants focus intensely on their individual performance in each task. This is exactly wrong.

## The Core Principle

The GTO is assessing group dynamics, not individual performance. Specifically:

**How do you behave when you're not in charge?**
**How do you lead when you are in charge?**
**Does the group do better or worse because of your presence?**

An aspirant who completes every obstacle in Progressive Group Task but ignores struggling teammates will score lower than one who helps others while finishing slightly fewer obstacles.

## The Nine GTO Tasks

### Group Discussion (2 sessions)
Two sessions on different types of topics. Not about winning the argument — about contributing substance and moving the group toward consensus.

### Group Planning Exercise (GPE)
Individual solutions submitted, then group discussion to reach one plan. Read the problem carefully. Your individual solution shows analytical ability; the group discussion shows leadership.

### Progressive Group Task (PGT)
Classic obstacle course in groups. Rules: materials cannot touch the "out of bounds" zones, only certain items can be used. Key mistakes: rushing ahead alone, not explaining plans to the group, ignoring the rules.

### Half Group Task (HGT)
Same as PGT but smaller group (5-6). More visibility. Every person's contribution (or lack of it) is clearly visible.

### Individual Obstacles (IO)
10 obstacles, individual. Physical performance and confidence. Practice before SSB — physical confidence affects psychological confidence.

### Command Task (CT)
You are the commander. You get two "subordinates" from your group. You choose your team, you choose the task, you lead.

**The key:** Choose subordinates you've seen perform well. Choose a task you're confident you can complete. Lead them — don't do it yourself.

### Final Group Task (FGT)
Similar to PGT. The group typically performs much better because you've been together for two days.

## What Separates Recommended Candidates in GTO

Every GTO observer I've spoken to says the same thing: the recommended candidates are the ones whose groups do better because they're present.

They don't dominate. They don't perform. They lead — which means enabling others, making good decisions, and keeping the group's objective in focus.`,
  },
  // ── Richly-formatted articles with MENTOR_NOTE + HIGHLIGHT_QUOTE blocks ──
  {
    id: 'r1',
    slug: 'ppdt-what-assessor-is-really-looking-for',
    title: 'Understanding the PPDT: What the Assessor is Really Looking For',
    excerpt: 'Most aspirants practise PPDT by writing structured stories. The assessor is not reading your story. Here is what they are actually watching.',
    category: 'GTO',
    author: 'Arjun Mehta',
    read_time: '9 min read',
    published_at: '2025-02-10',
    thumbnail_url: null,
    specialization: 'Psychology & PPDT',
    content: `The PPDT lasts under 20 minutes. But in those 20 minutes, the assessors collect more usable data about your group dynamics than in any other single test. Here is what they are actually watching — and what most coaching institutes will never tell you.

## What happens in the room

Thirty seconds of image. Four minutes of writing. Fifteen minutes of group discussion. The sequence seems simple. The assessment within it is not.

When the image goes up, the assessors are not waiting to read your story. They are watching how you look at it. Are you scanning systematically? Are you anxious? Do you write immediately or think first?

[MENTOR_NOTE|My PPDT rough story sketch — the crowd I wrote about in my second attempt]

The story writing phase reveals your natural thought structure. A good assessor can read a candidate's story in 40 seconds and know whether they are thinking clearly or performing clarity.

## The group discussion: what is actually being scored

[HIGHLIGHT_QUOTE|Arjun Mehta, SSB Recommended — 11 SSB Allahabad
The person who talks the most in a PPDT discussion is almost never the person who gets recommended. The person who listens, synthesises, and moves the group forward is.]

When discussion begins, three things are happening simultaneously:

**1. Your story vs. the group.** How do you handle it when your story is rejected or ignored? Do you defend it rigidly, abandon it entirely, or use what is useful from it?

**2. Your listening posture.** Are you waiting to speak or actually processing what others say? The assessors know the difference.

**3. Your contribution to the group outcome.** The task requires a common story. Did you help the group get there? Or did you help yourself look good while the group struggled?

## A framework that actually works

I drew this during my own preparation — a simple map of how PPDT discussion dynamics work.

[MENTOR_NOTE|PPDT discussion dynamics — my hand-drawn framework from 2021 prep]

The core insight: your job in the PPDT is not to win. It is to help the group succeed. Those sound similar. They are fundamentally different orientations.`,
  },
  {
    id: 'r2',
    slug: 'current-affairs-cds-30-day-plan',
    title: 'Current Affairs Strategy for CDS: My 30-Day Plan',
    excerpt: 'Three weeks before CDS II, I had covered almost no current affairs. Here is the exact 30-day schedule I built and how it performed in the PI.',
    category: 'Current Affairs',
    author: 'Priya Nair',
    read_time: '7 min read',
    published_at: '2025-02-20',
    thumbnail_url: null,
    specialization: 'Current Affairs & GK',
    content: `Current affairs is the part of SSB preparation that most people either over-prepare or completely ignore. I was in the second camp until three weeks before my CDS II examination date.

This is the schedule I built. It is not glamorous. It worked.

## The principle: depth over breadth

Most aspirants try to cover everything. Six months of The Hindu, every major international event, every government scheme. This is the wrong approach for the SSB Personal Interview.

The PI assessor is not testing your knowledge. They are testing your ability to think about events — to connect them, to have an opinion about them, to relate them to national security and the armed forces.

You do not need to know 500 events. You need to deeply understand 50.

[MENTOR_NOTE|My handwritten 30-day current affairs weekly schedule — exactly as I used it]

## The categories that matter most

Based on my PI experience and conversations with others who have been through it:

**Defence and national security** (always): procurement, operations, border developments, exercise names, policy changes. This should be 40% of your preparation.

**Geopolitics** (very high): India's relationships with neighbours, major power dynamics, QUAD, SCO, BRICS. Another 25%.

**Domestic governance** (moderate): major schemes, economic policy, infrastructure. 20%.

**Sports and culture** (small but important): at least know the major sporting achievements. 15%.

[HIGHLIGHT_QUOTE|Priya Nair, SSB Recommended — 11 SSB Allahabad (CDS II)
Current affairs is not a subject. It is a habit. Build the habit three months before your SSB, not three weeks.]

## What happened in my PI

The IO asked me about the India-China border situation. I had spent a full week on this one topic. I could speak for 5 minutes without stopping, with genuine understanding of the history, the current flashpoints, and the strategic implications.

He then asked what I thought India should do. I gave an answer. He pushed back. I held my position with evidence, not emotion.

That exchange lasted 12 minutes out of a 45-minute PI. It would not have been possible with surface-level preparation.`,
  },
  {
    id: 'r3',
    slug: 'gto-group-planning-exercise-explained',
    title: 'GTO Series: Group Planning Exercise Explained',
    excerpt: 'The GPE is the GTO task where assessors can most clearly see how you think under constraint and communicate under pressure. Most aspirants misunderstand what is being evaluated.',
    category: 'GTO',
    author: 'Vikram Singh',
    read_time: '10 min read',
    published_at: '2025-03-01',
    thumbnail_url: null,
    specialization: 'SSB Prep',
    content: `The Group Planning Exercise is given to your group as a physical scenario — a map, a situation, limited resources, multiple problems, a time constraint. You must discuss as a group and arrive at a solution.

It sounds like a logistics problem. It is actually a leadership and communication assessment.

## The scenario structure

Every GPE scenario has roughly the same architecture:

1. **A map or sketch of a terrain/area** (rivers, roads, distances, landmarks)
2. **Multiple simultaneous problems** (usually 4-6) that cannot all be solved perfectly
3. **Resources** (vehicles, people, time) that are insufficient for everything
4. **A time constraint** for the discussion itself (usually 15-20 minutes)

The scenario forces trade-offs. There is no perfect solution. The assessors know this.

[MENTOR_NOTE|A GPE scenario map I hand-drew from memory after my SSB — the type of layout you will typically see]

## What is actually being assessed

[HIGHLIGHT_QUOTE|Vikram Singh, Academy Alumnus — 20 SSB Bhopal (TGC)
In GPE, the assessor is watching three things: how clearly you think about trade-offs, how confidently you communicate your reasoning, and whether your group makes a better decision because you were there.]

**Clarity of analysis.** Can you quickly identify which problems are critical vs. secondary?

**Communication quality.** When you propose a solution, is your briefing clear and structured?

**Group leadership.** Do you help the group converge on a decision, or do you add confusion?

## A practical framework for GPE

**First 2 minutes (silent analysis):** Read everything. Prioritise the problems. Identify the single most critical constraint. Do not speak yet.

**Minutes 2-8 (open discussion):** Propose your analysis clearly. Listen to others. Push back if someone is wrong — but with reasons.

**Minutes 8-15 (convergence):** Help the group reach a decision. Say things like: "We seem to agree on A and B. The question is C vs. D. Here's my reasoning for C..."

**Final 2 minutes:** Volunteer to give the group briefing if the GTO asks for one.

[MENTOR_NOTE|My notes on GPE resource allocation trade-offs — written after debrief with a senior]

The GPE is winnable with clear thinking and genuine communication. It is not about having the right answer — it is about thinking well under constraint and helping your group function better.`,
  },
]

// ─── Sessions ─────────────────────────────────────────────────────────────────

export const SEED_SESSIONS = [
  {
    id: '1',
    title: 'PPDT Masterclass — From Storytelling to Group Consensus',
    topic: 'PPDT — Picture Perception and Discussion Test',
    speaker_name: 'Flt Lt Priya Mehta',
    speaker_credentials: 'SSB Recommended, IAF | Cleared 1 AFSB Dehradun on First Attempt',
    scheduled_at: '2025-04-12T10:00:00',
    is_upcoming: true,
  },
  {
    id: '2',
    title: 'Psychology Battery Deep Dive — TAT, WAT, SRT & SDT',
    topic: 'Psychological Tests',
    speaker_name: 'Sub Lt Rohit Verma',
    speaker_credentials: 'SSB Recommended, Indian Navy | Cleared NSB — Visakhapatnam',
    scheduled_at: '2025-04-19T11:00:00',
    is_upcoming: true,
  },
  {
    id: '3',
    title: 'SSB Personal Interview — Authenticity Over Answers',
    topic: 'Personal Interview',
    speaker_name: 'Capt Vikram Singh',
    speaker_credentials: 'SSB Recommended via TGC | Cleared 20 SSB — Bhopal (SCC)',
    scheduled_at: '2025-04-26T10:30:00',
    is_upcoming: true,
  },
]

// ─── [old stories block start - will be removed] ─────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const _BLOCK_TO_REMOVE_START = [
  {
    id: '_unused',
    slug: '_unused',
    title: 'Three Attempts, One Dream — My Journey at NSB Visakhapatnam',
    author_name: 'Sub Lt Rohit Verma',
    author_mentor_id: '3',
    service: 'Navy',
    entry_type: 'CDS',
    board: 'NSB — Visakhapatnam',
    recommended_on: '2020-06-10',
    excerpt: 'Two conference-outs didn\'t break me — they built me. After each failure, I understood myself a little better. Here\'s what changed between my second and third attempt, and why I believe the SSB finds you when you\'re actually ready.',
    content: `I was conferenced out at NSB Visakhapatnam twice before I was finally recommended on my third attempt. I am writing this not as a cautionary tale, but because I genuinely believe that my two failures were the best preparation I could have received.

## First Attempt: I Knew the Material, Not Myself

I was 22. I had studied every resource I could find. I could explain all 15 OLQs, I had practised GTO scenarios, I had done mock PIs with a senior from my college. By every measure I had prepared well.

On Day 5, when they called out the recommended candidates and my name wasn't among them, I felt a confusion more than a grief. I had done everything right.

A week later, talking to someone who had been observed at my board before, I got a piece of feedback that took me months to fully understand: "You were performing. We could tell."

## Second Attempt: I Changed the Wrong Things

For my second attempt, I changed my strategy. Less memorisation, more practice. More GTO drills, better current affairs preparation, more mock interviews. I worked hard and I was confident walking in.

Conference out again.

This time the feedback hit harder because I had clearly worked harder. But something a fellow candidate said during the debrief stuck with me: "I think we were all trying to show them who we wanted to be rather than who we are."

## The Real Work Before the Third Attempt

Between my second and third attempt, I stopped preparing for SSB. I started preparing for life.

I got involved in a community project near my home in Visakhapatnam — helping coordinate relief supplies after local flooding. I didn't do it for the SSB. I did it because it was needed and I could help.

I started therapy. Not because of SSB stress, but because I'd realised I had a lot of suppressed anxiety that was affecting how I showed up in every situation. Working through that changed my baseline energy in rooms, in groups, in conversations.

I read. Not defence books, not current affairs magazines — I read literature. I read Premchand, R.K. Narayan, Dostoevsky. I wanted to understand people, not score points.

## Third Attempt: The Board I Had Already Passed

Walking into NSB Visakhapatnam for the third time, I felt something I'd never felt in the first two: ease. Not the fake calm of someone who has prepared their anxiety away. Genuine ease, because I had stopped trying to pass an assessment and started trying to understand people and situations around me.

In the GTO, I wasn't thinking about OLQs. I was thinking about the problem and my team. In the PI, I wasn't reciting answers. I was having a conversation with an experienced officer about topics I genuinely cared about.

Recommended. Navy.

## What I Want Aspirants to Take From This

Failure at SSB is not a verdict. It is information. It is the board telling you: come back when you've grown a little more.

If you've been conferenced out, sit with the failure honestly. Not to find tactical errors — to find personal ones. What did you notice about yourself in those five days? Where did you perform rather than be?

The board will be there when you're ready. Make sure you're actually ready, not just prepared.`,
  },
  {
    id: 'ss2',
    slug: 'walking-into-history-nda-journey-ananya-nair',
    title: 'Walking Into History — My NDA Journey at 3 SSB Bangalore',
    author_name: 'Lt Ananya Nair',
    author_mentor_id: '5',
    service: 'Army',
    entry_type: 'NDA',
    board: '17 SSB — Bangalore (SCS)',
    recommended_on: '2023-05-20',
    excerpt: 'I was told multiple times that a girl from Kerala having a shot at NDA was a long shot. My second attempt at 3 SSB Bangalore proved that the board doesn\'t ask where you\'re from — only who you are.',
    content: `The Supreme Court opened NDA to women in November 2021. I was 17, in Class 12, preparing for my board exams, when I read the news. I remember thinking: that is exactly what I want to do.

This is the story of the two years between that thought and the day I became a recommended candidate at 3 SSB Bangalore.

## The First Attempt: Learning the Room

My first SSB attempt was in early 2022 — one of the very first batches of women appearing for NDA SSB. There was no template. No one I knew had done this. The coaching classes for women SSB preparation were mostly generic; none of them had experience with what the boards were actually looking for.

I was in a batch of about 30 candidates at 3 SSB Bangalore, of which 4 of us were women. The atmosphere was curious, not hostile. The assessors were professional. But I was conference-out material on Day 4, and I knew it before they told me.

What went wrong: I was trying to be the most prepared person in the room. My stories were structured, my answers were precise, my GTO performance was technically sound. But I was performing a soldier, not being a leader.

## Between Attempts: Finding My Own Leadership Style

The gap between my first and second attempt was fourteen months. I used them well.

I joined the NCC (Air Wing) at my college — partly for the discipline, mostly to be in a genuine leadership context. I led drills, I organised events, I dealt with the politics of working with people who didn't always agree with me. I started understanding that leadership has texture. It's uncomfortable sometimes. It's not about having the right answer; it's about moving your group forward despite not having the right answer.

I also spoke to women who had been through military training — not SSB, but NCC camps, adventure courses, any context where women had operated in traditionally male spaces. They all said a version of the same thing: don't perform masculine authority. Lead from what is actually yours.

## Second Attempt: Walking In as Myself

My second attempt at 3 SSB Bangalore felt different from the moment I arrived. I was calmer — not because I had done more preparation, but because I had decided to stop trying to pass an assessment and start trying to express who I genuinely was.

In the GTO, I led one task and supported in others. I didn't force myself to the front of every situation; I contributed where I actually added value. In the PI, when asked why I wanted to join the Army through NDA, I said what was actually true: that I believed in what the institution stood for, that I wanted to serve in a meaningful way, and that I was willing to work for it.

Recommended. Army.

## For Women Reading This

You will encounter doubt — from family, from people who think this isn't for you, from yourself on the hard days. The doubt is real. What matters is what you do with it.

The SSB board does not assess gender. It assesses whether you have the qualities to lead other human beings in difficult circumstances. If you have genuinely been building those qualities, you will be recognised.

Show up as yourself. The board will do the rest.`,
  },
  {
    id: 'ss3',
    slug: 'conference-out-at-19-how-failure-made-me-ready-arjun-sharma',
    title: 'Conference Out at 19 — How Failure at SSB Made Me Ready to Lead',
    author_name: 'Lt Arjun Sharma',
    author_mentor_id: '1',
    service: 'Army',
    entry_type: 'NDA',
    board: '11 SSB — Allahabad (SCE)',
    recommended_on: '2021-12-15',
    excerpt: 'My first SSB attempt at 19 was technically perfect and completely hollow. I had practised every test, prepared every answer — and the assessors saw straight through it. Here\'s what I learned in the two years before I was finally recommended.',
    content: `I appeared for NDA SSB for the first time at 1 SSB Allahabad when I was 19 years old. I had prepared for eight months. I had practised GTO scenarios, read every book I could find, done hundreds of WAT and TAT practice tests. I walked in confident.

I was conference-out on Day 5.

## The First Attempt: Technically Correct, Humanly Empty

Looking back now, I understand exactly what happened. I had prepared to perform an officer, not to be one. In the GTO tasks, I had practised the "correct" behaviours so many times that I implemented them automatically, without genuine engagement. I organised my group. I gave clear instructions. I completed objectives.

But I wasn't actually there. I was running a script.

In my personal interview, the IO asked me what I would do if a fellow officer made a decision I disagreed with. I gave the textbook answer about the chain of command and respecting authority. He asked a follow-up: "Have you ever actually been in that situation?" I hadn't. The hollowness showed.

## The Two Years Between

I was 19 with my whole NDA eligibility window ahead of me. I had time, and I decided to use it differently.

I stopped preparing for SSB. I started paying attention to my life.

The most important thing I did was join my college student council — not because it looked good, but because it was real leadership in a real context with real consequences. We organised events, managed budgets, dealt with conflicts, and sometimes failed publicly. I learned more about my own leadership instincts from six months on that council than from all my SSB prep combined.

I started reading military history seriously. Not for current affairs questions — because I was genuinely fascinated. I read about the 1971 war, about the Siachen conflict, about counterinsurgency in the northeast. I started understanding what the armed forces actually were, what they asked of their officers, and why someone would choose this life.

I also had an honest conversation with myself about why I wanted to join. The answer when I was 17 was vague — "it seems like a good career" and "I want to serve the country" said without real weight. By 21, the answer was different. I had seen what purposeful service looked like. I wanted that.

## Second Attempt: The Conversation, Not the Performance

At 1 SSB Allahabad for the second time, I was different. Not because I had prepared differently — because I had lived differently.

In the GTO, when things went wrong (they always do), I didn't panic or fall back on practised responses. I actually thought about the problem. I made decisions. Some were wrong; I corrected and moved on. My team responded to that.

In the PI, when the IO asked why I wanted to join the Army, I told him the truth. I talked about what I'd read, what I'd understood, why this specific institution appealed to me. I talked about my failures as well as my achievements, because both were real.

Recommended. Indian Army.

## The One Thing I'd Tell Every Aspirant

The SSB is not an examination you can crack. It is a conversation you can have — but only if you've built something real to talk about.

Prepare for SSB. But more importantly, prepare for life. The board will find you when you're genuinely ready.`,
  },
  // ── duplicate articles removed ──────────────────────────────────────────────
  {
    id: 'r1',
    slug: 'ppdt-what-assessor-is-really-looking-for',
    title: 'Understanding the PPDT: What the Assessor is Really Looking For',
    excerpt: 'Most aspirants practise PPDT by writing structured stories. The assessor is not reading your story. Here is what they are actually watching.',
    category: 'GTO',
    author: 'Arjun Mehta',
    read_time: '9 min read',
    published_at: '2025-02-10',
    thumbnail_url: null,
    specialization: 'Psychology & PPDT',
    content: `The PPDT lasts under 20 minutes. But in those 20 minutes, the assessors collect more usable data about your group dynamics than in any other single test. Here is what they are actually watching — and what most coaching institutes will never tell you.

## What happens in the room

Thirty seconds of image. Four minutes of writing. Fifteen minutes of group discussion. The sequence seems simple. The assessment within it is not.

When the image goes up, the assessors are not waiting to read your story. They are watching how you look at it. Are you scanning systematically? Are you anxious? Do you write immediately or think first?

[MENTOR_NOTE|My PPDT rough story sketch — the crowd I wrote about in my second attempt]

The story writing phase reveals your natural thought structure. A good assessor can read a candidate's story in 40 seconds and know whether they are thinking clearly or performing clarity.

## The group discussion: what is actually being scored

[HIGHLIGHT_QUOTE|Arjun Mehta, SSB Recommended — 11 SSB Allahabad
The person who talks the most in a PPDT discussion is almost never the person who gets recommended. The person who listens, synthesises, and moves the group forward is.]

When discussion begins, three things are happening simultaneously:

**1. Your story vs. the group.** How do you handle it when your story is rejected or ignored? Do you defend it rigidly, abandon it entirely, or use what is useful from it?

**2. Your listening posture.** Are you waiting to speak or actually processing what others say? The assessors know the difference.

**3. Your contribution to the group outcome.** The task requires a common story. Did you help the group get there? Or did you help yourself look good while the group struggled?

## A framework that actually works

I drew this during my own preparation — a simple map of how PPDT discussion dynamics work. The candidates in green zones tend to get recommended. Red zones tend not to.

[MENTOR_NOTE|PPDT discussion dynamics — my hand-drawn framework from 2021 prep]

The core insight: your job in the PPDT is not to win. It is to help the group succeed. Those sound similar. They are fundamentally different orientations.`,
  },
  {
    id: 'r2',
    slug: 'current-affairs-cds-30-day-plan',
    title: 'Current Affairs Strategy for CDS: My 30-Day Plan',
    excerpt: 'Three weeks before CDS II, I had covered almost no current affairs. Here is the exact 30-day schedule I built and how it performed in the PI.',
    category: 'Current Affairs',
    author: 'Priya Nair',
    read_time: '7 min read',
    published_at: '2025-02-20',
    thumbnail_url: null,
    specialization: 'Current Affairs & GK',
    content: `Current affairs is the part of SSB preparation that most people either over-prepare or completely ignore. I was in the second camp until three weeks before my CDS II examination date.

This is the schedule I built. It is not glamorous. It worked.

## The principle: depth over breadth

Most aspirants try to cover everything. Six months of The Hindu, every major international event, every government scheme. This is the wrong approach for the SSB Personal Interview.

The PI assessor is not testing your knowledge. They are testing your ability to think about events — to connect them, to have an opinion about them, to relate them to national security and the armed forces.

You do not need to know 500 events. You need to deeply understand 50.

[MENTOR_NOTE|My handwritten 30-day current affairs weekly schedule — exactly as I used it]

## The categories that matter most

Based on my PI experience and conversations with others who have been through it, the assessors care about:

**Defence and national security** (always): procurement, operations, border developments, exercise names, policy changes. This should be 40% of your preparation.

**Geopolitics** (very high): India's relationships with neighbours, major power dynamics, QUAD, SCO, BRICS. Another 25%.

**Domestic governance** (moderate): major schemes, economic policy, infrastructure. 20%.

**Sports and culture** (small but important): At least know the major sporting achievements. Assessors often use these as ice-breakers. 15%.

## The actual daily schedule

[HIGHLIGHT_QUOTE|Priya Nair, SSB Recommended — 11 SSB Allahabad (CDS II)
Current affairs is not a subject. It is a habit. Build the habit three months before your SSB, not three weeks.]

Week 1-2: Catch up on the previous 6 months using a current affairs monthly compilation (PMF IAS or Vision IAS work well for structure). Focus only on defence, foreign policy, major domestic.

Week 3: Go deeper on the 15-20 events that matter most. Find original news articles, not summaries. Understand the background — why is this event significant? What preceded it? What are its implications?

Week 4: Practice articulating. Pick 10 events and talk about them for 2 minutes each, without notes. Record yourself. Listen back. Fix what sounds rehearsed.

## What happened in my PI

The IO asked me about the India-China border situation. I had spent a full week on this one topic. I could speak for 5 minutes without stopping, with genuine understanding of the history, the current flashpoints, and the strategic implications.

He then asked what I thought India should do. I gave an answer. He pushed back. I held my position with evidence, not emotion.

That exchange lasted 12 minutes out of a 45-minute PI. It would not have been possible with surface-level preparation.`,
  },
  {
    id: 'r3',
    slug: 'gto-group-planning-exercise-explained',
    title: 'GTO Series: Group Planning Exercise Explained',
    excerpt: 'The GPE is the GTO task where the assessors can most clearly see how you think under constraint and communicate under pressure. Most aspirants misunderstand what is being evaluated.',
    category: 'GTO',
    author: 'Vikram Singh',
    read_time: '10 min read',
    published_at: '2025-03-01',
    thumbnail_url: null,
    specialization: 'SSB Prep',
    content: `The Group Planning Exercise is given to your group as a physical scenario — a map, a situation, limited resources, multiple problems, a time constraint. You must discuss as a group and arrive at a solution.

It sounds like a logistics problem. It is actually a leadership and communication assessment.

## The scenario structure

Every GPE scenario has roughly the same architecture, even though the situations differ:

1. **A map or sketch of a terrain/area** (rivers, roads, distances, landmarks)
2. **Multiple simultaneous problems** (usually 4-6) that cannot all be solved perfectly
3. **Resources** (vehicles, people, time) that are insufficient for everything
4. **A time constraint** for the discussion itself (usually 15-20 minutes)

The scenario forces trade-offs. There is no perfect solution. The assessors know this.

[MENTOR_NOTE|A GPE scenario map I hand-drew from memory after my SSB — the type of layout you'll typically see]

## What is actually being assessed

[HIGHLIGHT_QUOTE|Vikram Singh, Academy Alumnus — 20 SSB Bhopal (TGC)
In GPE, the assessor is watching three things: how clearly you think about trade-offs, how confidently you communicate your reasoning, and whether your group makes a better decision because you were there.]

**Clarity of analysis.** Can you quickly identify which problems are critical vs. secondary? Can you reason about distances, time, and resources without getting lost?

**Communication quality.** When you propose a solution, is your briefing clear and structured? Do others understand your reasoning or just your conclusion?

**Group leadership.** Do you help the group converge on a decision, or do you add confusion? The candidate who summarises the group's thinking and proposes a clear path forward is almost always evaluated positively.

## A practical framework for GPE

When the map and scenario are placed in front of you:

**First 2 minutes (silent analysis):** Read everything. Prioritise the problems. Identify the single most critical constraint (usually time or resources). Do not speak yet.

**Minutes 2-8 (open discussion):** Propose your analysis clearly. Listen to others. Be willing to update if someone has better reasoning. Push back if someone is wrong — but with reasons.

**Minutes 8-15 (convergence):** Help the group reach a decision. This is where you earn points. Say things like: "We seem to agree on A and B. The question is C vs. D. Here's my reasoning for C..."

**Final 2 minutes:** Volunteer to give the group briefing if the GTO asks for one.

[MENTOR_NOTE|My notes on GPE resource allocation trade-offs — written after debrief with a senior]

The GPE is winnable with clear thinking and genuine communication. It is not about having the "right" answer — it is about thinking well under constraint and helping your group function better.`,
  },
]

// ─── Success Stories (updated with two required stories) ──────────────────────
export const SEED_SUCCESS_STORIES = [
  {
    id: 'ss-new-1',
    slug: 'three-attempts-one-dream-indian-army',
    title: 'Three Attempts, One Dream: How I Got Recommended for the Indian Army',
    author_name: 'Arjun Mehta',
    author_mentor_id: '1',
    service: 'Army',
    entry_type: 'CDS II',
    board: '11 SSB — Allahabad',
    recommended_on: '2023-09-15',
    excerpt: 'Two conference-outs and one screen-out. Most people would have stopped. The third time I walked into 11 SSB Allahabad, I was not the same person who had walked out the first two times.',
    content: `I first heard about the SSB when I was seventeen. My father had served in the Army — not as an officer, but as a JCO for twenty years. He never pushed me toward it. He let me find my own way there.

I found my way there three times before it worked.

## Attempt One: The Confident Failure

I appeared for CDS II in my final year of college. I was confident. I had read the books, done mock tests, joined a coaching class for three months. I knew the fifteen OLQs by heart. I could define them and give examples.

I was screened out on Day 1.

The screening test — the PPDT and verbal and nonverbal reasoning — was not the problem. I passed it easily. But in the group discussion that followed, something happened: I performed. I used the vocabulary I had practised. I said things I thought an assessor would want to hear. And the assessors, who have seen thousands of candidates, saw through it within minutes.

## Attempt Two: Knowing More, Doing the Same Thing

Eighteen months later, I was back at 11 SSB. This time I had prepared harder. I had done more GTO practice, more mock interviews, more current affairs. I made it to Day 4. Conference out.

This one hurt more than the first. I thought I had fixed the problem. I had only changed the surface.

## The Gap Between Second and Third: Genuine Change

I am not going to tell you I had a spiritual awakening or discovered some SSB secret. What I actually did was simpler and harder than that.

I started working. Not studying — working. I took a job at a small NGO in Allahabad that was running education programmes in rural areas. I was not in charge of anything important. But I was working with real people on real problems, and I had to lead within that — not perform leadership, but actually move things forward.

I also started reading history. Real military history, not SSB-focused summaries. I read about the 1962 war, about the 1971 campaign, about leadership failures and successes in both. I started understanding the institution I wanted to join — not as a prize to win, but as a community of people who had done extraordinary things under extraordinary pressure.

## Third Attempt: The One That Was Different

I walked into 11 SSB Allahabad for the third time in September 2023. The board had not changed. The assessors were different people, but the assessment was the same. What had changed was me.

In the GTO, I stopped thinking about OLQs and started thinking about the task and my team. In the PI, I stopped reciting prepared answers and started having a conversation. When the IO asked hard questions — about failures, about controversial opinions, about what I would do in specific operational situations — I answered from what I actually thought, not from what I believed he wanted to hear.

Recommended.

## What I learned

The SSB is not a test you crack. It is a conversation with people who have spent careers understanding what makes officers effective. They are good at their job. Respect that.

Build yourself. Not your SSB persona. The board will find you when you are genuinely ready.`,
  },
  {
    id: 'ss-new-2',
    slug: 'iit-rejection-to-ima-nda-journey',
    title: 'From IIT Rejection to IMA: My Unexpected Path through NDA',
    author_name: 'Priya Nair',
    author_mentor_id: '5',
    service: 'Army',
    entry_type: 'NDA 148',
    board: '17 SSB — Bangalore (SCS)',
    recommended_on: '2023-05-20',
    excerpt: 'I spent two years preparing for IIT. When I did not make it, I thought my life had failed before it had begun. The SSB gave me something no JEE result ever could have.',
    content: `In the summer of my Class 12 results, I had two pieces of news arrive within the same week. I had scored 94.6% in my board exams. And I had not cleared the JEE Advanced cutoff.

Both facts were true. Only one felt real.

## The Months After Failure

I grew up in a home where IIT was the answer to the question "what happens next." My mother is a doctor. My father is an engineer from NIT. The idea that I would follow a different path was not something any of us had considered.

For about four months, I did nothing useful. I attended a dropper coaching centre with little conviction. I read novels. I went for long walks. I was not depressed exactly — I was lost.

The clarity came from an unexpected direction. My cousin, who had been an NDA cadet and was now at IMA, came home for a short leave. We talked for a long time one evening. Not about NDA, not about SSB — about what it meant to be part of something larger than yourself. About institution. About service.

I took the NDA entrance exam the following month. I had not prepared for it at all. I got through on reasoning and general knowledge alone.

## First SSB Attempt: Bangalore, 2022

17 SSB Bangalore was my first introduction to the SSB process. I was nineteen years old and had no idea what I was walking into.

I was one of several women in a batch that was still adjusting to the idea of women appearing for NDA SSB — the Supreme Court had cleared the way less than a year before my attempt.

I did not get recommended. I was conferenced out on Day 4. But I left Bangalore with something I had not arrived with: a sense of what this institution was actually looking for.

## What Changed in the Year Between Attempts

I finished my dropper year. I did not take JEE again. Instead, I applied for a science undergraduate programme and got in. But more importantly, I spent that year building myself in ways that had nothing to do with SSB.

I joined a trekking club and led a group of twelve people across a high-altitude route in Uttarakhand. I was not in charge of the most experienced people — I was in charge of navigating the logistics and keeping the group together when it was tired and scared. It was the best leadership education I ever received.

I also started writing. A journal, then articles for a small online platform. Writing taught me to think clearly — to have an opinion, to defend it, to know when I was wrong.

## Second Attempt: The Conversation

I returned to 17 SSB Bangalore in May 2023 as a different person. Not a better SSB candidate — a better person. The distinction matters.

The PI was the moment I remember most clearly. The IO asked me why I had not taken JEE again. I told him the truth: because the year I spent finding myself was more valuable than another attempt at an exam that had stopped being the right goal. He did not push back. He listened.

We talked about leadership. About the difference between authority and influence. About what I had learned in Uttarakhand. About what I believed service meant.

Recommended. Indian Army.

## The Thing I Want You to Hear

If you are reading this after a failure — JEE, SSB, or something else — I want you to consider that the failure might be giving you something the success could not have.

The path to IMA through NDA was not the path I planned. It was the path that made me who I needed to become.

Find your Uttarakhand. The board will find you.`,
  },
]

// ─── Testimonials ─────────────────────────────────────────────────────────────

export const SEED_TESTIMONIALS = [
  {
    name: 'Lt Aryan Kapoor',
    board: '11 SSB — Allahabad (SCE)',
    year: 2024,
    quote: 'The mentor I found through SainikPath had cleared the exact same board I was preparing for. That specificity of advice was something no coaching institute could have given me.',
  },
  {
    name: 'Cadet Sneha Menon',
    board: '1 AFSB — Dehradun',
    year: 2023,
    quote: 'I attended three weekend sessions before my AFSB. The insights from actual recommended candidates completely changed how I thought about the process. Recommended on my first attempt.',
  },
  {
    name: 'Lt Rahul Tiwari',
    board: '20 SSB — Bhopal (SCC)',
    year: 2024,
    quote: 'The Knowledge Hub articles are genuinely different from what you find elsewhere — written by people who have actually been through it, not trainers who teach it.',
  },
]
