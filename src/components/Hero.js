import Image from "next/image";
import { biodata } from "@/data/biodata";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-pattern" />
      <div className="hero-watermark" aria-hidden="true" />
      <span className="floating-flower flower-one" aria-hidden="true">❦</span>
      <span className="floating-flower flower-two" aria-hidden="true">✿</span>
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Matrimonial Profile</span>
          <h1>A Journey of Togetherness</h1>
          <p className="hero-name">{biodata.fullName}</p>
          <p className="hero-role">{biodata.profession}</p>
          <p className="hero-intro">
            Abhiraj is a warm, educated and family-oriented individual who values
            Indian traditions, meaningful relationships and lifelong companionship.
            Raised in a loving and respectful family, he seeks a caring life partner
            to share a beautiful journey together.
          </p>
          <div className="hero-facts">
            <div><strong>{biodata.height}</strong><span>Height</span></div>
            <div><strong>{biodata.location}</strong><span>Location</span></div>
            <div><strong>Hindu</strong><span>Ambastha · Nag</span></div>
          </div>
          <div className="hero-actions">
            <a className="primary-button" href="#contact">Get in Touch</a>
            <a className="gallery-button" href="#gallery">View Photo Gallery</a>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-ring">
            <Image
              src="/images/abhiraj-profile.jpg"
              alt="Portrait of Abhiraj"
              width={420}
              height={520}
              priority
              className="portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
