export default function AboutPage() {
  return (
    <main id="main">
      <h1 className="sr-only">About Karolina Kielar</h1>
      <section className="story">
        <div className="story__l reveal"><div className="story__ph"><img src="/assets/img/portrait-about.webp" alt="Karolina Kielar" width={188} height={188} /></div></div>
        <div className="story__r">
          <p className="story__lead reveal">I believe good design starts with understanding the problem, not with picking colours. I enjoy exploring new industries, discovering what people need and finding ideas that give each project its own character. I’ve worked on websites, digital products and projects across different industries, always focusing on thoughtful solutions and a strong final result.</p>
          <div className="story__cols reveal" style={{'--d': '.1s'}}>
            <p>I work closely with clients and developers, from first workshop to final handoff. A calm process, honest feedback and well-organised files are what keep projects moving.</p>
            <p>Outside of work, I enjoy stepping away from the screen and finding inspiration in photography, music and travel. These little things often bring fresh ideas and new perspectives to my work.</p>
          </div>
        </div>
      </section>

      <section className="asec asvc" id="services">
        <div className="asec__l"><span className="eyebrow">Services</span></div>
        <div className="asvc__list">
          <article className="arow reveal">
            <span className="arow__n">01</span>
            <div className="arow__t"><h2>UI/UX Design</h2><p>Websites and digital products designed around real user needs, from first workshop to developer handoff.</p><ul><li><span>01</span>Discovery Workshops</li><li><span>02</span>User research & Information architecture</li><li><span>03</span>UI design</li><li><span>04</span>Wireframes & prototypes</li><li><span>05</span>Design systems</li></ul></div>
            <div className="arow__pv"><img src="/assets/svg/svc-ui.svg" width={578} height={250} alt="UI/UX Design preview" loading="lazy" /></div>
          </article>
          <article className="arow reveal">
            <span className="arow__n">02</span>
            <div className="arow__t"><h2>Graphic Design</h2><p>Brand identities and visual materials with a clear idea and a consistent, recognisable character.</p><ul><li><span>01</span>Brand strategy & communication</li><li><span>02</span>Visual identity design</li><li><span>03</span>Art direction</li><li><span>04</span>Marketing & campaign design</li><li><span>05</span>Print design</li></ul></div>
            <div className="arow__pv"><img src="/assets/svg/svc-gr.svg" width={578} height={250} alt="Graphic Design preview" loading="lazy" /></div>
          </article>
          <article className="arow reveal">
            <span className="arow__n">03</span>
            <div className="arow__t"><h2>Content Creation</h2><p>Photo and video content that gives brands a consistent look across websites and social channels.</p><ul><li><span>01</span>Photo & video content</li><li><span>02</span>Product & advertising content</li><li><span>03</span>Social media content (reels, shorts & assets)</li></ul></div>
            <div className="arow__pv"><img src="/assets/svg/svc-ct.svg" width={609} height={250} alt="Content Creation preview" loading="lazy" /></div>
          </article>
        </div>
      </section>

      <section className="hiw" id="how">
        <div className="hiw__in">
          <div className="hiw__l reveal"><span className="eyebrow">How I work</span><h2>Every project</h2></div>
          <div className="hiw__line" aria-hidden="true"><i></i></div>
          <ol className="hiw__steps" id="hiw">
              <li className="hiw__s is-active" data-i="0"><button type="button" aria-expanded="true"><span className="hiw__n">01</span><span className="hiw__h">starts with curiosity.</span></button><p>I take time to understand the industry, the audience and the problem before jumping into ideas.</p></li>
              <li className="hiw__s" data-i="1"><button type="button" aria-expanded="false"><span className="hiw__n">02</span><span className="hiw__h">finds its direction.</span></button><p>I explore different ideas and visual directions to find the one that makes the most sense for the project.</p></li>
              <li className="hiw__s" data-i="2"><button type="button" aria-expanded="false"><span className="hiw__n">03</span><span className="hiw__h">gets its own character.</span></button><p>I focus on the details that make a design feel unique, memorable and true to the brand.</p></li>
              <li className="hiw__s" data-i="3"><button type="button" aria-expanded="false"><span className="hiw__n">04</span><span className="hiw__h">comes to life.</span></button><p>I refine the final design and work closely with the team to make sure everything comes together as planned.</p></li>
          </ol>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="faq__in">
          <div className="faq__intro reveal">
            <span className="eyebrow">FAQ</span>
            <h2>Still have a question?</h2>
            <p>Write a few lines and I will reply with answers and the next steps.</p>
            <a className="btn btn--white btn--sm" href="mailto:karolinakielarx@gmail.com">Email me</a>
          </div>
          <div className="faq__list reveal" style={{'--d': '.1s'}}>
              <div className="faq__i is-open"><h3><button type="button" aria-expanded="true" id="faq-0-btn" aria-controls="faq-0"><span>What do you design?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-0" role="region" aria-labelledby="faq-0-btn"><div><p>I design websites, web and mobile apps, dashboards, design systems and brand identities. I also create visual content for brands and social media.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-1-btn" aria-controls="faq-1"><span>Can you build the website too?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-1" role="region" aria-labelledby="faq-1-btn" hidden={true}><div><p>Yes! I can do more than just design your website. I can also build it and take it live.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-2-btn" aria-controls="faq-2"><span>Which industries have you worked in?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-2" role="region" aria-labelledby="faq-2-btn" hidden={true}><div><p>I’ve worked with clients across various industries, including finance, real estate, healthcare, e-commerce, travel and technology. I’m always happy to explore something new.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-3-btn" aria-controls="faq-3"><span>Where are you based?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-3" role="region" aria-labelledby="faq-3-btn" hidden={true}><div><p>I’m based in Kraków, Poland, and work remotely with clients from different parts of the world.</p></div></div></div>
              <div className="faq__i"><h3><button type="button" aria-expanded="false" id="faq-4-btn" aria-controls="faq-4"><span>How do we start?</span><i aria-hidden="true"></i></button></h3><div className="faq__a" id="faq-4" role="region" aria-labelledby="faq-4-btn" hidden={true}><div><p>Just send me an email with a few details about your project, goals and timeline. I’ll get back to you to discuss the details and next steps.</p></div></div></div>
          </div>
        </div>
      </section>

      <section className="asec adet" id="details">
        <div className="asec__l"><span className="eyebrow">Details</span></div>
        <div className="adet__cards">
          <div className="acard reveal">
            <h3>Experience in design</h3>
            <ol className="acard__pts">
              <li><span>01</span>8 years of experience in UI/UX and graphic design</li>
              <li><span>02</span>Projects across various industries</li>
              <li><span>03</span>Designing websites, digital products and design systems</li>
              <li><span>04</span>Creating visual content for brands and social media</li>
            </ol>
          </div>
          <div className="acard reveal">
            <h3>Toolkit</h3>
            <ul className="acard__chips"><li>Figma</li><li>FigJam</li><li>Adobe</li><li>Framer</li><li>Protopie</li><li>Miro</li><li>Lottie</li><li>Claude</li><li>ChatGPT</li><li>Perplexity</li><li>Notion</li><li>Jira</li><li>HTML/CSS</li></ul>
          </div>
          <div className="acard reveal">
            <h3>Languages</h3>
            <ul className="acard__lang"><li>Polish<span>Native</span></li><li>English<span>Professional working</span></li></ul>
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
            <h2>Have a project in mind? Let’s make it happen.</h2>
            <a className="btn btn--dark" href="mailto:karolinakielarx@gmail.com" style={{padding: '0 28px'}}>Email me</a>
          </div>
        </div>
      </section>
    </main>
  );
}
