import Hero from "../components/Hero";

function Home() {
  return (
    <div>
      <Hero />

      <section className="home-intro">
        <div className="home-intro__container">
          <div className="home-intro__content">
            <div className="home-intro__main">
              <div className="home-intro__greeting">
                <h1>Hi, I'm Jason.</h1>

                <div className="home-intro__role">
                  <span>I'm an</span>
                  <span className="home-intro__typed"></span>
                </div>
              </div>
            </div>

            <div className="home-intro__divider"></div>

            <div className="home-intro__about">
              <div className="home-intro__about-content">
                <h2>About Me</h2>

                <p>
                  I'm an application developer who enjoys turning complex
                  problems into intuitive, practical software. I hold a Bachelor
                  of Science in Information Technology, specializing in Software
                  Development, and graduated Summa Cum Laude.
                </p>

                <p>
                  Outside of building applications, I'm constantly exploring new
                  technologies, testing ideas, and finding cleaner ways to make
                  everyday workflows easier.
                </p>
              </div>
            </div>
          </div>

          <div className="home-intro__footer">
            <p className="home-intro__tagline">
              Fueled by coffee, crafted in code, and driven by curiosity.
            </p>

            <div className="home-intro__actions">
              <button type="button">Explore My Projects</button>
              <button type="button">Get in Touch</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
