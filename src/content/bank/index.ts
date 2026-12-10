import type { Problem } from '@/lib/types';
import { stage1Problems } from './stage1';
import { stage2aProblems } from './stage2a';
import { stage2bProblems } from './stage2b';
import { stage3aProblems } from './stage3a';
import { stage3bProblems } from './stage3b';
import { stage4aProblems } from './stage4a';
import { stage4bProblems } from './stage4b';
import { stage5aProblems } from './stage5a';
import { stage5bProblems } from './stage5b';
import { stage6aProblems } from './stage6a';
import { stage6bProblems } from './stage6b';
import { stage7Problems } from './stage7';
import { expansion1Problems } from './expansion1';
import { expansion2Problems } from './expansion2';
import { expansion3Problems } from './expansion3';

export const expandedBankProblems: Problem[] = [
  ...stage1Problems,
  ...stage2aProblems,
  ...stage2bProblems,
  ...stage3aProblems,
  ...stage3bProblems,
  ...stage4aProblems,
  ...stage4bProblems,
  ...stage5aProblems,
  ...stage5bProblems,
  ...stage6aProblems,
  ...stage6bProblems,
  ...stage7Problems,
  ...expansion1Problems,
  ...expansion2Problems,
  ...expansion3Problems,
];
