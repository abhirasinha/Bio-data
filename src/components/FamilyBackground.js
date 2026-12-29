import { biodata } from "@/data/biodata";

export default function FamilyBackground() {
  return (
    <section className="section" id="family">
      <div className="section-heading">
        <span>05</span>
        <div><p>My roots</p><h2>Family Background</h2></div>
      </div>
      <div className="family-layout">
        <div className="family-quote">
          <span>“</span>
          <p>Traditional, educated, respectful, loving and deeply family-oriented.</p>
        </div>
        <div className="family-details family-cards">
          <article><dt>Grandfather</dt><dd>Late Shri Baijnath Prasad</dd></article>
          <article><dt>Grandmother</dt><dd>Late Smt. Shanti Devi</dd></article>
          <article className="family-member">
            <img src="/images/family/birendra-kumar-sinha.jpeg" alt="Shri Birendra Kumar Sinha" />
            <div><dt>Father</dt><dd>Shri Birendra Kumar Sinha — Sales Executive</dd></div>
          </article>
          <article className="family-member">
            <img src="/images/family/sudha-sinha.jpeg" alt="Smt. Sudha Sinha" />
            <div><dt>Mother</dt><dd>Smt. Sudha Sinha — Homemaker</dd></div>
          </article>
          <article className="family-member">
            <img src="/images/family/aman-and-anjali-sinha.jpeg" alt="Aman Sinha and Anjali Sinha" />
            <div><dt>Brother &amp; Sister-in-law</dt><dd>Aman Sinha — MBA, Metalbook, Gurugram · Anjali Sinha</dd></div>
          </article>
          <article className="family-member">
            <img src="/images/family/akash-sinha.jpeg" alt="Akash Sinha" />
            <div><dt>Brother</dt><dd>Akash Sinha — MBA, Bandhan Bank</dd></div>
          </article>
          <article className="family-member">
            <img src="/images/family/ashutosh-sinha.jpeg" alt="Ashutosh Sinha" />
            <div><dt>Brother</dt><dd>Ashutosh Sinha — Pursuing B.Tech. ECE, UIT University, Burdwan</dd></div>
          </article>
          <article className="family-member">
            <img src="/images/family/juhi-priya-sinha.jpeg" alt="Juhi Priya Sinha" />
            <div><dt>Sister-in-law</dt><dd>Juhi Priya Sinha</dd></div>
          </article>
        </div>
      </div>
    </section>
  );
}
