import { biodata } from "@/data/biodata";

export default function Education() {
  return (
    <section className="section section-tint" id="education">
      <div className="section-heading">
        <span>02</span>
        <div><p>My journey</p><h2>Education</h2></div>
      </div>
      <div className="timeline">
        {biodata.education.map((item) => (
          <article className="timeline-item" key={item.degree}>
            <div className="timeline-dot" />
            <h3>{item.degree}</h3>
            <p>{item.field}</p>
            <span>{item.institution}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
