import type { TestCase } from '@/lib/types';
import { hiddenTestsStage1 } from './hidden-tests-stage1';
import { hiddenTestsStage2a } from './hidden-tests-stage2a';
import { hiddenTestsStage2b } from './hidden-tests-stage2b';
import { hiddenTestsStage3a } from './hidden-tests-stage3a';
import { hiddenTestsStage3b } from './hidden-tests-stage3b';
import { hiddenTestsStage4a } from './hidden-tests-stage4a';
import { hiddenTestsStage4b } from './hidden-tests-stage4b';
import { hiddenTestsStage5a } from './hidden-tests-stage5a';
import { hiddenTestsStage5b } from './hidden-tests-stage5b';
import { hiddenTestsStage6a } from './hidden-tests-stage6a';
import { hiddenTestsStage6b } from './hidden-tests-stage6b';
import { hiddenTestsStage7 } from './hidden-tests-stage7';
import { hiddenTestsExp1 } from './hidden-tests-exp1';
import { hiddenTestsExp2 } from './hidden-tests-exp2';
import { hiddenTestsExp3 } from './hidden-tests-exp3';

export const hiddenTestsBank: Record<string, TestCase[]> = {
  ...hiddenTestsStage1,
  ...hiddenTestsStage2a,
  ...hiddenTestsStage2b,
  ...hiddenTestsStage3a,
  ...hiddenTestsStage3b,
  ...hiddenTestsStage4a,
  ...hiddenTestsStage4b,
  ...hiddenTestsStage5a,
  ...hiddenTestsStage5b,
  ...hiddenTestsStage6a,
  ...hiddenTestsStage6b,
  ...hiddenTestsStage7,
  ...hiddenTestsExp1,
  ...hiddenTestsExp2,
  ...hiddenTestsExp3,
};
