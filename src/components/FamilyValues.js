export default function FamilyValues() {
  return (
    <section className="section section-tint">
      <div className="section-heading">
        <span>06</span>
        <div><p>What matters</p><h2>Family Values</h2></div>
      </div>
      <div className="values-grid">
        {[
          "Indian Culture & Traditions",
          "Mutual Respect & Understanding",
          "Education & Personal Growth",
          "Strong Family Relationships",
          "Love, Trust & Lifelong Companionship",
        ].map((value) => (
          <div className="value-card" key={value}>
            <span>◆</span>
            <h3>{value}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
