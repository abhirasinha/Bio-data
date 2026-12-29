import { biodata } from "@/data/biodata";

export default function ProfessionalDetails() {
  return (
    <section className="section">
      <div className="section-heading">
        <span>03</span>
        <div><p>My career</p><h2>Professional Details</h2></div>
      </div>
      <div className="info-panel">
        {biodata.professional.map(([label, value]) => (
          <div className="info-item" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
