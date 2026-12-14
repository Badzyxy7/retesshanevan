export type Certificate = {
  id: string
  title: string
  issuer: string
  // Shown under the title
  date: string
  detail: string
  // Preview image and the full file, both in public/certificates/
  image: string
  file: string
  alt: string
}

export type Achievement = {
  title: string
  detail?: string
}

export type AchievementGroup = {
  category: string
  // Leave empty to show "More coming soon". Add { title, detail } objects to fill it.
  items: Achievement[]
}

export const certifications = {
  title: ['Proof of', 'learning'],
  intro:
    'The courses I have completed and the recognition I have earned so far. I keep adding to this list as I learn.',
  certificates: [
    {
      id: 'aws-academy-cloud-foundations',
      title: 'AWS Academy Cloud Foundations',
      issuer: 'AWS Academy',
      date: 'December 13, 2026',
      detail: 'AWS Academy Graduate training badge for completing 20 hours of Cloud Foundations training.',
      image: '/certificates/aws-academy-cloud-foundations.jpg',
      file: '/certificates/aws-academy-cloud-foundations.pdf',
      alt: 'AWS Academy Graduate Cloud Foundations training badge certificate for Shane Van Retes, dated December 13, 2026',
    },
    {
      id: 'sap-s4hana-global-bike-ii',
      title: 'Intro to SAP S/4HANA using Global Bike – Part II',
      issuer: 'SAP University Alliances',
      date: 'July 28 – December 12, 2025',
      detail: 'Certificate of Participation for the course conducted by STI College, Philippines.',
      image: '/certificates/sap-s4hana-global-bike-ii.jpg',
      file: '/certificates/sap-s4hana-global-bike-ii.pdf',
      alt: 'SAP S/4HANA Global Bike Part II certificate of participation for Shane Van Retes',
    },
    {
      id: 'java-fundamentals',
      title: 'Java Fundamentals',
      issuer: 'Oracle Academy',
      date: 'June 19, 2024',
      detail: 'Award of Course Completion, for satisfactory completion of all coursework.',
      image: '/certificates/java-fundamentals.jpg',
      file: '/certificates/java-fundamentals.pdf',
      alt: 'Oracle Academy Award of Course Completion for Java Fundamentals, presented to Shane Van Retes on June 19, 2024',
    },
  ] as Certificate[],
  achievementsTitle: 'Academic achievements',
  achievementsIntro:
    'Awards, trainings, seminars and recognitions. More are on the way.',
  achievements: [
    { category: 'Awards', items: [] },
    { category: 'Trainings', items: [] },
    { category: 'Seminars & workshops', items: [] },
    { category: 'Academic recognitions', items: [] },
  ] as AchievementGroup[],
}
