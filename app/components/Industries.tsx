// TODO(founder): the product repo's pitch deck names finance, insurance and health care as the
// target sectors. Energy, transport, telecom, food and mining were dropped because nothing in
// the product repo supports them as targets. Add any back only if they are real.
const industries = [
  "Insurance",
  "Finance & Banking",
  "Health care (no PHI yet: no BAA)",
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
