export default function Footer() {
  return (
    <>
      <div className="big-text" aria-hidden="true">
        SHIP. GENAI.
      </div>
      <footer>
        <div>© 2026 Trishla Mishra · AI / GenAI Engineer</div>
        <div style={{ display: 'flex', gap: 22 }}>
          <a
            href="/Trishla_Mishra_AI_Engineer_Resume.pdf"
            download
          >
            Résumé
          </a>
          <a
            href="https://www.linkedin.com/in/trishla-mishra14/"
            rel="noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/trishlamishra14"
            rel="noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a href="mailto:mishratrishla002@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}
