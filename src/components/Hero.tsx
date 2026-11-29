function Hero() {
  return (
    <section className="hero">
      <div className="hero__background">
        <video className="hero__video" autoPlay loop muted playsInline>
          <source src="/videos/hero-loop-muted.mp4" type="video/mp4" />
        </video>

        <div className="hero__glow"></div>
      </div>
    </section>
  );
}

export default Hero;
