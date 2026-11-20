export type Criterion =
  | 'Company Profile'
  | 'Industry Type'
  | 'Reputation'
  | 'Learning Opportunities'
  | 'Accessibility / Location'
  | 'Career Growth'

// The six evaluation criteria, in table order
export const criteria: { name: Criterion; hint: string }[] = [
  { name: 'Company Profile', hint: 'Age, size and background' },
  { name: 'Industry Type', hint: 'How close the field is to my goal' },
  { name: 'Reputation', hint: 'What people say about the company' },
  { name: 'Learning Opportunities', hint: 'What an intern can learn there' },
  { name: 'Accessibility / Location', hint: 'Commute from home' },
  { name: 'Career Growth', hint: 'Where the company can take me' },
]

export type Score = { score: number; note: string }

export type Company = {
  id: string
  name: string
  industry: string
  // One line shown on the closed card
  summary: string
  background: string
  learning: string
  advantages: string
  disadvantages: string
  location: string
  // One entry per criterion, same order as `criteria`. Scores are 1 to 5.
  scores: Score[]
  // 'pick' = my final choice, 'top' = highest score
  badge?: 'pick' | 'top'
}

export const companies: Company[] = [
  {
    id: 'staff-domain',
    name: 'Staff Domain Inc.',
    industry: 'Business Process Outsourcing (BPO)',
    summary:
      'Paid IT and QA roles with foreign clients, but the longest commute and little web development.',
    background:
      'Established in 2018. An offshore outsourcing company with offices in the Philippines, South Africa and India, serving clients in the UK, US and Australia. Based in Ortigas Center, Pasig City, with about 450 employees (estimate).',
    learning:
      'IT-related jobs such as service desk and quality assurance. I could learn real support work and how to work with foreign clients. A web development task for interns is to be confirmed.',
    advantages:
      'Global clients, good employee feedback and paid internships.',
    disadvantages:
      'The longest commute of the three, and the work leans more toward outsourcing than web development.',
    location: 'Ortigas, about 30 minutes from home',
    scores: [
      { score: 3, note: 'Young (2018), mid-size' },
      { score: 3, note: 'Outsourcing (BPO)' },
      { score: 4, note: 'Good employee feedback' },
      { score: 3, note: 'IT support and QA roles' },
      { score: 2, note: 'Ortigas, about 30 min' },
      { score: 3, note: 'Possible' },
    ],
  },
  {
    id: 'aai',
    name: 'AAI Worldwide Logistics Inc.',
    industry: 'Logistics',
    summary:
      'Closest to home and a stable company, with real ERP systems to learn from.',
    background:
      'Formerly Airlift Asia, Inc., founded in the early 1980s. A Filipino-owned company under the AAI Group of Companies, certified under ISO 9001 and ISO 14001, with its Sucat office in Muntinlupa. Services include air and ocean freight, customs brokerage, warehousing and distribution.',
    learning:
      'AAI runs large digital systems. In 2017 it rolled out an ERP system across seven operating units, so I could learn how real company systems work. A web development role for interns is to be confirmed.',
    advantages:
      'A stable, well-known company. It is very near my home, travel costs less, and I know someone there who can help me feel comfortable.',
    disadvantages:
      'It is not a tech company, so web development work may be limited.',
    location: 'Sucat, about 5 minutes from home',
    scores: [
      { score: 4, note: 'Long-running, Filipino-owned' },
      { score: 3, note: 'Logistics' },
      { score: 4, note: 'ISO-certified' },
      { score: 3, note: 'Company systems (ERP)' },
      { score: 5, note: 'Sucat, about 5 min' },
      { score: 3, note: 'Possible (to be confirmed)' },
    ],
    badge: 'pick',
  },
  {
    id: 'globe',
    name: 'Globe Telecom',
    industry: 'Telecommunications and Technology',
    summary:
      'The strongest tech company and career path, but also the most competitive.',
    background:
      'One of the leading telecom companies in the Philippines, with offices in Taguig City. It runs student programs such as a summer internship and on-the-job training.',
    learning:
      'IT-related internships in cloud, quality assurance and network roles. I could learn modern tools and work with big technology teams. A web development role is to be confirmed.',
    advantages:
      'A big technology company with a strong name. Some internships mention a stipend and a path to full-time work.',
    disadvantages:
      'Competition is high, and many internship posts are not web development. The commute is longer than AAI.',
    location: 'Taguig, 15 to 20 minutes by jeepney',
    scores: [
      { score: 5, note: 'Large, well known' },
      { score: 5, note: 'Telecom and technology' },
      { score: 4, note: 'Leading telecom' },
      { score: 4, note: 'Student programs, IT interns' },
      { score: 4, note: 'Taguig, 15 to 20 min' },
      { score: 5, note: 'Path to full-time' },
    ],
    badge: 'top',
  },
]

export const total = (c: Company) => c.scores.reduce((a, s) => a + s.score, 0)

export const hte = {
  title: ['Where I’ll', 'train'],
  intro:
    'For my Work Immersion I evaluated three companies on six criteria, scoring each from 1 (lowest) to 5 (highest). I used public information, so anything I could not confirm is marked “to be confirmed.”',
  maxScore: criteria.length * 5,
  recommendation: {
    heading: 'Final recommendation',
    best: 'Globe Telecom is the best match for my career goals. It is a technology company with IT internships, and it scored highest.',
    choice:
      'My final choice for Work Immersion is AAI Worldwide Logistics Inc. The commute is only 5 minutes, it costs less, and I know someone there, so I can feel comfortable and focus on learning. I will still apply to Globe as my other choice.',
    questions: [
      {
        q: 'Which company best matches my career goals?',
        a: 'Globe Telecom. It is a technology company with IT internships.',
      },
      {
        q: 'What skills can I develop?',
        a: 'At Staff Domain, IT support and working with foreign clients. At AAI, how company systems work and how to be professional at work. At Globe, modern tools and teamwork in technology.',
      },
      {
        q: 'Which has the best learning environment?',
        a: 'Globe Telecom, because of its student programs and IT roles.',
      },
      {
        q: 'Which would I most likely choose, and why?',
        a: 'AAI. Its low travel time and cost let me focus on learning.',
      },
      {
        q: 'How will this HTE prepare me for my future career?',
        a: 'At AAI, I can learn how a real company uses systems, how teams work together and how to be responsible at work. These skills will help me become a web developer.',
      },
    ],
  },
  sources: [
    {
      company: 'Staff Domain',
      items:
        'Great Place to Work PH (greatplacetowork.com.ph); Revelio Labs (reveliolabs.com); JobStreet PH (ph.jobstreet.com)',
    },
    {
      company: 'AAI',
      items:
        'Wikipedia, AAI Group of Companies; Ramco Systems news release, July 25, 2017 (ramco.com); Bossjob PH (bossjob.ph)',
    },
    {
      company: 'Globe',
      items: 'Prosple internship listings; Globe newsroom (globe.com.ph)',
    },
  ],
}