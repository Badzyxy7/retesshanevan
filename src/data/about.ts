export type Stat = {
  icon: 'graduation' | 'layers'
  label: string
  lines: string[]
}

// x and y are percentages of the photo's width and height.
// The line points at that spot, and the label sits outside it on the given side.
export type Callout = {
  label: string
  x: number
  y: number
  side: 'left' | 'right'
}

export const about = {
  headline: ['I build things that work.', 'I design things that stay.'],
  giantWord: 'CRAFT.',
  paragraphs: [
    'I’m Shane Van Retes, a web developer and graphic designer. I build websites, mobile apps and desktop software, then design the visuals that go with them.',
    'My work ranges from a sign language learning and safety system for a school for the deaf, to an equipment borrowing system for a barangay, to a website for a concrete company.',
    'Before anything ships, I test it and hunt for bugs, so the people using it never have to. Away from the code, I shoot and edit videos.',
  ],
  closing: 'If people can’t use it, it isn’t finished.',
  stats: [
    {
      icon: 'graduation',
      label: 'Education',
      lines: ['Bachelor of Science in Information Technology', '2023-2027'],
    },
    {
      icon: 'layers',
      label: 'What I do',
      lines: [
        'Web & mobile development',
        'Graphic design',
        'QA & RFID integration',
      ],
    },
  ] as Stat[],
  callouts: [
    { label: 'Web development', x: 30, y: 30, side: 'left' },
    { label: 'Graphic design', x: 70, y: 42, side: 'right' },
    { label: 'QA testing', x: 26, y: 66, side: 'left' },
    { label: 'RFID integration', x: 74, y: 76, side: 'right' },
  ] as Callout[],

  // Career objective and Work Immersion goals
  objective: {
    label: 'Career objective',
    heading: 'Where I’m headed',
    text: 'I want to become a web developer who builds systems people can actually use. I’m a fourth-year BSIT student with hands-on experience in web, mobile and database-driven systems, and I’m looking for an internship where I can apply what I know, learn how a real company works, and grow into a professional developer.',
  },
  immersion: {
    label: 'Work Immersion goals',
    heading: 'What I want from my internship',
    goals: [
      'Learn how real company systems are planned, built and used every day.',
      'Build professional habits: responsibility, teamwork, communication and time management.',
      'Use my QA and bug-hunting skills on real projects.',
      'Take on web or system development tasks and learn modern tools from experienced teams.',
    ],
  },

  // Reflection (250 to 300 words)
  reflection: {
    label: 'Reflection',
    question:
      'How has preparing for Work Immersion helped me understand my career goals and future professional responsibilities?',
    paragraphs: [
      'Preparing for Work Immersion made me realize what I really want to do in the near future. Researching three companies, Staff Domain, AAI Worldwide Logistics and Globe Telecom, pushed me to look past the company names and ask what I actually want from my first experience of work. I want to become a web developer, and I want to be in a place where I can keep learning and building.',
      'It also taught me a hard lesson: I can\'t simply pick and decide where I will work. Globe fits my goals best, but AAI is closer and more comfortable, and in the end where I land will depend on the company and the opportunities available to me. Knowing this, I am applying to more than one place and I am ready to make the most of wherever I am accepted.',
      'I also understand better what my responsibilities will be as a professional. I have to stay active in everything I am given, manage my time well, and adapt to new things, such as new tools, new people and new ways of working. These are not only school habits anymore. They are what a workplace will expect from me every day.',
      'I still need to improve my communication, especially public speaking. I know how to communicate with my workmates, but speaking in front of a group is something I want to get better at.',
      'Most of all, being this close to the real world changed how I feel. It made me think that here we are and there is no going back. That feeling is making me mature enough to face the real world sooner, and I am ready to take my first step.',
    ],
  },
}