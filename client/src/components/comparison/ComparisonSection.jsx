function ComparisonSection({ section, instruments }) {
  const titleId = `comparison-${section.id}-title`;

  return (
    <tbody className="comparison-section" aria-labelledby={titleId}>
      <tr>
        <th className="comparison-section__heading" colSpan={instruments.length + 1}>
          <h2 id={titleId}>{section.title}</h2>
          {section.description && <p>{section.description}</p>}
        </th>
      </tr>
      {section.rows.map((row) => (
        <tr className="comparison-row" key={row.id}>
          <th scope="row">{row.label}</th>
          {instruments.map((instrument) => (
            <td key={instrument.id}>
              {/* Keep context visible when the row header scrolls off a small screen. */}
              <span className="comparison-row__mobile-label" aria-hidden="true">{row.label}</span>
              {row.getValue(instrument)}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  );
}

export default ComparisonSection;
