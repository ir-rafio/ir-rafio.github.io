export type Language = {
  name: string;
  proficiency: string;
  tests?: { name: string; result: string; date: string }[];
};

export const languages: Language[] = [
  {
    name: 'Bangla',
    proficiency: 'Native or bilingual proficiency',
  },
  {
    name: 'English',
    proficiency: 'Full professional proficiency',
    tests: [
      { name: 'IELTS Academic', result: 'Overall band 8.0', date: 'Nov 2026' },
    ],
  },
];
