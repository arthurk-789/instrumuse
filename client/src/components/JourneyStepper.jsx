const stages = [
  { id: 'discover', label: 'Discover' },
  { id: 'choose', label: 'Choose' },
  { id: 'get-started', label: 'Get Started' },
  { id: 'learn', label: 'Learn' },
  { id: 'progress', label: 'Progress' },
];

const statusLabels = {
  completed: 'Completed',
  current: 'You are here',
  available: 'Ready to explore',
  upcoming: 'Upcoming',
};

function JourneyStepper({ currentStage = 'discover', completedStages = [], availableStages = [], onStageSelect }) {
  const currentIndex = stages.findIndex((stage) => stage.id === currentStage);

  function getStatus(id) {
    // A completed stage can remain the current page while its confirmation is shown.
    if (completedStages.includes(id)) return 'completed';
    if (id === currentStage) return 'current';
    if (availableStages.includes(id)) return 'available';
    return 'upcoming';
  }

  function renderStages() {
    return stages.map((stage, index) => {
      const status = getStatus(stage.id);
      const canNavigate = (status === 'completed' || status === 'available') && onStageSelect;
      const content = (
        <>
          <span className="journey-stepper__marker" aria-hidden="true">
            {status === 'completed' ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 4 4L19 6" />
              </svg>
            ) : index + 1}
          </span>
          <span className="journey-stepper__copy">
            <span className="journey-stepper__label">{stage.label}</span>
            <span className="journey-stepper__status">{statusLabels[status]}</span>
          </span>
        </>
      );

      return (
        <li className={`journey-stepper__item is-${status}`} key={stage.id}>
          {canNavigate ? (
            <button className="journey-stepper__step" type="button" aria-current={stage.id === currentStage ? 'step' : undefined} onClick={() => onStageSelect(stage.id)}>
              {content}
            </button>
          ) : (
            <span className="journey-stepper__step" aria-current={stage.id === currentStage ? 'step' : undefined} aria-disabled={status === 'upcoming' ? true : undefined}>
              {content}
            </span>
          )}
          {index < stages.length - 1 && <span className="journey-stepper__connector" aria-hidden="true" />}
        </li>
      );
    });
  }

  return (
    <nav className="journey-stepper" aria-label="Your musical journey">
      <ol className="journey-stepper__desktop">{renderStages()}</ol>

      <details className="journey-stepper__mobile" key={currentStage}>
        <summary className="journey-stepper__summary">
          <span className="journey-stepper__overview">
            <span className="journey-stepper__position">Step {currentIndex + 1} of {stages.length}</span>
            <span className="journey-stepper__title">{stages[currentIndex].label}</span>
          </span>
          <span className="journey-stepper__toggle">Your journey <span aria-hidden="true">⌄</span></span>
          <span className="journey-stepper__track" role="progressbar" aria-label="Journey progress" aria-valuemin={0} aria-valuemax={stages.length} aria-valuenow={currentIndex + 1} aria-valuetext={`Step ${currentIndex + 1} of ${stages.length}: ${stages[currentIndex].label}`}>
            {stages.map((stage) => <span className={`journey-stepper__segment is-${getStatus(stage.id)}`} key={stage.id} />)}
          </span>
        </summary>
        <ol className="journey-stepper__mobile-list">{renderStages()}</ol>
      </details>
    </nav>
  );
}

export default JourneyStepper;
