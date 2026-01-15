import { useState } from 'react';
import type { BlockerType, DecisionInput } from '../../domain/decision';
import { getSuggestedAction } from '../../domain/decisionRules';
import { PageShell } from '../layout/PageShell';

type Step = 1 | 2 | 3 | 4 | 5;

const BLOCKER_OPTIONS: { value: BlockerType; label: string; description: string }[] = [
  {
    value: 'NEED_INFORMATION',
    label: 'I need more information',
    description: 'I’m missing key facts or clarity.',
  },
  {
    value: 'FEAR_OF_OUTCOME',
    label: 'I’m afraid of the outcome',
    description: 'I’m worried about what might happen.',
  },
  {
    value: 'WAITING_ON_SOMEONE',
    label: 'I’m waiting on someone',
    description: 'My decision depends on someone else.',
  },
  {
    value: 'OVERTHINKING',
    label: 'I’m overthinking it',
    description: 'I’m stuck analyzing options and tradeoffs.',
  },
];

export function DecisionFlow() {
  const [step, setStep] = useState<Step>(1);
  const [input, setInput] = useState<DecisionInput>({ statement: '', blocker: '' });
  const [notes, setNotes] = useState('');
  const [isClosed, setIsClosed] = useState(false);

  const canGoNextFromStep1 = input.statement.trim().length > 0;
  const canGoNextFromStep2 = input.blocker !== '';

  const suggestedAction =
    input.blocker && !isClosed ? getSuggestedAction(input.blocker as BlockerType) : null;

  const handleReset = () => {
    setStep(1);
    setInput({ statement: '', blocker: '' });
    setNotes('');
    setIsClosed(false);
  };

  const renderControls = () => {
    const canGoBack = step > 1 && step < 5;
    const showNext =
      (step === 1 && canGoNextFromStep1) ||
      (step === 2 && canGoNextFromStep2) ||
      step === 3 ||
      step === 4;

    return (
      <div className="flow-controls">
        {canGoBack && (
          <button type="button" className="btn btn-secondary" onClick={() => setStep((s) => (s - 1) as Step)}>
            Back
          </button>
        )}
        {showNext && step < 5 && (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setStep((s) => (s + 1) as Step)}
          >
            Next
          </button>
        )}
        {step === 5 && (
          <button type="button" className="btn btn-primary" onClick={handleReset}>
            Start another decision
          </button>
        )}
      </div>
    );
  };

  const stepIndicator = (
    <p className="step-indicator">
      Step {step} of 5
    </p>
  );

  let title = 'Clarify your stuck decision';
  let subtitle =
    'A short guided flow to move one real decision closer to done. No accounts, no storage — just a structured conversation.';

  if (step === 2) {
    title = 'Name what is actually blocking you';
    subtitle = 'Most “stuck” decisions are stuck for one main reason. Pick the one that feels truest.';
  } else if (step === 3) {
    title = 'Your focused next move';
    subtitle = 'Based on your blocker, here’s one concrete action to move forward.';
  } else if (step === 4) {
    title = 'Capture your own notes';
    subtitle = 'Write what you will actually do next, in your own words.';
  } else if (step === 5) {
    title = isClosed ? 'Decision closed (for now)' : 'Check in with your decision';
    subtitle = 'Decisions are rarely final, but you can decide what “closed enough” looks like today.';
  }

  return (
    <PageShell title={title} subtitle={subtitle}>
      {stepIndicator}

      {step === 1 && (
        <div className="step step-1">
          <label className="field">
            <span className="field-label">What decision are you stuck on?</span>
            <span className="field-hint">
              One sentence is enough. For example: “Should I accept the offer from Company A?”
            </span>
            <textarea
              value={input.statement}
              onChange={(e) => setInput((prev) => ({ ...prev, statement: e.target.value }))}
              rows={3}
              className="field-input"
              placeholder="Describe the decision in plain language..."
            />
          </label>
        </div>
      )}

      {step === 2 && (
        <div className="step step-2">
          <fieldset className="field">
            <legend className="field-label">What’s the primary blocker?</legend>
            <span className="field-hint">Pick the option that feels most accurate right now.</span>
            <div className="blocker-options">
              {BLOCKER_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  className={
                    'blocker-option' +
                    (input.blocker === option.value ? ' blocker-option--selected' : '')
                  }
                  onClick={() => setInput((prev) => ({ ...prev, blocker: option.value }))}
                >
                  <span className="blocker-label">{option.label}</span>
                  <span className="blocker-description">{option.description}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      {step === 3 && (
        <div className="step step-3">
          {suggestedAction ? (
            <div className="suggestion">
              <h3 className="suggestion-title">{suggestedAction.label}</h3>
              <p className="suggestion-body">{suggestedAction.description}</p>
            </div>
          ) : (
            <p className="muted">
              Choose a blocker in the previous step to see a suggested next action.
            </p>
          )}
        </div>
      )}

      {step === 4 && (
        <div className="step step-4">
          <label className="field">
            <span className="field-label">In your own words: what will you do next?</span>
            <span className="field-hint">
              Turn the suggestion into a concrete action you would recognize on your to-do list.
            </span>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="field-input"
              placeholder="For example: “Tomorrow at 10am I’ll email Alex to ask for salary range and growth path details.”"
            />
          </label>
        </div>
      )}

      {step === 5 && (
        <div className="step step-5">
          <div className="summary">
            <h3 className="summary-title">Quick recap</h3>
            <dl className="summary-list">
              <div className="summary-row">
                <dt>Decision</dt>
                <dd>{input.statement || 'Not provided'}</dd>
              </div>
              <div className="summary-row">
                <dt>Main blocker</dt>
                <dd>
                  {input.blocker
                    ? BLOCKER_OPTIONS.find((b) => b.value === input.blocker)?.label
                    : 'Not selected'}
                </dd>
              </div>
              <div className="summary-row">
                <dt>Suggested action</dt>
                <dd>{suggestedAction ? suggestedAction.label : 'Not available'}</dd>
              </div>
              <div className="summary-row">
                <dt>Your next step</dt>
                <dd>{notes || 'Not captured'}</dd>
              </div>
            </dl>
          </div>

          <div className="closure">
            <p className="field-label">For now, is this decision closed enough?</p>
            <div className="closure-actions">
              <button
                type="button"
                className={
                  'btn ' + (isClosed ? 'btn-primary' : 'btn-secondary-outline')
                }
                onClick={() => setIsClosed(true)}
              >
                Yes, I’m calling it closed for now
              </button>
              <button
                type="button"
                className={
                  'btn ' + (!isClosed ? 'btn-secondary' : 'btn-secondary-outline')
                }
                onClick={() => setIsClosed(false)}
              >
                Not yet — still open
              </button>
            </div>
          </div>
        </div>
      )}

      {renderControls()}
    </PageShell>
  );
}


