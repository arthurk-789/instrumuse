function QuizOption({ questionId, value, label, description, multiple, selected, onSelect }) {
  return (
    <label className={`quiz-option${multiple ? ' quiz-option--multiple' : ''}${selected ? ' is-selected' : ''}`}>
      <input
        className="quiz-option__input"
        type={multiple ? 'checkbox' : 'radio'}
        name={questionId}
        value={value}
        checked={selected}
        onChange={() => onSelect(value)}
      />
      <span className="quiz-option__indicator" aria-hidden="true">✓</span>
      <span className="quiz-option__label">
        {label}
        {description && <span className="quiz-option__description">{description}</span>}
      </span>
    </label>
  );
}

export default QuizOption;
