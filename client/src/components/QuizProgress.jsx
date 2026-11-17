function QuizProgress({ current, completed, total, complete }) {
  const percent = Math.round((completed / total) * 100);
  const milestone = !complete && (total - completed <= 3
    ? 'Almost done'
    : completed === Math.ceil(total / 2) ? 'Halfway there' : null);
  const position = complete ? 'All questions answered' : `Question ${current} of ${total}`;

  return (
    <div className="quiz-progress" role="progressbar" aria-label="Quiz progress" aria-valuemin={0} aria-valuemax={total} aria-valuenow={completed} aria-valuetext={`${position}. ${percent}% complete.`}>
      <div className="quiz-progress__meta">
        <span className="quiz-progress__position">{position}</span>
        {milestone && <span className="quiz-progress__milestone">{milestone}</span>}
        <strong>{percent}%</strong>
      </div>
      <div className="quiz-progress__track" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => (
          <span
            className={`quiz-progress__segment${index < completed ? ' is-filled' : ''}${!complete && index === current - 1 ? ' is-current' : ''}`}
            key={index}
          />
        ))}
      </div>
      <div className="quiz-progress__compact" aria-hidden="true">
        <span>{complete ? `${total}/${total} answered` : `Question ${current}/${total}`} · {percent}%</span>
        {milestone && <span className="quiz-progress__milestone">{milestone}</span>}
      </div>
    </div>
  );
}

export default QuizProgress;
