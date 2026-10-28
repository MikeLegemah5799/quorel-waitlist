const industries = [
  "Healthcare & Pharmaceuticals",
  "Finance & Banking",
  "Energy & Utilities",
  "Transportation & Aviation",
  "Telecommunications & Media",
  "Insurance",
  "Food & Agriculture",
  "Mining & Firearms",
];

export function Industries() {
  return (
    <section className="industries">
      <div className="wrap">
        <div className="section-eyebrow">BUILT FOR TEAMS SHIPPING AGENTIC AI IN REGULATED INDUSTRIES</div>
        <ul className="industry-row">
          {industries.map((i) => (
            <li className="industry-pill" key={i}>{i}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
