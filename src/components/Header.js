import Image from "next/image";

export default function Header() {
  return (
    <header className="biodata-header" id="home">
      <div className="header-ganpati header-ganpati-left">
        <Image src="/images/ganpathi-jee-left.jpg" alt="Lord Ganesha" fill sizes="180px" />
      </div>
      <div className="header-ganpati header-ganpati-right">
        <Image src="/images/ganpathi-jee-right.jpg" alt="Lord Ganesha" fill sizes="180px" />
      </div>
      <div className="header-content">
        <p className="shloka">॥ श्री गणेशाय नमः ॥</p>
        <div className="ornament"><span>❧</span><b /><span>◆</span><b /><span>❧</span></div>
        <p className="biodata-kicker">Matrimonial Biodata</p>
        <h1>ABHIRAJ SINHA</h1>
      </div>
    </header>
  );
}
