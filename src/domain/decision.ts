export type BlockerType =
  | 'NEED_INFORMATION'
  | 'FEAR_OF_OUTCOME'
  | 'WAITING_ON_SOMEONE'
  | 'OVERTHINKING';

export interface DecisionInput {
  statement: string;
  blocker: BlockerType | '';
}

export interface SuggestedAction {
  id: string;
  label: string;
  description: string;
}

export type DecisionStatus = 'OPEN' | 'CLOSED';

export interface Decision extends DecisionInput {
  id: string;
  status: DecisionStatus;
  suggestedAction: SuggestedAction | null;
}


