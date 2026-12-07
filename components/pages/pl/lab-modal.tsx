export default function LabModalContent() {
  return (
    <div className="lb" id="lab" role="dialog" aria-modal="true" aria-labelledby="lbTitle" hidden={true}>
      <div className="lb-win">
        <header className="lb-head"><div className="lb-brand"><b>KARO LAB.</b><span>EKSPERYMENT 001</span></div><div className="lb-acts"><button type="button" className="lb-ico lb-undo" data-lb-undo disabled={true} aria-label="Cofnij"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button><button type="button" className="lb-ico lb-m lb-exp" data-lb-tool="export" aria-pressed="false" aria-label="Eksport"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M5 14v5h14v-5"/></svg></button><button type="button" className="lb-close" aria-label="Zamknij KARO LAB"><svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></header>
        <div className="lb-body">
          <div className="lb-main">
            <h2 id="lbTitle">Wprowadź swoje zdjęcie w ruch.</h2>
            <p className="lb-sub">Prześlij zdjęcie i eksperymentuj z ruchem.</p>
            <div className="lb-drop">
              <div className="lb-empty">
                <span className="lb-up"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span>
                <p className="lb-dt">Przeciągnij i upuść zdjęcie tutaj</p>
                <p className="lb-dn">JPG, PNG lub WEBP · przetwarzane lokalnie, nigdy nie przesyłane na serwer</p>
                <button type="button" className="lb-orange" data-lb-choose>Wybierz zdjęcie</button>
                <p className="lb-err" id="lbErr" role="alert" hidden={true}></p>
              </div>
              <div className="lb-result">
                <div className="lb-stagewrap"><div className="lb-stage" data-view="ba" style={{'--split': '50%'}}>
                  <canvas id="lbBefore" role="img" aria-label="Oryginalne zdjęcie"></canvas><canvas id="lbAfter" role="img" aria-label="Zdjęcie po zmianach"></canvas>
                  <span className="lb-tg lb-tg--b">PRZED</span><span className="lb-tg lb-tg--a">PO</span>
                  <div className="lb-handle" role="slider" tabIndex={0} aria-label="Suwak przed i po" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}><span><svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg></span></div>
                </div></div>
                <div className="lb-bar">
                  <div className="lb-views"><button type="button" data-lb-view="ba" aria-pressed="true">Przed / Po</button><button type="button" data-lb-view="original" aria-pressed="false">Oryginał</button><button type="button" data-lb-view="result" aria-pressed="false">Wynik</button></div>
                  <div className="lb-file"><span id="lbMeta"></span><button type="button" data-lb-choose><svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width={18} height={18} rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="m21 15-5-5L5 21"/></svg>Zmień zdjęcie</button></div>
                </div>
              </div>
              <input type="file" id="lbFile" accept="image/jpeg,image/png,image/webp" hidden={true} />
            </div>
          </div>
          <aside className="lb-side" data-tool="" aria-label="Ustawienia">
            <div className="lb-controls is-empty">
              <div className="lb-hint"><p className="lb-gl lb-gl--up">Ustawienia</p><p>Dodaj zdjęcie, aby odblokować ruch, warstwy i efekt filmowy.</p><ul><li>Ruch aparatu – kierunkowe rozmycie ruchu</li><li>Ruch warstw – przesunięte, wtopione kopie</li><li>Efekt filmowy – ziarno, ciepło, kontrast</li></ul></div>
              <div className="lb-ctl">
                <div className="lb-seg"><button type="button" data-lb-mode="camera" aria-pressed="true">Ruch aparatu</button><button type="button" data-lb-mode="layer" aria-pressed="false">Ruch warstw</button></div>
                <div className="lb-scroll">
                  <div data-lb-panel="camera">
                    <p className="lb-gl lb-gl--up">Ruch</p>
                    <div className="lb-grp"><span className="lb-gl">Kierunek</span><div className="lb-chips "><button type="button" data-g="cam" data-k="dir" data-v="h" aria-pressed="false">Poziomo</button><button type="button" data-g="cam" data-k="dir" data-v="v" aria-pressed="false">Pionowo</button><button type="button" data-g="cam" data-k="dir" data-v="d" aria-pressed="false">Po przekątnej</button><button type="button" data-g="cam" data-k="dir" data-v="custom" aria-pressed="false">Własny</button></div></div>
                    <div className="lb-grp"><span className="lb-gl">Intensywność</span><div className="lb-chips "><button type="button" data-g="cam" data-k="int" data-v="subtle" aria-pressed="false">Delikatna</button><button type="button" data-g="cam" data-k="int" data-v="medium" aria-pressed="false">Średnia</button><button type="button" data-g="cam" data-k="int" data-v="strong" aria-pressed="false">Mocna</button><button type="button" data-g="cam" data-k="int" data-v="extreme" aria-pressed="false">Ekstremalna</button></div></div>
                    <label className="lb-sl"><span>Długość ruchu</span><output></output><input type="range" min={0} max={100} step={1} data-g="cam" data-k="len" data-u="" aria-label="Długość ruchu" /></label><label className="lb-sl"><span>Kąt ruchu</span><output></output><input type="range" min={0} max={180} step={1} data-g="cam" data-k="angle" data-u="°" aria-label="Kąt ruchu" /></label><label className="lb-sl"><span>Udział oryginału</span><output></output><input type="range" min={0} max={100} step={1} data-g="cam" data-k="mix" data-u="%" aria-label="Udział oryginału" /></label>
                  </div>
                  <div data-lb-panel="layer" hidden={true}>
                    <p className="lb-gl lb-gl--up">Warstwy</p>
                    <div className="lb-grp"><span className="lb-gl">Kierunek przesunięcia</span><div className="lb-chips lb-chips--ico"><button type="button" data-g="lay" data-k="dir" data-v="r" aria-pressed="false" aria-label="W prawo">→</button><button type="button" data-g="lay" data-k="dir" data-v="l" aria-pressed="false" aria-label="W lewo">←</button><button type="button" data-g="lay" data-k="dir" data-v="u" aria-pressed="false" aria-label="W górę">↑</button><button type="button" data-g="lay" data-k="dir" data-v="d" aria-pressed="false" aria-label="W dół">↓</button><button type="button" data-g="lay" data-k="dir" data-v="ur" aria-pressed="false" aria-label="W prawo w górę">↗</button><button type="button" data-g="lay" data-k="dir" data-v="custom" aria-pressed="false">Własny</button></div></div>
                    <div data-lb-customangle hidden={true}><label className="lb-sl"><span>Kąt przesunięcia</span><output></output><input type="range" min={0} max={360} step={1} data-g="lay" data-k="angle" data-u="°" aria-label="Kąt przesunięcia" /></label></div>
                    <label className="lb-sl"><span>Odległość przesunięcia</span><output></output><input type="range" min={0} max={200} step={1} data-g="lay" data-k="dist" data-u="px" aria-label="Odległość przesunięcia" /></label><label className="lb-sl"><span>Liczba warstw</span><output></output><input type="range" min={1} max={12} step={1} data-g="lay" data-k="n" data-u="" aria-label="Liczba warstw" /></label><label className="lb-sl"><span>Krycie warstw</span><output></output><input type="range" min={5} max={100} step={1} data-g="lay" data-k="op" data-u="%" aria-label="Krycie warstw" /></label><label className="lb-sl"><span>Intensywność rozmycia</span><output></output><input type="range" min={0} max={40} step={1} data-g="lay" data-k="blur" data-u="" aria-label="Intensywność rozmycia" /></label><label className="lb-sl"><span>Widoczność oryginału</span><output></output><input type="range" min={0} max={100} step={1} data-g="lay" data-k="vis" data-u="%" aria-label="Widoczność oryginału" /></label>
                  </div>
                  <div data-lb-film><p className="lb-gl lb-gl--up lb-gl--mt">Efekt filmowy</p>
                  <label className="lb-sl"><span>Ziarno filmowe</span><output></output><input type="range" min={0} max={100} step={1} data-g="film" data-k="grain" data-u="" aria-label="Ziarno filmowe" /></label><label className="lb-sl"><span>Ciepło</span><output></output><input type="range" min={0} max={100} step={1} data-g="film" data-k="warm" data-u="" aria-label="Ciepło" /></label><label className="lb-sl"><span>Kontrast</span><output></output><input type="range" min={0} max={100} step={1} data-g="film" data-k="contrast" data-u="" aria-label="Kontrast" /></label></div>
                </div>
              </div>
            </div>
            <div className="lb-foot">
              <div className="lb-fmtrow"><span>Format eksportu</span><div className="lb-fmt"><button type="button" data-lb-fmt="jpeg" aria-pressed="true">JPEG</button><button type="button" data-lb-fmt="png" aria-pressed="false">PNG</button></div></div>
              <button type="button" className="lb-dl" data-lb-download>Pobierz zdjęcie</button>
              <button type="button" className="lb-reset" data-lb-reset><svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg>Zresetuj eksperyment</button>
            </div>
          <nav className="lb-tools" aria-label="Narzędzia"><button type="button" className="lb-add" data-lb-choose aria-label="Zmień zdjęcie"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.5 20H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"/><path d="m4 15 4.5-4.5 3.5 3.5 2.5-2.5L20 15.5"/><path d="M18 17v5M15.5 19.5h5"/></svg><span>Zdjęcie</span></button><button type="button" data-lb-tool="camera" aria-pressed="false"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h2.5L7 5.5h10L18.5 8H21v11H3z"/><circle cx="12" cy="13" r="3.6"/></svg><span>Aparat</span></button><button type="button" data-lb-tool="layer" aria-pressed="false"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg><span>Warstwy</span></button><button type="button" data-lb-tool="film" aria-pressed="false"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width={18} height={16} rx="2.5"/><path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4"/></svg><span>Film</span></button></nav>
          </aside>
        </div>
      </div>
    </div>
  );
}
