export default function AboutPage() {
  return (
    <main id="main">
      <h1 className="sr-only">O mnie — Karolina Kielar</h1>
      <section className="story">
        <div className="story__l reveal"><div className="story__ph"><img src="/assets/img/portrait-about.webp" alt="Karolina Kielar" width={188} height={188} /></div></div>
        <div className="story__r">
          <p className="story__lead reveal">Wierzę, że dobry design zaczyna się od zrozumienia problemu, a nie od wyboru kolorów. Lubię poznawać nowe branże, odkrywać potrzeby odbiorców i szukać pomysłów, które nadają projektom własny charakter. Pracowałam nad stronami internetowymi, produktami cyfrowymi i projektami dla różnych branż, zawsze stawiając na przemyślane rozwiązania i dobry efekt końcowy.</p>
          <div className="story__cols reveal" style={{'--d': '.1s'}}>
            <p>Współpracuję blisko z klientami i developerami, od pierwszych warsztatów po przekazanie projektu. Cenię dobrą komunikację, szczery feedback i uporządkowaną pracę na każdym etapie.</p>
            <p>Poza pracą lubię oderwać się od ekranu, szukać inspiracji w fotografii, muzyce i podróżach. To właśnie te małe rzeczy często podsuwają mi nowe pomysły i świeże spojrzenie na projekty.</p>
          </div>
        </div>
      </section>

      <section className="asec asvc" id="services">
        <div className="asec__l"><span className="eyebrow">Usługi</span></div>
        <div className="asvc__list">
          <article className="arow reveal">
            <span className="arow__n">01</span>
            <div className="arow__t"><h2>UI/UX Design</h2><p>Projektowanie intuicyjnych interfejsów i produktów cyfrowych, od pierwszych koncepcji po dopracowany projekt.</p><ul><li><span>01</span>Warsztaty discovery</li><li><span>02</span>Badania UX i architektura informacji</li><li><span>03</span>UI design</li><li><span>04</span>Wireframing i prototypowanie</li><li><span>05</span>Design systems</li></ul></div>
            <div className="arow__pv"><img src="/assets/svg/svc-ui.svg" width={578} height={250} alt="Podgląd: projektowanie UI/UX" loading="lazy" /></div>
          </article>
          <article className="arow reveal">
            <span className="arow__n">02</span>
            <div className="arow__t"><h2>Projektowanie graficzne</h2><p>Identyfikacje wizualne, grafiki marketingowe i układy, które pomagają markom wyróżnić się wizualnie.</p><ul><li><span>01</span>Strategia marki i komunikacji</li><li><span>02</span>Projektowanie identyfikacji wizualnej</li><li><span>03</span>Art direction</li><li><span>04</span>Marketing & campaign design</li><li><span>05</span>Projekty do druku</li></ul></div>
            <div className="arow__pv"><img src="/assets/svg/svc-gr.svg" width={578} height={250} alt="Podgląd: projektowanie graficzne" loading="lazy" /></div>
          </article>
          <article className="arow reveal">
            <span className="arow__n">03</span>
            <div className="arow__t"><h2>Tworzenie treści</h2><p>Materiały wizualne do reklam i social mediów.</p><ul><li><span>01</span>Materiały foto i wideo</li><li><span>02</span>Treści produktowe i reklamowe</li><li><span>03</span>Treści do social mediów: reels, shorts i grafiki</li></ul></div>
            <div className="arow__pv"><img src="/assets/svg/svc-ct.svg" width={609} height={250} alt="Podgląd: tworzenie treści" loading="lazy" /></div>
          </article>
        </div>
      </section>

      <section className="hiw" id="how">
        <div className="hiw__in">
          <div className="hiw__l reveal"><span className="eyebrow">Jak pracuję</span><h2>Każdy projekt</h2></div>
          <div className="hiw__line" aria-hidden="true"><i></i></div>
          <ol className="hiw__steps" id="hiw">
              <li className="hiw__s is-active" data-i="0"><button type="button" aria-expanded="true"><span className="hiw__n">01</span><span className="hiw__h">zaczyna się od ciekawości.</span></button><p>Zanim przejdę do pomysłów, poznaję branżę, odbiorców i potrzeby, na które projekt ma odpowiadać.</p></li>
              <li className="hiw__s" data-i="1"><button type="button" aria-expanded="false"><span className="hiw__n">02</span><span className="hiw__h">ma swój pomysł na siebie.</span></button><p>Sprawdzam różne pomysły i kierunki wizualne, żeby znaleźć ten, który najlepiej pasuje do projektu.</p></li>
              <li className="hiw__s" data-i="2"><button type="button" aria-expanded="false"><span className="hiw__n">03</span><span className="hiw__h">zyskuje własny charakter.</span></button><p>Skupiam się na detalach, dzięki którym projekt jest wyjątkowy, zapadający w pamięć i wierny marce.</p></li>
              <li className="hiw__s" data-i="3"><button type="button" aria-expanded="false"><span className="hiw__n">04</span><span className="hiw__h">staje się rzeczywistością.</span></button><p>Dopracowuję finalny projekt i ściśle współpracuję z zespołem, żeby wszystko poskładało się zgodnie z planem.</p></li>
          </ol>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="faq__in">
          <div className="faq__intro reveal">
            <span className="eyebrow">FAQ</span>
            <h2>Masz jeszcze jakieś pytania?</h2>
            <p>Chętnie rozwieję Twoje wątpliwości i opowiem o kolejnych krokach.</p>
            <a className="btn btn--white btn--sm" href="mailto:karolinakielarx@gmail.com">Napisz do mnie</a>
          </div>
          <div className="faq__list reveal" style={{'--d': '.1s'}}>
              <div className="faq__i is-open"><h3><button type="button" aria-expanded="true" id="faq-0-btn" aria-controls="faq-0"><span>Co projektujesz?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-0" role="region" aria-labelledby="faq-0-btn"><div><p>Projektuję strony internetowe, aplikacje webowe i mobilne, dashboardy, systemy projektowe oraz identyfikacje wizualne. Tworzę również materiały graficzne i treści do mediów społecznościowych.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-1-btn" aria-controls="faq-1"><span>Czy zajmujesz się również wdrażaniem stron?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-1" role="region" aria-labelledby="faq-1-btn" hidden={true}><div><p>Tak! Mogę zająć się nie tylko projektem strony, ale też jej wdrożeniem i uruchomieniem.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-2-btn" aria-controls="faq-2"><span>Z jakimi branżami pracujesz?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-2" role="region" aria-labelledby="faq-2-btn" hidden={true}><div><p>Pracowałam z klientami z różnych branż, m.in. finansów, nieruchomości, ochrony zdrowia, e-commerce, turystyki i technologii. Zawsze chętnie poznaję coś nowego.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-3-btn" aria-controls="faq-3"><span>Gdzie pracujesz?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-3" role="region" aria-labelledby="faq-3-btn" hidden={true}><div><p>Mieszkam w Krakowie i pracuję zdalnie z klientami z różnych części świata.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-4-btn" aria-controls="faq-4"><span>Jak rozpocząć współpracę?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-4" role="region" aria-labelledby="faq-4-btn" hidden={true}><div><p>Wyślij mi e-mail z kilkoma informacjami o projekcie, celach i terminie. Odezwę się, żeby omówić szczegóły i kolejne kroki.</p></div></div></div>
          </div>
        </div>
      </section>

      <section className="asec adet" id="details">
        <div className="asec__l"><span className="eyebrow">Dodatkowe informacje</span></div>
        <div className="adet__cards">
          <div className="acard reveal">
            <h3>Doświadczenie projektowe</h3>
            <ol className="acard__pts">
              <li><span>01</span>8 lat doświadczenia w UI/UX i projektowaniu graficznym</li>
              <li><span>02</span>Projekty dla wielu różnych branż</li>
              <li><span>03</span>Projektowanie stron internetowych, produktów cyfrowych i systemów projektowych</li>
              <li><span>04</span>Tworzenie materiałów wizualnych i treści dla marek oraz mediów społecznościowych</li>
            </ol>
          </div>
          <div className="acard reveal">
            <h3>Toolkit</h3>
            <ul className="acard__chips"><li>Figma</li><li>FigJam</li><li>Adobe</li><li>Framer</li><li>Protopie</li><li>Miro</li><li>Lottie</li><li>Claude</li><li>ChatGPT</li><li>Perplexity</li><li>Notion</li><li>Jira</li><li>HTML/CSS</li></ul>
          </div>
          <div className="acard reveal">
            <h3>Języki</h3>
            <ul className="acard__lang"><li>Polski<span>Ojczysty</span></li><li>Angielski<span>Język w codziennej pracy</span></li></ul>
          </div>
        </div>
      </section>

      <section className="cta cta--page" id="contact">
        <div className="hero__bg" aria-hidden="true"><i className="blob blob--red"></i><i className="blob blob--gold"></i><i className="blob blob--pink"></i><i className="blob blob--orange" style={{left: '20%', top: '30%'}}></i></div>
        <div className="hero__grain" aria-hidden="true"></div>
        <div className="cta__card reveal">
          <div className="portrait"><img width={1000} height={1355} src="/assets/img/portrait.webp" srcSet="/assets/img/portrait-480.webp 480w, /assets/img/portrait-800.webp 800w, /assets/img/portrait.webp 1000w" sizes="(max-width:720px) 42vw, 280px" alt="Karolina Kielar" loading="lazy" /><span>Karo</span></div>
          <div className="cta__text">
            <span className="avail--chip"><i className="dot"></i>Dostępna do współpracy</span>
            <h2>Masz pomysł na projekt? Zrealizujmy go razem.</h2>
            <a className="btn btn--dark" href="mailto:karolinakielarx@gmail.com" style={{padding: '0 28px'}}>Napisz do mnie</a>
          </div>
        </div>
      </section>
    </main>
  );
}
