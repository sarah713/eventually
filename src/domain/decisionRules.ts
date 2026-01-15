import type { BlockerType, SuggestedAction } from './decision';

export function getSuggestedAction(blocker: BlockerType): SuggestedAction {
  switch (blocker) {
    case 'NEED_INFORMATION':
      return {
        id: 'need-information',
        label: 'Identify one missing fact',
        description:
          'Write down the single most important fact you’re missing and one concrete source (person, document, or search) you will use to get it.',
      };
    case 'FEAR_OF_OUTCOME':
      return {
        id: 'fear-of-outcome',
        label: 'Define worst case and mitigation',
        description:
          'Describe the realistic worst-case outcome, then list one specific step you would take to mitigate or recover from it.',
      };
    case 'WAITING_ON_SOMEONE':
      return {
        id: 'waiting-on-someone',
        label: 'Send a focused follow-up',
        description:
          'Draft a short follow-up message that clarifies what you need, by when, and what decision is blocked without their response.',
      };
    case 'OVERTHINKING':
      return {
        id: 'overthinking',
        label: 'Time-box the decision',
        description:
          'Set a clear decision deadline (date and time) and choose the simplest option you won’t regret at that point.',
      };
    default: {
      const _exhaustiveCheck: never = blocker;
      return _exhaustiveCheck;
    }
  }
}


