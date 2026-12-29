import { biodata } from "@/data/biodata";

export default function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div>
          <p className="contact-kicker">Let's connect</p>
          <h2>Begin a conversation</h2>
          <p className="contact-address">{biodata.contact.address}</p>
        </div>
        <div className="contact-details">
          {biodata.contact.phones.map((phone) => (
            <div className="contact-links" key={phone}>
              <a href={`tel:+91${phone}`}>
                <span>Call</span>
                <strong>+91 {phone}</strong>
              </a>
              <a href={`https://wa.me/91${phone}`} target="_blank" rel="noreferrer">
                <span>WhatsApp</span>
                <strong>Chat now</strong>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
