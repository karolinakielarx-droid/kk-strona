export default function NotFoundPage() {
  return (
    <main id="main">
      <section className="nf">
        <div className="nf__bg" aria-hidden="true"></div>
        <div className="nf__in">
          <h1 className="nf__n" aria-label="404">404</h1>
          <div className="nf__row">
            <p>This page took a wrong turn.</p>
            <a className="nf__btn" href="/">Back home <i aria-hidden="true"><svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></i></a>
            <a className="nf__lnk" href="/work">See my work <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></a>
          </div>
        </div>
      </section>
    </main>
  );
}
