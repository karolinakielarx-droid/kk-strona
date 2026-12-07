export default function LabModalContent() {
  return (
    <div className="lb" id="lab" role="dialog" aria-modal="true" aria-labelledby="lbTitle" hidden={true}>
      <div className="lb-win">
        <header className="lb-head"><div className="lb-brand"><b>KARO LAB.</b><span>EXPERIMENT 001</span></div><div className="lb-acts"><button type="button" className="lb-ico lb-undo" data-lb-undo disabled={true} aria-label="Undo"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg></button><button type="button" className="lb-ico lb-m lb-exp" data-lb-tool="export" aria-pressed="false" aria-label="Export"><svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M5 14v5h14v-5"/></svg></button><button type="button" className="lb-close" aria-label="Close KARO LAB"><svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></header>
        <div className="lb-body">
          <div className="lb-main">
            <h2 id="lbTitle">Make your image move.</h2>
            <p className="lb-sub">Upload an image and experiment with motion.</p>
            <div className="lb-drop">
              <div className="lb-empty">
                <span className="lb-up"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></span>
                <p className="lb-dt">Drag & drop your image here</p>
                <p className="lb-dn">JPG, PNG or WEBP · processed locally, never uploaded</p>
                <button type="button" className="lb-orange" data-lb-choose>Choose image</button>
                <p className="lb-err" id="lbErr" role="alert" hidden={true}></p>
              </div>
              <div className="lb-result">
                <div className="lb-stagewrap"><div className="lb-stage" data-view="ba" style={{'--split': '50%'}}>
                  <canvas id="lbBefore" role="img" aria-label="Original image"></canvas><canvas id="lbAfter" role="img" aria-label="Result image"></canvas>
                  <span className="lb-tg lb-tg--b">BEFORE</span><span className="lb-tg lb-tg--a">AFTER</span>
                  <div className="lb-handle" role="slider" tabIndex={0} aria-label="Before and after divider" aria-valuemin={0} aria-valuemax={100} aria-valuenow={50}><span><svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 7-5 5 5 5M15 7l5 5-5 5"/></svg></span></div>
                </div></div>
                <div className="lb-bar">
                  <div className="lb-views"><button type="button" data-lb-view="ba" aria-pressed="true">Before / After</button><button type="button" data-lb-view="original" aria-pressed="false">Original</button><button type="button" data-lb-view="result" aria-pressed="false">Result</button></div>
                  <div className="lb-file"><span id="lbMeta"></span><button type="button" data-lb-choose><svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width={18} height={18} rx="3"/><circle cx="9" cy="9" r="1.6"/><path d="m21 15-5-5L5 21"/></svg>Replace image</button></div>
                </div>
              </div>
              <input type="file" id="lbFile" accept="image/jpeg,image/png,image/webp" hidden={true} />
            </div>
          </div>
          <aside className="lb-side" data-tool="" aria-label="Controls">
            <div className="lb-controls is-empty">
              <div className="lb-hint"><p className="lb-gl lb-gl--up">Controls</p><p>Upload an image to unlock motion, layers and film finish.</p><ul><li>Camera movement &ndash; directional motion blur</li><li>Layer movement &ndash; shifted, blended copies</li><li>Film finish &ndash; grain, warmth, contrast</li></ul></div>
              <div className="lb-ctl">
                <div className="lb-seg"><button type="button" data-lb-mode="camera" aria-pressed="true">Camera movement</button><button type="button" data-lb-mode="layer" aria-pressed="false">Layer movement</button></div>
                <div className="lb-scroll">
                  <div data-lb-panel="camera">
                    <p className="lb-gl lb-gl--up">Motion</p>
                    <div className="lb-grp"><span className="lb-gl">Direction</span><div className="lb-chips "><button type="button" data-g="cam" data-k="dir" data-v="h" aria-pressed="false">Horizontal</button><button type="button" data-g="cam" data-k="dir" data-v="v" aria-pressed="false">Vertical</button><button type="button" data-g="cam" data-k="dir" data-v="d" aria-pressed="false">Diagonal</button><button type="button" data-g="cam" data-k="dir" data-v="custom" aria-pressed="false">Custom</button></div></div>
                    <div className="lb-grp"><span className="lb-gl">Intensity</span><div className="lb-chips "><button type="button" data-g="cam" data-k="int" data-v="subtle" aria-pressed="false">Subtle</button><button type="button" data-g="cam" data-k="int" data-v="medium" aria-pressed="false">Medium</button><button type="button" data-g="cam" data-k="int" data-v="strong" aria-pressed="false">Strong</button><button type="button" data-g="cam" data-k="int" data-v="extreme" aria-pressed="false">Extreme</button></div></div>
                    <label className="lb-sl"><span>Motion length</span><output></output><input type="range" min={0} max={100} step={1} data-g="cam" data-k="len" data-u="" aria-label="Motion length" /></label><label className="lb-sl"><span>Motion angle</span><output></output><input type="range" min={0} max={180} step={1} data-g="cam" data-k="angle" data-u="°" aria-label="Motion angle" /></label><label className="lb-sl"><span>Original image mix</span><output></output><input type="range" min={0} max={100} step={1} data-g="cam" data-k="mix" data-u="%" aria-label="Original image mix" /></label>
                  </div>
                  <div data-lb-panel="layer" hidden={true}>
                    <p className="lb-gl lb-gl--up">Layers</p>
                    <div className="lb-grp"><span className="lb-gl">Displacement direction</span><div className="lb-chips lb-chips--ico"><button type="button" data-g="lay" data-k="dir" data-v="r" aria-pressed="false" aria-label="Right">→</button><button type="button" data-g="lay" data-k="dir" data-v="l" aria-pressed="false" aria-label="Left">←</button><button type="button" data-g="lay" data-k="dir" data-v="u" aria-pressed="false" aria-label="Up">↑</button><button type="button" data-g="lay" data-k="dir" data-v="d" aria-pressed="false" aria-label="Down">↓</button><button type="button" data-g="lay" data-k="dir" data-v="ur" aria-pressed="false" aria-label="Up right">↗</button><button type="button" data-g="lay" data-k="dir" data-v="custom" aria-pressed="false">Custom</button></div></div>
                    <div data-lb-customangle hidden={true}><label className="lb-sl"><span>Offset angle</span><output></output><input type="range" min={0} max={360} step={1} data-g="lay" data-k="angle" data-u="°" aria-label="Offset angle" /></label></div>
                    <label className="lb-sl"><span>Offset distance</span><output></output><input type="range" min={0} max={200} step={1} data-g="lay" data-k="dist" data-u="px" aria-label="Offset distance" /></label><label className="lb-sl"><span>Number of layers</span><output></output><input type="range" min={1} max={12} step={1} data-g="lay" data-k="n" data-u="" aria-label="Number of layers" /></label><label className="lb-sl"><span>Layer opacity</span><output></output><input type="range" min={5} max={100} step={1} data-g="lay" data-k="op" data-u="%" aria-label="Layer opacity" /></label><label className="lb-sl"><span>Blur intensity</span><output></output><input type="range" min={0} max={40} step={1} data-g="lay" data-k="blur" data-u="" aria-label="Blur intensity" /></label><label className="lb-sl"><span>Original visibility</span><output></output><input type="range" min={0} max={100} step={1} data-g="lay" data-k="vis" data-u="%" aria-label="Original visibility" /></label>
                  </div>
                  <div data-lb-film><p className="lb-gl lb-gl--up lb-gl--mt">Film finish</p>
                  <label className="lb-sl"><span>Film grain</span><output></output><input type="range" min={0} max={100} step={1} data-g="film" data-k="grain" data-u="" aria-label="Film grain" /></label><label className="lb-sl"><span>Warmth</span><output></output><input type="range" min={0} max={100} step={1} data-g="film" data-k="warm" data-u="" aria-label="Warmth" /></label><label className="lb-sl"><span>Contrast</span><output></output><input type="range" min={0} max={100} step={1} data-g="film" data-k="contrast" data-u="" aria-label="Contrast" /></label></div>
                </div>
              </div>
            </div>
            <div className="lb-foot">
              <div className="lb-fmtrow"><span>Export format</span><div className="lb-fmt"><button type="button" data-lb-fmt="jpeg" aria-pressed="true">JPEG</button><button type="button" data-lb-fmt="png" aria-pressed="false">PNG</button></div></div>
              <button type="button" className="lb-dl" data-lb-download>Download image</button>
              <button type="button" className="lb-reset" data-lb-reset><svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/></svg>Reset experiment</button>
            </div>
          <nav className="lb-tools" aria-label="Tools"><button type="button" className="lb-add" data-lb-choose aria-label="Replace image"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12.5 20H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v6"/><path d="m4 15 4.5-4.5 3.5 3.5 2.5-2.5L20 15.5"/><path d="M18 17v5M15.5 19.5h5"/></svg><span>Photo</span></button><button type="button" data-lb-tool="camera" aria-pressed="false"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8h2.5L7 5.5h10L18.5 8H21v11H3z"/><circle cx="12" cy="13" r="3.6"/></svg><span>Camera</span></button><button type="button" data-lb-tool="layer" aria-pressed="false"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg><span>Layers</span></button><button type="button" data-lb-tool="film" aria-pressed="false"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="4" width={18} height={16} rx="2.5"/><path d="M7 4v16M17 4v16M3 9h4M17 9h4M3 15h4M17 15h4"/></svg><span>Film</span></button></nav>
          </aside>
        </div>
      </div>
    </div>
  );
}
