export default function GaneshaVideo() {
  return (
    <section className="ganesha-video-section" aria-label="Auspicious Lord Ganesha wedding blessing">
      <div className="ganesha-video-frame">
        <div className="video-border-corner corner-tl" />
        <div className="video-border-corner corner-tr" />
        <div className="video-border-corner corner-bl" />
        <div className="video-border-corner corner-br" />
        <video
          className="ganesha-video"
          autoPlay
          muted
          loop
          playsInline
          poster="/images/ganpati-wedding-poster.jpg"
          aria-label="Beautiful Lord Ganesha wedding blessing"
        >
          <source src="/images/ganpati-wedding.mp4" type="video/mp4" />
        </video>
        <div className="ganesha-video-overlay">
          <span>॥ शुभ विवाह ॥</span>
          <h2>May Lord Ganesha Bless the New Beginning</h2>
          <p>With love, harmony and a lifetime of togetherness</p>
        </div>
      </div>
    </section>
  );
}
