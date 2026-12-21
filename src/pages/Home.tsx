import { Link } from "react-router";
import { useEffect, useState } from "react";
import Hero from "../components/Hero";

const roleTitles = [
  "an application developer",
  "a software developer",
  "The Curious Engineer",
];

function Home() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((currentIndex) => (currentIndex + 1) % roleTitles.length);
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, []);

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
                  <h2 className="home-intro__role-label">I'm</h2>{" "}
                  <span className="home-intro__typed">
                    {roleTitles[roleIndex]}
                  </span>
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
            <div className="home-intro__tagline">
              <p>Turning complex problems into simple, elegant solutions.</p>
              <p>Fueled by coffee, crafted in code, and driven by curiosity.</p>
            </div>

            <div className="home-intro__actions">
              <Link to="/projects">Explore My Projects</Link>
              <Link to="/contact">Get in Touch</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
