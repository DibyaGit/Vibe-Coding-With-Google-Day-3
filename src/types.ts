export interface SkillFile {
  name: string;
  path: string;
  content: string;
  type: 'markdown' | 'python' | 'json';
}

export interface TestCase {
  name: string;
  input: string;
  expectedTools: string[];
  expectedOutput: string;
}

export interface AgentSkill {
  id: string; // e.g. personal-finance-auditor
  name: string; // kebab-case
  gerund: string; // e.g. auditing-finances
  title: string; // human-readable e.g. Personal Finance Auditor
  description: string; // under 1024 characters routing description
  iconName: string; // lucide icon name
  directory: string; // snake_case directory e.g. personal_finance_auditor
  files: SkillFile[];
  positiveTriggers: string[];
  negativeTriggers: string[];
  testCases: TestCase[];
}

export interface TerminalLog {
  id: string;
  timestamp: string;
  type: 'system' | 'router' | 'script' | 'output' | 'error' | 'success';
  message: string;
}
