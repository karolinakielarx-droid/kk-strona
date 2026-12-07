export default function KaroLabPage() {
  return (
    <main id="main">
      <h1 className="sr-only">KARO LAB</h1>
      <section className="story lstory">
        <div className="story__l reveal"><img className="lstack" src="/assets/img/lab-stack.webp" fetchPriority="high" decoding="async" alt="Stos zdjęć autorstwa Karoliny Kielar" width={300} height={309} /></div>
        <div className="story__r">
          <p className="story__lead reveal">Fotografia jest ważną częścią mojej twórczości. To właśnie dzięki niej rozwijam wrażliwość na światło, kolor, ruch i kompozycję. Lubię eksperymentować z obrazem i szukać nieoczywistych sposobów na uchwycenie chwili.</p>
          <div className="story__cols reveal" style={{'--d': '.1s'}}>
            <p>Często eksperymentuję z aparatem, zmieniam ustawienia, poruszam nim podczas naświetlania i sprawdzam, jak różne techniki wpływają na końcowy obraz. Niektóre efekty odtwarzam również później w postprodukcji.</p>
            <p>KARO LAB jest wynikiem takich fotograficznych eksperymentów. Chciałam stworzyć narzędzie, które pozwoli mi uzyskać efekt motion blur i da możliwość eksperymentowania z nim również innym.</p>
          </div>
        </div>
      </section>

      <section className="asec ltry" id="try">
        <div className="asec__l reveal"><span className="eyebrow">Motion blur</span><h2>Wypróbuj KARO LAB.</h2></div>
        <div className="ltry__c">
          <p className="ltry__lead reveal">Prześlij zdjęcie i eksperymentuj z kierunkiem oraz intensywnością rozmycia. Wybierz ruch aparatu lub przesunięcie warstw i zobacz, jak zmienia się Twój kadr. Bez generatywnego AI, tylko przetwarzanie obrazu i twórcza kontrola.</p>
          <div className="ltool reveal" style={{'--d': '.1s'}}>
            <div className="ltool__ba">
              <figure><img width={557} height={1000} src="/assets/img/lab-before.webp" alt="Zdjęcie przed zastosowaniem efektu motion blur" loading="lazy" /><figcaption>Przed</figcaption></figure>
              <figure><img width={546} height={1000} src="/assets/img/lab-after.webp" alt="To samo zdjęcie po zastosowaniu efektu motion blur" loading="lazy" /><figcaption>Po</figcaption></figure>
            </div>
            <div className="ltool__ft"><p>Dodaj zdjęcie, ustaw kierunek i siłę rozmycia, a następnie pobierz gotowy obraz.</p><button type="button" className="btn btn--white btn--sm" data-lab-open>Otwórz KARO LAB</button></div>
          </div>
        </div>
      </section>

      <section className="asec ldes" id="idea">
        <div className="asec__l reveal"><span className="eyebrow">Od pomysłu do produktu</span><h2>Od pomysłu do produktu</h2></div>
        <div className="ldes__c">
          <div className="ldes__intro reveal"><p>Lubię rozwijać pomysły poza sam projekt graficzny. Łącząc myślenie projektowe, prototypowanie i rozwój wspierany przez AI, przekształcam koncepcje w interaktywne doświadczenia i działające produkty cyfrowe.</p><p>Angażuję się w cały proces, od pierwszej koncepcji i kierunku wizualnego po rozwiązanie, z którego ludzie naprawdę mogą korzystać.</p></div>
          <div className="ltiles">
            <figure className="reveal"><div className="lt lt--1" aria-hidden="true"><div className="lt__in"><span className="lt__tag"><i></i>Odkrywanie i prototyp</span><div className="lt1__q">Poznaję problem…</div><div className="lt1__a"><div className="lt1__o"><em>Audience</em><s></s><s></s></div><div className="lt1__d"><em>Kierunek</em><s></s><s className="o"></s></div></div><div className="lt1__r"><div><u></u><s></s><s></s></div><span>→</span><div><u></u><s></s><s></s></div></div></div></div><figcaption>Poznaję problem, szukam możliwości i testuję pierwsze pomysły.</figcaption></figure>
            <figure className="reveal" style={{'--d': '.08s'}}><div className="lt lt--2" aria-hidden="true"><div className="lt__in"><span className="lt__tag"><i></i>Projekt</span><div className="lt2__w"><u></u><s></s><s></s></div><span className="lt__ar">↓</span><div className="lt2__b"><u></u><b>Bold ideas.</b><s></s><em>Start</em></div></div></div><figcaption>Tworzę kierunek wizualny, układ i interfejs produktu.</figcaption></figure>
            <figure className="reveal" style={{'--d': '.16s'}}><div className="lt lt--3" aria-hidden="true"><div className="lt__in"><span className="lt__tag"><i></i>Wdrożenie</span><div className="lt3__c"><span className="d"><i></i><i></i><i></i></span><s className="o"></s><s></s><s className="w"></s><s className="o2"></s></div><span className="lt__ar">↓</span><div className="lt3__r"><u>Cześć.</u><s></s><s></s><em><i></i>Live</em></div></div></div><figcaption>Wykorzystuję AI i vibe coding, aby przekształcać projekty w działające produkty cyfrowe.</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="lai" id="ai">
        <div className="lai__in">
          <div className="lai__l reveal"><span className="eyebrow">AI w moim procesie</span><h2>AI pomaga mi pracować mądrzej.</h2><p className="lai__s">Kreatywność pozostaje po mojej stronie.</p></div>
          <div className="lai__c reveal" style={{'--d': '.1s'}}>
            <p className="lai__lead">Wykorzystuję AI w codziennej pracy, aby rozwijać pomysły, przyspieszać powtarzalne zadania i przekładać koncepcje na konkretne rozwiązania. Narzędzia wspierają mój proces, ale kierunek kreatywny i decyzje projektowe zawsze pozostają po mojej stronie.</p>
            <p className="lai__h">Gdzie wykorzystuję AI?</p>
            <div className="lai__g"><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><h3>Research</h3><p>Szybsze poznawanie branż, odbiorców i analizowanie konkurencji.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg></span><h3>Moodboardy i koncepcje</h3><p>Przekładanie pierwszych pomysłów na kierunki wizualne.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.6-1.9-.2-1 .5-2 1.6-2H17a4 4 0 0 0 4-4c0-5-4-10.1-9-10.1Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg></span><h3>Eksploracja UI/UX</h3><p>Opracowywanie ścieżek użytkownika, wireframe’ów i koncepcji interfejsów.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg></span><h3>Kreacja wizualna</h3><p>Generowanie i edycja obrazów, zdjęć produktowych oraz animacji.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg></span><h3>Prototypowanie</h3><p>Testowanie pomysłów i tworzenie interaktywnych doświadczeń.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12.5V8a1 1 0 0 0-1-1h-4.5a2.5 2.5 0 1 0-5 0H5a1 1 0 0 0-1 1v4.5a2.5 2.5 0 1 1 0 5V19a1 1 0 0 0 1 1h4.5a2.5 2.5 0 1 1 5 0H19a1 1 0 0 0 1-1v-4.5a2.5 2.5 0 1 1 0-5Z"/></svg></span><h3>Vibe coding</h3><p>Przekształcanie projektów w funkcjonalne produkty cyfrowe.</p></div></div>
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
            <h2>Dobre pomysły zasługują na to, żeby nadać im formę.</h2>
            <p className="cta__sub">Lubię łączyć projektowanie, eksperymentowanie i nowe technologie, żeby zamieniać pomysły w rzeczy, które można zobaczyć, przetestować i wykorzystać.</p>
            <a className="btn btn--dark" href="mailto:karolinakielarx@gmail.com" style={{padding: '0 28px'}}>Napisz do mnie</a>
          </div>
        </div>
      </section>
    </main>
  );
}
