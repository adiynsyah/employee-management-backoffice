import { Employee, EMPLOYEE_GROUPS, EMPLOYEE_STATUSES, EmployeeGroup } from './employee.model';

const FIRST_NAMES = [
  'Ayu',
  'Bagas',
  'Citra',
  'Dimas',
  'Eka',
  'Farhan',
  'Gita',
  'Hendra',
  'Intan',
  'Joko',
  'Kirana',
  'Lukman',
];
const LAST_NAMES = [
  'Pratama',
  'Wijaya',
  'Lestari',
  'Santoso',
  'Nugroho',
  'Maharani',
  'Saputra',
  'Hidayat',
  'Permata',
  'Siregar',
];
const EMPLOYEE_COUNT = FIRST_NAMES.length * LAST_NAMES.length;

/** Prima terhadap 120, jadi setiap nama muncul tepat sekali tetapi urutannya terlihat acak. */
const SHUFFLE_STEP = 47;

const DESCRIPTIONS: Record<EmployeeGroup, string> = {
  Engineering: 'Builds and maintains the internal web applications.',
  Product: 'Plans the roadmap and writes the feature briefs.',
  Design: 'Designs the screens and keeps the design system tidy.',
  Finance: 'Prepares the monthly reports and checks expenses.',
  'Human Resources': 'Handles hiring and onboarding for the Jakarta office.',
  Legal: 'Reviews vendor contracts and company policies.',
  Marketing: 'Runs the regional campaigns and events.',
  Operations: 'Coordinates the warehouse and delivery schedule.',
  Sales: 'Looks after the key accounts in West Java.',
  'Customer Support': 'Answers customer questions by chat and phone.',
};

/** 120 employee dari 12 nama depan x 10 nama belakang. Hasilnya selalu sama. */
export function createSeedEmployees(): Employee[] {
  return Array.from({ length: EMPLOYEE_COUNT }, (_, index) =>
    createEmployee((index * SHUFFLE_STEP) % EMPLOYEE_COUNT),
  );
}

function createEmployee(id: number): Employee {
  const first = Math.floor(id / LAST_NAMES.length);
  const last = id % LAST_NAMES.length;
  const username = `${FIRST_NAMES[first]}.${LAST_NAMES[last]}`.toLowerCase();
  const group = EMPLOYEE_GROUPS[(first + last * 4 + 4) % EMPLOYEE_GROUPS.length];

  return {
    username,
    firstName: FIRST_NAMES[first],
    lastName: LAST_NAMES[last],
    email: `${username}@example.com`,
    birthDate: new Date(1995 - (id % 25), (id * 5 + 7) % 12, 17 - (id % 17)).toISOString(),
    basicSalary: 5_000_000 + ((id * 41 + first * first + 93) % EMPLOYEE_COUNT) * 125_000,
    status:
      EMPLOYEE_STATUSES[
        (first + Math.floor(last / 2) + Math.floor(first / 4)) % EMPLOYEE_STATUSES.length
      ],
    group,
    description: DESCRIPTIONS[group],
  };
}
