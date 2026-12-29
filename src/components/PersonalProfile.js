import { biodata } from "@/data/biodata";

export default function PersonalProfile() {
  return (
    <section className="section" id="profile">
      <div className="section-heading">
        <span>01</span>
        <div><p>Know me</p><h2>Personal Profile</h2></div>
      </div>
      <div className="profile-grid">
        <div className="profile-card birth-card personal-full-card">
          <h3>Personal Details</h3>
          <dl>
            {biodata.personal.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
