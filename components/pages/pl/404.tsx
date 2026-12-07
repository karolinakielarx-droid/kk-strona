export default function NotFoundPage() {
  return (
    <main id="main">
      <section className="nf">
        <div className="nf__bg" aria-hidden="true"></div>
        <div className="nf__in">
          <h1 className="nf__n" aria-label="404">404</h1>
          <div className="nf__row">
            <p>Ta strona skręciła w złą stronę.</p>
            <a className="nf__btn" href="/pl">Wróć na stronę główną <i aria-hidden="true"><svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></i></a>
            <a className="nf__lnk" href="/pl/work">Zobacz projekty <svg width={16} height={16} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12L12 4M5 4h7v7"/></svg></a>
          </div>
        </div>
      </section>
    </main>
  );
}
