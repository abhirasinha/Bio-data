import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <Link className="nav-brand" href="#home" aria-label="Go to top">
        <span className="nav-monogram">A</span>
        <span>Abhiraj</span>
      </Link>
      <div className="nav-links">
        <Link href="#profile">Profile</Link>
        <Link href="#education">Education</Link>
        <Link href="#family">Family</Link>
        <Link href="#gallery" className="nav-gallery">View Photo Gallery</Link>
        <Link href="#contact" className="nav-contact">Contact</Link>
      </div>
    </nav>
  );
}
