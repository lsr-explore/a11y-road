import {
  ClipboardCheck,
  CodeXml,
  LayoutTemplate,
  List,
  Map,
  MessageSquare,
  ScanSearch,
  Users,
} from 'lucide-react';
import type { TutorialPhaseId } from './tutorial-navigation';

export const roleIcons = {
  product: Map,
  ux: LayoutTemplate,
  development: CodeXml,
  testing: ClipboardCheck,
};

export const phaseIcons = {
  foundation: Users,
  ideation: roleIcons.product,
  design: roleIcons.ux,
  implementation: roleIcons.development,
  'automated-testing': ScanSearch,
  'manual-testing': roleIcons.testing,
  feedback: MessageSquare,
  summary: List,
} satisfies Record<TutorialPhaseId | 'summary', typeof Users>;

export const learningIconClass = 'mt-0.5 size-5 shrink-0 text-teal-800 dark:text-teal-200';
