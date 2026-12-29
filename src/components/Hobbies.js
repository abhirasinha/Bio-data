import { biodata } from "@/data/biodata";

export default function Hobbies() {
  const icons = ["⚙", "✍", "📖", "✈", "♞", "♫"];
  return (
    <section className="section section-tint">
      <div className="section-heading">
        <span>04</span>
        <div><p>Beyond work</p><h2>Interests & Hobbies</h2></div>
      </div>
      <div className="hobby-grid">
        {biodata.hobbies.map(([title, description], index) => (
          <article className="hobby-card" key={title}>
            <div className="hobby-icon" aria-hidden="true">{icons[index]}</div>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
