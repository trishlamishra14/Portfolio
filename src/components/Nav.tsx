export default function Nav() {
  return (
    <nav className="nav" aria-label="Primary navigation">
      <a href="#" className="logo" aria-label="trishla.dev — home">
        <span className="logo-dot" />
        trishla<span className="slash">.</span>dev
      </a>
      <div className="nav-links">
        <a href="#story">Story</a>
        <a href="#stack">Stack</a>
        <a href="#work">Work</a>
        <a href="#writing">Writing</a>
        <a href="#contact">Contact</a>
      </div>
      <a
        href="/Trishla_Mishra_AI_Engineer_Resume.pdf"
        className="nav-cta"
        download
      >
        Résumé ↓
      </a>
    </nav>
  );
}
