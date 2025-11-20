export default function HomePage() {
  return (
    <main className="container">
      <header className="hero">
        <h1>Build fast. Ship faster.</h1>
        <p>
          A clean, responsive starter powered by Next.js and deployed on Vercel.
        </p>
        <div className="cta-row">
          <a className="button primary" href="https://nextjs.org">Next.js Docs</a>
          <a className="button" href="https://vercel.com">Vercel</a>
        </div>
      </header>

      <section className="grid">
        <article>
          <h3>Instant Performance</h3>
          <p>Optimized by default with app router and modern tooling.</p>
        </article>
        <article>
          <h3>Zero Config Deploy</h3>
          <p>One command to production using Vercel.</p>
        </article>
        <article>
          <h3>Type Safe</h3>
          <p>Strict TypeScript settings for clarity and maintainability.</p>
        </article>
      </section>

      <footer className="footer">
        <span>? {new Date().getFullYear()} Agentic Site</span>
      </footer>
    </main>
  );
}
