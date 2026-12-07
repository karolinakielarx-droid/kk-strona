export default function HomePage() {
  return (
    <main id="main">
      <section className="hero">
        <div className="hero__bg" aria-hidden="true"><i className="blob blob--red"></i><i className="blob blob--gold"></i><i className="blob blob--pink"></i><i className="blob blob--orange"></i></div>
        <div className="hero__grain" aria-hidden="true"></div>
        <div className="hero__in">
          <h1 className="reveal">The designer for brands <br className="hbr" />that don’t do boring.</h1>
          <div className="hero__bottom">
            <div className="hero__text reveal" style={{'--d': '.15s'}}>
              <p>I design digital products and brand experiences that are clear, bold and built around people.</p>
              <div className="hero__cta">
                <a className="btn btn--dark" href="/work">View my work <span className="btn__ico"><svg width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 10.5l7-7M4.5 3.5h6v6"/></svg></span></a>
                <a className="btn btn--white" href="mailto:karolinakielarx@gmail.com">Get in touch</a>
              </div>
            </div>
            <div className="lab reveal" style={{'--d': '.3s'}}>
              <div className="lab__top"><b>KARO LAB.</b><span className="lab__tag">EXPERIMENT 001</span></div>
              <div className="lab__img"><img width={328} height={406} src="/assets/img/karolab-hero.webp" style={{objectPosition: '50% 80%'}} alt="KARO LAB motion blur experiment preview" loading="eager" /></div>
              <h2>Give your image a little motion.</h2>
              <p>Upload. Experiment. Download.</p>
              <div className="lab__row"><button type="button" className="btn btn--orange" data-lab-open>Try KARO LAB.</button><a className="lab__link" href="/karo-lab">Explore the lab →</a></div>
            </div>
          </div>
        </div>
      </section>


      <section className="logos" aria-label="Clients">
        <p className="reveal">Trusted to bring ideas to life</p>
        <div className="marquee reveal-fade" id="logos" hidden={true}>
          <div className="marquee__track"><div className="marquee__set"><img src="/assets/img/logos-strip.webp" srcSet="/assets/img/logos-strip-2000.webp 2000w, /assets/img/logos-strip.webp 7961w" sizes="(max-width:720px) 200vw, 140vw" width={7961} height={62} alt="Client logos" id="logosImg" /></div></div>
        </div>
      </section>


      <section className="intro">
        <div className="intro__row">
          <div className="me reveal">
            <div className="me__top">
              <div className="avatar"><img src="/assets/img/avatar.webp" alt="Karolina Kielar" width={72} height={72} /></div>
              <a className="pill" href="mailto:karolinakielarx@gmail.com"><i></i>karolinakielarx@gmail.com</a>
            </div>
            <p className="me__cap">Karolina Kielar<span>a designer who turns complex ideas<br />into clear, bold digital experiences.</span></p>
          </div>
          <p className="intro__text reveal" style={{'--d': '.1s'}}>I’m a UI/UX and graphic designer who enjoys working across different fields and exploring new industries.<br />I approach every project with curiosity and a clear plan, looking for ideas that feel distinctive, look great and, most importantly, work.</p>
        </div>
        <div className="about">
          <div className="about__col reveal"><span className="tag">Role</span><div className="about__lines"><span>UI/UX & Visual Designer</span></div></div>
          <div className="about__col reveal" style={{'--d': '.08s'}}><span className="tag">Services</span><div className="about__lines"><span>UI/UX Design</span><span>Graphic Design</span><span>Content Creation</span></div></div>
          <div className="about__col reveal" style={{'--d': '.16s'}}><span className="tag">Experience</span><div className="about__lines"><span>8 years</span></div></div>
          <div className="about__col reveal" style={{'--d': '.24s'}}><span className="tag">Based in</span><div className="about__lines"><span>Kraków, Poland</span></div></div>
        </div>
      </section>


      <section className="work" id="work">
        <div className="sec-head reveal"><span className="eyebrow">Portfolio</span><h2 className="h2">Selected work</h2></div>
        <div className="work__grid">
          <a className="card reveal" href="/work/ft-alternatives" style={{background: '#2f5bd8'}}><img width={1100} height={1009} src="/assets/img/work/ft.webp" srcSet="/assets/img/work/ft-700.webp 700w, /assets/img/work/ft.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="Alternatives by Franklin Templeton website on a tablet" loading="lazy" /><span className="card__tag">Fintech</span><div className="card__bar"><span>Alternatives by<br />Franklin Templeton</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{'--d': '.08s', background: '#2a2320'}} href="/work/deer-design"><img width={1100} height={733} src="/assets/img/work/deer.webp" srcSet="/assets/img/work/deer-700.webp 700w, /assets/img/work/deer.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="Deer Design website on a smartphone" loading="lazy" /><span className="card__tag">Interior Design</span><div className="card__bar"><span>Deer Design</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{'--d': '.16s', background: '#0b4a4d'}} href="/work/rapala"><img width={1009} height={1100} src="/assets/img/work/rapala.webp" srcSet="/assets/img/work/rapala-700.webp 700w, /assets/img/work/rapala.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="Rapala Travel Concierge website on a tablet" loading="lazy" /><span className="card__tag">Travel</span><div className="card__bar"><span>Rapala</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{background: '#b79cf2'}} href="/work/monsoon"><img width={1100} height={619} src="/assets/img/work/monsoon.webp" srcSet="/assets/img/work/monsoon-700.webp 700w, /assets/img/work/monsoon.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="Monsoon website on a smartphone" loading="lazy" /><span className="card__tag">Marketing</span><div className="card__bar"><span>MONSOON</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{'--d': '.08s', background: '#1b1a2e'}} href="/work/partners"><img width={1100} height={824} src="/assets/img/work/partners.webp" srcSet="/assets/img/work/partners-700.webp 700w, /assets/img/work/partners.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="&Partners website on a tablet" loading="lazy" /><span className="card__tag">Wealth Management</span><div className="card__bar"><span>&Partners</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{'--d': '.16s', background: '#a9c97a'}} href="/work/zielony-parapet"><img width={1100} height={886} src="/assets/img/work/zielony.webp" srcSet="/assets/img/work/zielony-700.webp 700w, /assets/img/work/zielony.webp 1100w" sizes="(max-width:720px) 90vw, 520px" style={{objectPosition: '88% 50%'}} alt="Zielony Parapet shop on a smartphone" loading="lazy" /><span className="card__tag">E-commerce</span><div className="card__bar"><span>Zielony Parapet</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{background: '#9fb2f4'}} href="/work/chemence"><img width={1100} height={715} src="/assets/img/work/chemence.webp" srcSet="/assets/img/work/chemence-700.webp 700w, /assets/img/work/chemence.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="Chemence Medical website on a laptop" loading="lazy" /><span className="card__tag">Medical</span><div className="card__bar"><span>Chemence Medical</span><span className="btn btn--orange">See more</span></div></a>
          <a className="card reveal" style={{'--d': '.08s', background: '#17123a'}} href="/work/ktis"><img width={1100} height={619} src="/assets/img/work/ktis.webp" srcSet="/assets/img/work/ktis-700.webp 700w, /assets/img/work/ktis.webp 1100w" sizes="(max-width:720px) 90vw, 520px" alt="KTIS 98.5 website on laptops" loading="lazy" /><span className="card__tag">Media</span><div className="card__bar"><span>KTIS</span><span className="btn btn--orange">See more</span></div></a>
          <div className="card card--text reveal" style={{'--d': '.16s'}}>
            <h2>Curious about my approach?</h2>
            <div><p>Not every project makes it into my public portfolio. Some of my work involves confidential products, complex UX challenges and behind-the-scenes design processes.</p><p>I’d be happy to share more selected={true} projects and insights privately.</p>
      </div>
            <div className="card__bar card__bar--txt"><span>Portfolio</span><a className="btn btn--orange" href="mailto:karolinakielarx@gmail.com">See more</a></div>
          </div>
        </div>
      </section>


      <section className="services" id="services">
        <div className="sec-head reveal"><span className="eyebrow">What I do</span><h2 className="h2">My services</h2></div>
        <div className="svc-grid">

          <article className="svc reveal">
            <div className="pv" aria-hidden="true"><svg viewBox="0 0 578 250" width={578} height={250} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label=""><defs><pattern id="ui-dots" width={22} height={22} patternUnits="userSpaceOnUse"><rect width={2} height={2} fill="#D6D4CE"/></pattern><filter id="ui-sh" x="-30%" y="-30%" width="165%" height="175%" colorInterpolationFilters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="12" result="b1"/><feOffset in="b1" dy="10" result="o1"/><feFlood floodColor="#332619" floodOpacity=".1"/><feComposite in2="o1" operator="in" result="s1"/><feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b2"/><feOffset in="b2" dy="2" result="o2"/><feFlood floodColor="#332619" floodOpacity=".06"/><feComposite in2="o2" operator="in" result="s2"/><feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="ui-clip"><rect width={578} height={250} rx="24"/></clipPath><linearGradient id="ui-g0" x1="261.838" y1="94.9699" x2="310.159" y2="176.238" gradientUnits="userSpaceOnUse"><stop stopColor="#EBD9FF"/><stop offset="0.5" stopColor="#FFB591"/><stop offset="1" stopColor="#F5701F"/></linearGradient></defs><g clipPath="url(#ui-clip)"><rect width={578} height={250} rx="24" fill="#F5F5F3"/><rect width={578} height={250} fill="url(#ui-dots)"/><rect x="24.5" y="24.5" width={141} height={39} rx="19.5" fill="white" stroke="#E5E7EB"/><circle cx="47" cy="44" r="4" fill="#FB6015"/><text fill="#121212" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="14" fontWeight="500"><tspan x="59" y="48.844">UI/UX Design</tspan></text><g className="fl fl1" filter="url(#ui-sh)"><rect x="36" y="100" width={150} height={132} rx="16" transform="rotate(5 36 100)" fill="white"/><rect x="46.9082" y="113" width={126} height={56} rx="8" transform="rotate(5 46.9082 113)" fill="#ECEBE7"/><path d="M46.9085 113L167.548 179.769M172.429 123.982L42.0278 168.787" strokeLinecap="round" stroke="#D6D4CE"/><rect x="40.9824" y="180.741" width={96} height={7} rx="3.5" transform="rotate(5 40.9824 180.741)" fill="#DCDAD4"/><rect x="39.7617" y="194.688" width={70} height={7} rx="3.5" transform="rotate(5 39.7617 194.688)" fill="#DCDAD4"/><rect x="38.3672" y="210.627" width={60} height={14} rx="7" transform="rotate(5 38.3672 210.627)" fill="white" stroke="#BDBAB2" strokeDasharray="3 3"/></g><text fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="9" fontWeight="500" letterSpacing="0.06em"><tspan x="44" y="92.614">WIREFRAME</tspan></text><path d="M190 150C190.392 149.404 190.782 148.818 191.17 148.24M258 128C257.398 127.629 256.8 127.267 256.207 126.914M193.536 144.803C194.361 143.634 195.176 142.508 195.985 141.424M198.526 138.121C199.417 137.001 200.3 135.933 201.174 134.914M203.974 131.797C204.964 130.747 205.945 129.762 206.918 128.84M210.041 126.077C211.158 125.159 212.267 124.324 213.371 123.569M216.937 121.396C218.205 120.718 219.469 120.144 220.732 119.668M224.729 118.489C226.101 118.194 227.476 118.01 228.859 117.93M233.027 118C234.387 118.12 235.76 118.333 237.148 118.634M241.172 119.731C242.458 120.15 243.76 120.636 245.082 121.186M248.887 122.914C250.101 123.509 251.334 124.151 252.586 124.838" strokeWidth="1.6" strokeLinecap="round" stroke="#F75E02"/><path d="M250 120L259 129L248 134" strokeWidth="1.6" strokeLinecap="round" stroke="#F75E02"/><g className="fl fl2" filter="url(#ui-sh)"><rect x="263" y="35.2112" width={176} height={184} rx="16" transform="rotate(-3 263 35.2112)" fill="white"/><circle cx="289.274" cy="58.8685" r="11" fill="#E3CCFF"/><text transform="translate(307.672 46.8892) rotate(-3)" fill="#121212" xmlSpace="preserve" fontFamily="Manrope" fontSize="11" fontWeight="600" letterSpacing="0em"><tspan x="0" y="11.713">Welcome back</tspan></text><text transform="translate(308.457 61.8687) rotate(-3)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Manrope" fontSize="8" letterSpacing="0em"><tspan x="0" y="8.564">Pick up where you left off</tspan></text><rect x="279.598" y="84.4099" width={148} height={66} rx="12" transform="rotate(-3 279.598 84.4099)" fill="url(#ui-g0)"/><text transform="translate(293.465 119.733) rotate(-3)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="14" fontWeight="600" letterSpacing="0em"><tspan x="0" y="14.862">Next step</tspan></text><rect className="cb" x="283.68" y="162.303" width={92} height={30} rx="15" transform="rotate(-3 283.68 162.303)" fill="#F75E02"/><text transform="translate(304.071 169.245) rotate(-3)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="11" fontWeight="600" letterSpacing="0em"><tspan x="0" y="11.713">Continue</tspan></text><rect className="tg" x="387.852" y="162.852" width={28} height={16} rx="8" transform="rotate(-3 387.852 162.852)" fill="#F75E02"/><circle className="kn" cx="408.243" cy="169.794" r="6" fill="white"/><rect x="285.668" y="200.251" width={60} height={6} rx="3" transform="rotate(-3 285.668 200.251)" fill="#ECEBE7"/></g><g className="fl fl3" filter="url(#ui-sh)"><rect x="456" y="150" width={104} height={64} rx="14" transform="rotate(3 456 150)" fill="white"/><path d="M474.717 175.014L538.629 178.363" strokeWidth="2" strokeLinecap="round" stroke="#E3E1DB"/><circle cx="474.717" cy="175.014" r="6" fill="#1B1714"/><circle className="fd" cx="508.67" cy="176.793" r="8" fill="#F75E02"/><circle cx="538.629" cy="178.363" r="6" fill="#E3E1DB"/><text transform="translate(467.887 190.678) rotate(3)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="8" fontWeight="500" letterSpacing="0.06em"><tspan x="0" y="7.768">FLOW</tspan></text></g></g></svg></div>
            <div className="svc__row"><h3>UI/UX Design</h3><span className="svc__n">01</span></div>
            <p className="svc__d">Research-led interfaces and product flows, from structure and wireframes to a polished, consistent UI.</p>
            <hr />
            <ol><li>Discovery Workshops</li><li>User research & Information architecture</li><li>UI design</li><li>Wireframes & prototypes</li><li>Design systems</li></ol>
          </article>

          <article className="svc reveal" style={{'--d': '.1s'}}>
            <div className="pv" aria-hidden="true"><svg viewBox="0 0 578 250" width={578} height={250} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label=""><defs><pattern id="gr-dots" width={22} height={22} patternUnits="userSpaceOnUse"><rect width={2} height={2} fill="#D6D4CE"/></pattern><filter id="gr-sh" x="-30%" y="-30%" width="165%" height="175%" colorInterpolationFilters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="12" result="b1"/><feOffset in="b1" dy="10" result="o1"/><feFlood floodColor="#332619" floodOpacity=".1"/><feComposite in2="o1" operator="in" result="s1"/><feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b2"/><feOffset in="b2" dy="2" result="o2"/><feFlood floodColor="#332619" floodOpacity=".06"/><feComposite in2="o2" operator="in" result="s2"/><feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="gr-clip"><rect width={578} height={250} rx="24"/></clipPath><clipPath id="gr-c2"><rect x="44" y="80" width={112} height={150} rx="14" transform="rotate(6 44 80)"/></clipPath><linearGradient id="gr-g0" x1="30.56" y1="104" x2="137.137" y2="163.683" gradientUnits="userSpaceOnUse"><stop stopColor="#EBD9FF"/><stop offset="0.5" stopColor="#FFB591"/><stop offset="1" stopColor="#F5701F"/></linearGradient></defs><g clipPath="url(#gr-clip)"><rect width={578} height={250} rx="24" fill="#F5F5F3"/><rect width={578} height={250} fill="url(#gr-dots)"/><rect x="24.5" y="24.5" width={155} height={39} rx="19.5" fill="white" stroke="#E5E7EB"/><circle cx="47" cy="44" r="4" fill="#FB6015"/><text fill="#121212" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="14" fontWeight="500"><tspan x="59" y="48.844">Graphic Design</tspan></text><g className="fl fl1" filter="url(#gr-sh)"><g clipPath="url(#gr-c2)"><rect x="44" y="80" width={112} height={150} rx="14" transform="rotate(6 44 80)" fill="white"/><rect x="44" y="80" width={112} height={150} transform="rotate(6 44 80)" fill="url(#gr-g0)"/><text transform="translate(47.0044 160) rotate(6)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="30" fontWeight="bold" letterSpacing="0em"><tspan x="0" y="31.99">Bold</tspan></text><text transform="translate(44.2857 185.858) rotate(6)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="30" fontWeight="bold" letterSpacing="0em"><tspan x="0" y="31.99">ideas.</tspan></text><text transform="translate(54.6799 93.1886) rotate(6)" fill="white" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="8" fontWeight="500" letterSpacing="0.08em"><tspan x="0" y="7.768">POSTER</tspan></text></g></g><g className="fl fl2" filter="url(#gr-sh)"><rect x="196" y="30" width={156} height={112} rx="16" transform="rotate(-3 196 30)" fill="white"/><text transform="translate(212.292 35.1544) rotate(-3)" fill="#121212" xmlSpace="preserve" fontFamily="Manrope" fontSize="66" fontWeight="600" letterSpacing="-0.03em"><tspan x="0" y="70.278">Aa</tspan></text><text transform="translate(216.479 115.045) rotate(-3)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="8" fontWeight="500" letterSpacing="0.06em"><tspan x="0" y="7.768">MANROPE · SEMIBOLD</tspan></text></g><g className="fl fl3" filter="url(#gr-sh)"><rect x="188" y="152" width={204} height={78} rx="16" transform="rotate(2 188 152)" fill="white"/><circle className="sw" style={{'--i': '1'}} cx="215.969" cy="181.994" r="15" fill="#F75E02"/><text transform="translate(200.177 204.457) rotate(2)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="7" letterSpacing="0em"><tspan x="0" y="6.922">F75E02</tspan></text><circle className="sw" style={{'--i': '2'}} cx="253.948" cy="183.321" r="15" fill="#FFB591"/><text transform="translate(238.154 205.783) rotate(2)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="7" letterSpacing="0em"><tspan x="0" y="6.922">FFB591</tspan></text><circle className="sw" style={{'--i': '3'}} cx="291.924" cy="184.647" r="15" fill="#E3CCFF"/><text transform="translate(276.13 207.109) rotate(2)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="7" letterSpacing="0em"><tspan x="0" y="6.922">E3CCFF</tspan></text><circle className="sw" style={{'--i': '4'}} cx="329.901" cy="185.973" r="15" fill="#ADD5DF"/><text transform="translate(314.107 208.435) rotate(2)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="7" letterSpacing="0em"><tspan x="0" y="6.922">ADD5DF</tspan></text><circle className="sw" style={{'--i': '5'}} cx="367.878" cy="187.299" r="15" fill="#1B1714"/><text transform="translate(352.084 209.762) rotate(2)" fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="7" letterSpacing="0em"><tspan x="0" y="6.922">1B1714</tspan></text></g><g className="fl fl4" filter="url(#gr-sh)"><rect x="430" y="48" width={92} height={92} rx="24" transform="rotate(-6 430 48)" fill="#1B1714"/><circle className="lg" cx="480.555" cy="88.9398" r="30" fill="#F75E02"/><g strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" stroke="white"><path d="M468.939 74.0726L472.284 105.897"/><path d="M470.716 90.9795L486.84 72.1911"/><path d="M476.265 86.3743L492.174 103.807"/></g></g><text fill="#5F5C59" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="8" fontWeight="500" letterSpacing="0.08em"><tspan x="446" y="155.768">LOGO</tspan></text><g className="fl fl5" filter="url(#gr-sh)"><rect x="442" y="170" width={112} height={64} rx="10" transform="rotate(4 442 170)" fill="white"/><rect x="451.139" y="182.668" width={28} height={5} rx="2.5" transform="rotate(4 451.139 182.668)" fill="#F75E02"/><rect x="450.301" y="194.639" width={70} height={5} rx="2.5" transform="rotate(4 450.301 194.639)" fill="#DCDAD4"/><rect x="449.604" y="204.615" width={50} height={5} rx="2.5" transform="rotate(4 449.604 204.615)" fill="#ECEBE7"/><circle cx="532.563" cy="222.445" r="8" fill="#E3CCFF"/></g></g></svg></div>
            <div className="svc__row"><h3>Graphic Design</h3><span className="svc__n">02</span></div>
            <p className="svc__d">Visual identities, campaign graphics and layouts that keep a brand recognisable.</p>
            <hr />
            <ol><li>Brand strategy & communication</li><li>Visual identity design</li><li>Art direction</li><li>Marketing & campaign design</li><li>Print design</li></ol>
          </article>

          <article className="svc svc--wide reveal">
            <div className="pv" aria-hidden="true"><svg viewBox="0 0 609 250" width={609} height={250} fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label=""><defs><pattern id="ct-dots" width={22} height={22} patternUnits="userSpaceOnUse"><rect width={2} height={2} fill="#D6D4CE"/></pattern><filter id="ct-sh" x="-30%" y="-30%" width="165%" height="175%" colorInterpolationFilters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="12" result="b1"/><feOffset in="b1" dy="10" result="o1"/><feFlood floodColor="#332619" floodOpacity=".1"/><feComposite in2="o1" operator="in" result="s1"/><feGaussianBlur in="SourceAlpha" stdDeviation="2" result="b2"/><feOffset in="b2" dy="2" result="o2"/><feFlood floodColor="#332619" floodOpacity=".06"/><feComposite in2="o2" operator="in" result="s2"/><feMerge><feMergeNode in="s1"/><feMergeNode in="s2"/><feMergeNode in="SourceGraphic"/></feMerge></filter><clipPath id="ct-clip"><rect width={609} height={250} rx="24"/></clipPath><clipPath id="ct-c2"><rect x="30" y="98" width={184} height={126} rx="16" transform="rotate(3 30 98)"/></clipPath><clipPath id="ct-c3"><rect x="484" y="34" width={100} height={190} rx="20" transform="rotate(-5 484 34)"/></clipPath><linearGradient id="ct-g0" x1="18.8415" y1="134.805" x2="49.9254" y2="208.331" gradientUnits="userSpaceOnUse"><stop stopColor="#EBD9FF"/><stop offset="0.5" stopColor="#FFB591"/><stop offset="1" stopColor="#F5701F"/></linearGradient><linearGradient id="ct-g1" x1="222.108" y1="84.6197" x2="296.128" y2="147.537" gradientUnits="userSpaceOnUse"><stop stopColor="#FFB591"/><stop offset="0.5" stopColor="#F75E02"/><stop offset="1" stopColor="#F5701F"/></linearGradient><linearGradient id="ct-g2" x1="364.084" y1="141.695" x2="435.965" y2="200.507" gradientUnits="userSpaceOnUse"><stop stopColor="#2A2522"/><stop offset="0.5" stopColor="#1B1714"/><stop offset="1" stopColor="#0E0E10"/></linearGradient><linearGradient id="ct-g3" x1="510.514" y1="84.7344" x2="582.297" y2="133.8" gradientUnits="userSpaceOnUse"><stop stopColor="#EBD9FF"/><stop offset="1" stopColor="#FFB591"/></linearGradient></defs><g clipPath="url(#ct-clip)"><rect x="24.5" y="24.5" width={162} height={39} rx="19.5" fill="white" stroke="#E5E7EB"/><circle cx="47" cy="44" r="4" fill="#FB6015"/><text fill="#121212" xmlSpace="preserve" fontFamily="Space Grotesk" fontSize="14" fontWeight="500"><tspan x="59" y="48.844">Content Creator</tspan></text><g className="fl fl1" filter="url(#ct-sh)"><g clipPath="url(#ct-c2)"><rect x="30" y="98" width={184} height={126} rx="16" transform="rotate(3 30 98)" fill="white"/><rect x="30" y="98" width={184} height={20} transform="rotate(3 30 98)" fill="#F5F5F3"/><circle cx="40.4619" cy="108.562" r="3" fill="#F75E02"/><circle cx="50.4483" cy="109.085" r="3" fill="#E3CCFF"/><circle cx="60.4346" cy="109.609" r="3" fill="#ADD5DF"/><rect x="38.5215" y="126.485" width={164} height={52} rx="8" transform="rotate(3 38.5215 126.485)" fill="url(#ct-g0)"/><text transform="translate(47.7745 140.989) rotate(3)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="18" fontWeight="800" letterSpacing="0em"><tspan x="0" y="19.394">Hello.</tspan></text><rect x="35.2754" y="188.4" width={70} height={6} rx="3" transform="rotate(3 35.2754 188.4)" fill="#DCDAD4"/><rect x="34.6484" y="200.384" width={110} height={6} rx="3" transform="rotate(3 34.6484 200.384)" fill="#ECEBE7"/><rect x="153.01" y="196.573" width={46} height={18} rx="9" transform="rotate(3 153.01 196.573)" fill="#111111"/></g></g><g className="fl fl2" filter="url(#ct-sh)"><rect x="222" y="37" width={122} height={156} rx="16" transform="rotate(-4 222 37)" fill="white"/><circle cx="241.212" cy="53.7005" r="8" fill="#111111"/><text transform="translate(254.759 46.7385) rotate(-4)" fill="#121212" xmlSpace="preserve" fontFamily="Manrope" fontSize="8" fontWeight="600" letterSpacing="0em"><tspan x="0" y="8.564">@yourbrand</tspan></text><rect x="234.348" y="70.2197" width={102} height={90} rx="10" transform="rotate(-4 234.348 70.2197)" fill="url(#ct-g1)"/><text transform="translate(245 127.79) rotate(-4)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="16" fontWeight="600" letterSpacing="0em"><tspan x="0" y="17.128">Case study</tspan></text><circle className="pd" cx="246.659" cy="174.615" r="5" fill="#F75E02"/><rect x="257.494" y="171.853" width={36} height={5} rx="2.5" transform="rotate(-4 257.494 171.853)" fill="#DCDAD4"/></g><g className="fl fl3" filter="url(#ct-sh)"><rect x="368" y="93" width={116} height={140} rx="16" transform="rotate(4 368 93)" fill="white"/><circle cx="384.7" cy="112.212" r="8" fill="#111111"/><text transform="translate(399.085 107.203) rotate(4)" fill="#121212" xmlSpace="preserve" fontFamily="Manrope" fontSize="8" fontWeight="600" letterSpacing="0em"><tspan x="0" y="8.564">@yourbrand</tspan></text><rect x="375.604" y="127.615" width={96} height={88} rx="10" transform="rotate(4 375.604 127.615)" fill="url(#ct-g2)"/><text transform="translate(379.552 162.767) rotate(4.33363)" fill="white" xmlSpace="preserve" fontFamily="Manrope" fontSize="18" fontWeight="600"><tspan x="0" y="16.894">Behind</tspan><tspan x="0" y="36.894">our brand</tspan></text></g><g className="fl fl4" filter="url(#ct-sh)"><g clipPath="url(#ct-c3)"><rect x="484" y="34" width={100} height={190} rx="20" transform="rotate(-5 484 34)" fill="white"/><rect x="492" y="46.321" width={26} height={3} rx="1.5" transform="rotate(-5 492 46.321)" fill="#111111"/><rect x="520.889" y="43.7937" width={26} height={3} rx="1.5" transform="rotate(-5 520.889 43.7937)" fill="#DCDAD4"/><rect x="549.779" y="41.2661" width={26} height={3} rx="1.5" transform="rotate(-5 549.779 41.2661)" fill="#DCDAD4"/><rect x="491.895" y="55.3933" width={88} height={162} rx="14" transform="rotate(-5 491.895 55.3933)" fill="url(#ct-g3)"/><text transform="translate(510.398 152.149) rotate(-5)" fill="#121212" xmlSpace="preserve" fontFamily="Manrope" fontSize="13" fontWeight="600" letterSpacing="0em"><tspan x="0" y="13.979">Which one</tspan></text><text transform="translate(511.792 168.088) rotate(-5)" fill="#121212" xmlSpace="preserve" fontFamily="Manrope" fontSize="13" fontWeight="600" letterSpacing="0em"><tspan x="0" y="13.979">do you like?</tspan></text><rect x="513.885" y="191.997" width={68} height={16} rx="8" transform="rotate(-5 513.885 191.997)" fill="#F75E02"/></g></g></g></svg></div>
            <div className="svc__body">
              <div className="svc__row"><h3>Content Creation</h3><span className="svc__n">03</span></div>
              <p className="svc__d">Visual content and creative assets for websites <span style={{whiteSpace: 'nowrap'}}>and social channels.</span></p>
              <hr />
              <ol><li>Photo & video content</li><li>Product & advertising content</li><li>Social media content (reels, shorts & assets)</li></ol>
            </div>
          </article>

        </div>
      </section>


      <section className="process" id="process">
        <div className="process__head">
          <div className="reveal"><span className="eyebrow">My process</span><h2 className="h2" style={{marginTop: '20px', fontSize: '48px', lineHeight: '1.1'}}>A clear process, from call to handoff</h2><p>Six steps that keep every project focused, transparent and easy to build.</p></div>
          <div className="arrows reveal">
            <button type="button" className="arrow" id="prev" aria-label="Previous step"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12H4M10 6l-6 6 6 6"/></svg></button>
            <button type="button" className="arrow" id="next" aria-label="Next step"><svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg></button>
          </div>
        </div>
        <div className="steps" id="steps" tabIndex={0} aria-label="Process steps">
          <article className="step is-active"><div className="step__top"><span className="step__n">01</span><span className="step__tag">Discovery</span></div><div><h3>Discovery & Research</h3><p>I start by getting to know your business, goals and audience. We discuss the project, review the brief and gather everything needed to set a clear direction.</p></div></article>
          <article className="step"><div className="step__top"><span className="step__n">02</span><span className="step__tag">Discovery</span></div><div><h3>Strategy & Structure</h3><p>I organise the content, define the website structure and plan how users will navigate through it.</p></div></article>
          <article className="step"><div className="step__top"><span className="step__n">03</span><span className="step__tag">UX</span></div><div><h3>UX & Wireframes</h3><p>I map out key sections and create wireframes to plan the layout, content and user experience before moving into visual design.</p></div></article>
          <article className="step"><div className="step__top"><span className="step__n">04</span><span className="step__tag">UX</span></div><div><h3>Visual Direction</h3><p>I explore visual concepts, colours, typography and references to find a direction that reflects your brand and makes the website stand out.</p></div></article>
          <article className="step"><div className="step__top"><span className="step__n">05</span><span className="step__tag">UX</span></div><div><h3>UI Design & Responsive Layout</h3><p>I turn the chosen direction into a complete website design, refining every detail and adapting layouts for desktop and mobile.</p></div></article>
          <article className="step"><div className="step__top"><span className="step__n">06</span><span className="step__tag">UI</span></div><div><h3>Final Handoff</h3><p>I prepare the final files, organise the design and hand everything over, so the project is ready for development.</p></div></article>
        </div>
      </section>


      <section className="insp" aria-label="What inspires me">
        <div className="tiles-m">
          <div className="tile float" style={{'--cx': '246', '--cy': '182', '--s': '170px', '--r': '-6deg'}}><img width={300} height={300} src="/assets/img/inspo/music.webp" alt="Fontaines D.C." loading="lazy" /><div className="tile__lab"><small>MUSIC</small>Fontaines D.C.</div></div>
          <div className="tile float" style={{'--cx': '1111', '--cy': '177', '--s': '140px', '--r': '5deg', '--fd': '-3s', '--bg-t': 'linear-gradient(135deg,#9d1a28,#4a0b14)'}}><img width={640} height={360} src="/assets/img/inspo/film.webp" alt="Twin Peaks" loading="lazy" /><div className="tile__lab"><small>FILM</small>Twin Peaks</div></div>
          <div className="tile float" style={{'--cx': '1207', '--cy': '586', '--s': '180px', '--r': '-4deg', '--fd': '-5s', '--bg-t': 'linear-gradient(135deg,#e9a8a0,#8a4f5a)'}}><img width={567} height={640} src="/assets/img/inspo/photo.webp" alt="Elizaveta Porodina" loading="lazy" /><div className="tile__lab"><small>PHOTO</small>Elizaveta Porodina</div></div>
          <div className="tile float" style={{'--cx': '281', '--cy': '644', '--s': '150px', '--r': '6deg', '--fd': '-7s', '--bg-t': 'linear-gradient(135deg,#d3541f,#5a1710)'}}><img width={480} height={640} src="/assets/img/inspo/art.webp" alt="Zieta" loading="lazy" /><div className="tile__lab"><small>ART</small>Zieta</div></div>
        </div>
        <div className="tile tile--sm float" style={{'--cx': '484', '--cy': '166', '--s': '56px', '--r': '-8deg', '--fd': '-2s'}}><img width={244} height={300} src="/assets/img/inspo/accent-1.webp" alt="" aria-hidden="true" loading="lazy" /></div>
        <div className="tile tile--sm float" style={{'--cx': '1007', '--cy': '509', '--s': '64px', '--r': '-7deg', '--fd': '-4s', '--bg-t': 'linear-gradient(135deg,#a7a56a,#6b6a3a)'}}><img width={260} height={300} src="/assets/img/inspo/accent-2.webp" alt="" aria-hidden="true" loading="lazy" /></div>
        <div className="tile tile--sm float" style={{'--cx': '486', '--cy': '521', '--s': '48px', '--r': '6deg', '--fd': '-6s', '--bg-t': 'linear-gradient(135deg,#e07a35,#b3501d)'}}><img width={237} height={300} src="/assets/img/inspo/accent-3.webp" alt="" aria-hidden="true" loading="lazy" /></div>
        <div className="insp__c">
          <span className="eyebrow reveal">What inspires me</span>
          <blockquote className="reveal" style={{'--d': '.08s'}}>What matters most to me are the things and people who <em>inspire me</em></blockquote>
          <a className="btn btn--dark reveal" style={{'--d': '.16s'}} href="/about">Learn more about me <span className="btn__ico"><svg width={14} height={14} viewBox="0 0 14 14" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3.5 10.5l7-7M4.5 3.5h6v6"/></svg></span></a>
        </div>
      </section>


      <section className="testi" aria-label="Testimonials">
        <div className="testi__head reveal"><span className="eyebrow">Kind words</span><h2>What my clients say about me</h2></div>
        <div className="t-cards">
          <figure className="tcard reveal" style={{marginInline: '0', marginBottom: '0'}}>
            <div className="tcard__top"><span className="counter">01 / 03</span><i className="acc"></i></div>
            <h3>“Quality, precision, and time efficiency.”</h3>
            <p>We are absolutely thrilled with Karolina’s work – the quality, precision, and time efficiency exceeded our expectations. Every design and proposed solution precisely aligns with our requirements. Karolina’s attention to detail and ability to deliver accurate solutions has made a significant impact on our projects, and we couldn’t be happier with the results.</p>
            <footer><img className="ini-img" src="/assets/img/testi/sands.svg" width={46} height={46} alt="Sands Capital" loading="lazy" decoding="async" /><div><b>Paula (Lattanzi) Brennan</b><small>Sands Capital</small></div></footer>
          </figure>
          <figure className="tcard reveal" style={{'--d': '.1s', marginInline: '0', marginBottom: '0'}}>
            <div className="tcard__top"><span className="counter">02 / 03</span><i className="acc"></i></div>
            <h3>“Absolute superstars.”</h3>
            <p>The entire product team, including Karolina, are absolute superstars. Together, they delivered a tailored product design that surpassed our expectations. Kudos to the team for their exceptional work!</p>
            <footer><img className="ini-img" src="/assets/img/testi/landlord.svg" width={46} height={46} alt="Landlord & Tenant Protection" loading="lazy" decoding="async" /><div><b>Donnamarie Robertson</b><small>Landlord & Tenant Protection</small></div></footer>
          </figure>
          <figure className="tcard reveal" style={{'--d': '.2s', marginInline: '0', marginBottom: '0'}}>
            <div className="tcard__top"><span className="counter">03 / 03</span><i className="acc"></i></div>
            <h3>“Nothing short of fabulous.”</h3>
            <p>Karolina’s design work is nothing short of fabulous – precisely as requested and impeccably executed. The site now exudes an elegance that perfectly captures our vision. Thank you, Karolina, for delivering a solution that not only meets but exceeds our expectations.</p>
            <footer><img className="ini-img" src="/assets/img/testi/wellmune.svg" width={45} height={45} alt="Wellmune" loading="lazy" decoding="async" /><div><b>Lori Moreland Dittyz</b><small>Wellmune</small></div></footer>
          </figure>
        </div>
      </section>


      <div className="seam" aria-hidden="true">
        <div className="band">
          <div className="band__track" id="bandTrack">
            <div className="band__set">
              <span>UI/UX Design</span><i>*</i><span>Graphic Design</span><i>*</i><span>Content Creation</span><i>*</i><span>User Research</span><i>*</i><span>Personas</span><i>*</i><span>Information Architecture</span><i>*</i><span>Wireframing</span><i>*</i><span>User Flows</span><i>*</i><span>Prototyping</span><i>*</i><span>Design Systems</span><i>*</i><span>Handoff</span><i>*</i>
            </div>
          </div>
        </div>
      </div>


      <section className="cta" id="contact">
        <div className="hero__bg" aria-hidden="true"><i className="blob blob--red"></i><i className="blob blob--gold"></i><i className="blob blob--pink"></i><i className="blob blob--orange" style={{left: '20%', top: '30%'}}></i></div>
        <div className="hero__grain" aria-hidden="true"></div>
        <div className="cta__card reveal">
          <div className="portrait"><img width={1000} height={1355} src="/assets/img/portrait.webp" srcSet="/assets/img/portrait-480.webp 480w, /assets/img/portrait-800.webp 800w, /assets/img/portrait.webp 1000w" sizes="(max-width:720px) 42vw, 280px" alt="Karolina Kielar" loading="lazy" /><span>Karo</span></div>
          <div className="cta__text">
            <span className="avail--chip"><i className="dot"></i>Available for projects</span>
            <h2>Have a project in mind? Let’s make it happen.</h2>
            <a className="btn btn--dark" href="mailto:karolinakielarx@gmail.com" style={{padding: '0 28px'}}>Email me</a>
          </div>
        </div>
        <div className="cta__wrap"><div className="big reveal-fade" aria-hidden="true"><span>Let’s </span><span>talk</span><span>.</span></div><h2 className="sr-only">Let’s talk</h2></div>
      </section>
    </main>
  );
}
