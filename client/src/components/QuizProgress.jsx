function QuizProgress({ current, completed, total, complete }) {
  return (
    <div className="quiz-progress">
      <div className="quiz-progress__meta">
        <span>{complete ? 'All questions answered' : `Question ${String(current).padStart(2, '0')} of ${String(total).padStart(2, '0')}`}</span>
        <span>{Math.round((completed / total) * 100)}%</span>
      </div>
      <div className="quiz-progress__track" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-valuetext={`${completed} of ${total} questions completed`}>
        {Array.from({ length: total }, (_, index) => (
          <span
            className={`quiz-progress__segment${index < completed ? ' is-filled' : ''}${!complete && index === current - 1 ? ' is-current' : ''}`}
            aria-current={!complete && index === current - 1 ? 'step' : undefined}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

export default QuizProgress;
