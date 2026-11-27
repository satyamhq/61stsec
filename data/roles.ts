// ============================================================
// 61st Sec — Careers / Open Roles Data
// ============================================================

export interface RoleEntry {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  isOpen: boolean;
}

export const ROLES: RoleEntry[] = [
  {
    id: 'general-application',
    title: 'No open roles right now — send a general application',
    department: 'All Teams',
    location: '[[COUNTRY]]',
    type: 'General Application',
    description:
      'We are gearing up for the first batch. If you build things that belong in the 61st second, drop us a note.',
    isOpen: false,
  },
];
