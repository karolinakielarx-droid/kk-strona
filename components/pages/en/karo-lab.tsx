export default function KaroLabPage() {
  return (
    <main id="main">
      <h1 className="sr-only">KARO LAB</h1>
      <section className="story lstory">
        <div className="story__l reveal"><img className="lstack" src="/assets/img/lab-stack.webp" fetchPriority="high" decoding="async" alt="A stack of photographs by Karolina Kielar" width={300} height={309} /></div>
        <div className="story__r">
          <p className="story__lead reveal">Photography is an essential part of my creative process. It inspires the way I see colours, light, movement and visual composition.</p>
          <div className="story__cols reveal" style={{'--d': '.1s'}}>
            <p>I love experimenting with my camera, exploring different styles and techniques that bring unexpected results. Sometimes I recreate these effects while editing, simply because I enjoy seeing how far I can push an image.</p>
            <p>KARO LAB started from one of these experiments. I wanted to create a tool inspired by my own photography needs, starting with one of my favourite techniques: motion blur.</p>
          </div>
        </div>
      </section>

      <section className="asec ltry" id="try">
        <div className="asec__l reveal"><span className="eyebrow">Motion blur</span><h2>Try KARO LAB.</h2></div>
        <div className="ltry__c">
          <p className="ltry__lead reveal">Upload your own photo, experiment with camera movement or layered motion and create your own motion blur effect. No generative AI, just image processing and creative control.</p>
          <div className="ltool reveal" style={{'--d': '.1s'}}>
            <div className="ltool__ba">
              <figure><img width={557} height={1000} src="/assets/img/lab-before.webp" alt="Photo before the motion blur effect" loading="lazy" /><figcaption>Before</figcaption></figure>
              <figure><img width={546} height={1000} src="/assets/img/lab-after.webp" alt="The same photo after the motion blur effect" loading="lazy" /><figcaption>After</figcaption></figure>
            </div>
            <div className="ltool__ft"><p>Upload a photo, set direction and strength, export.</p><button type="button" className="btn btn--white btn--sm" data-lab-open>Open KARO LAB</button></div>
          </div>
        </div>
      </section>

      <section className="asec ldes" id="idea">
        <div className="asec__l reveal"><span className="eyebrow">Design to reality</span><h2>From idea to working product.</h2></div>
        <div className="ldes__c">
          <div className="ldes__intro reveal"><p>I enjoy taking ideas beyond the design file. By combining design thinking, prototyping and AI-assisted development, I can turn concepts into interactive experiences and functional digital products.</p><p>I like being involved in the whole journey, from the first idea and visual direction to something people can actually use.</p></div>
          <div className="ltiles">
            <figure className="reveal"><div className="lt lt--1" aria-hidden="true"><div className="lt__in"><span className="lt__tag"><i></i>Discover & prototype</span><div className="lt1__q">Understanding the problem&hellip;</div><div className="lt1__a"><div className="lt1__o"><em>Audience</em><s></s><s></s></div><div className="lt1__d"><em>Direction</em><s></s><s className="o"></s></div></div><div className="lt1__r"><div><u></u><s></s><s></s></div><span>→</span><div><u></u><s></s><s></s></div></div></div></div><figcaption>Understanding the problem, exploring possibilities and testing interactions.</figcaption></figure>
            <figure className="reveal" style={{'--d': '.08s'}}><div className="lt lt--2" aria-hidden="true"><div className="lt__in"><span className="lt__tag"><i></i>Design</span><div className="lt2__w"><u></u><s></s><s></s></div><span className="lt__ar">↓</span><div className="lt2__b"><u></u><b>Bold ideas.</b><s></s><em>Start</em></div></div></div><figcaption>Creating the visual concept, user flows and interface.</figcaption></figure>
            <figure className="reveal" style={{'--d': '.16s'}}><div className="lt lt--3" aria-hidden="true"><div className="lt__in"><span className="lt__tag"><i></i>Build</span><div className="lt3__c"><span className="d"><i></i><i></i><i></i></span><s className="o"></s><s></s><s className="w"></s><s className="o2"></s></div><span className="lt__ar">↓</span><div className="lt3__r"><u>Hello.</u><s></s><s></s><em><i></i>Live</em></div></div></div><figcaption>Using AI-assisted coding and vibe coding to develop a functional product.</figcaption></figure>
          </div>
        </div>
      </section>

      <section className="lai" id="ai">
        <div className="lai__in">
          <div className="lai__l reveal"><span className="eyebrow">AI in my process</span><h2>AI helps me work smarter.</h2><p className="lai__s">Creativity stays mine.</p></div>
          <div className="lai__c reveal" style={{'--d': '.1s'}}>
            <p className="lai__lead">I use AI as part of my everyday workflow to explore ideas, speed up repetitive tasks and bring concepts to life. It supports my process, but creative direction and design decisions stay with me.</p>
            <p className="lai__h">Where AI helps</p>
            <div className="lai__g"><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg></span><h3>Research</h3><p>Exploring industries, audiences and competitors faster.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/></svg></span><h3>Moodboards & concepts</h3><p>Turning early ideas into visual directions.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.6-1.9-.2-1 .5-2 1.6-2H17a4 4 0 0 0 4-4c0-5-4-10.1-9-10.1Z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg></span><h3>UX/UI exploration</h3><p>Exploring user flows, wireframes and interface concepts.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg></span><h3>Visual creation</h3><p>Creating and editing images, product visuals and animations.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg></span><h3>Prototyping</h3><p>Testing ideas and building interactive experiences.</p></div><div className="lai__c1"><span className="lai__i"><svg width={28} height={28} viewBox="0 0 24 24" fill="none" stroke="#F75E02" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 12.5V8a1 1 0 0 0-1-1h-4.5a2.5 2.5 0 1 0-5 0H5a1 1 0 0 0-1 1v4.5a2.5 2.5 0 1 1 0 5V19a1 1 0 0 0 1 1h4.5a2.5 2.5 0 1 1 5 0H19a1 1 0 0 0 1-1v-4.5a2.5 2.5 0 1 1 0-5Z"/></svg></span><h3>Vibe coding</h3><p>Turning designs into functional digital products.</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta cta--page" id="contact">
        <div className="hero__bg" aria-hidden="true"><i className="blob blob--red"></i><i className="blob blob--gold"></i><i className="blob blob--pink"></i><i className="blob blob--orange" style={{left: '20%', top: '30%'}}></i></div>
        <div className="hero__grain" aria-hidden="true"></div>
        <div className="cta__card reveal">
          <div className="portrait"><img width={1000} height={1355} src="/assets/img/portrait.webp" srcSet="/assets/img/portrait-480.webp 480w, /assets/img/portrait-800.webp 800w, /assets/img/portrait.webp 1000w" sizes="(max-width:720px) 42vw, 280px" alt="Karolina Kielar" loading="lazy" /><span>Karo</span></div>
          <div className="cta__text">
            <span className="avail--chip"><i className="dot"></i>Available for projects</span>
            <h2>Good ideas deserve to go further.</h2>
            <p className="cta__sub">I combine design thinking, creative experimentation and AI-assisted tools to turn ideas into experiences people can actually use.</p>
            <a className="btn btn--dark" href="mailto:karolinakielarx@gmail.com" style={{padding: '0 28px'}}>Email me</a>
          </div>
        </div>
      </section>
    </main>
  );
}
