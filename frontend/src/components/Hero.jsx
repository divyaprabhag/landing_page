// frontend/src/components/Hero.jsx
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Everything you love,
          <span className="hero-highlight"> delivered fast.</span>
        </h1>
        <p className="hero-subtitle">
          Discover curated deals across electronics, fashion, home and more.
          Built as a mini clone of Flipkart / Amazon – focused on clean UI and
          smooth search.
        </p>
        <div className="hero-actions">
           <button
    className="cta primary"
    onClick={() => {
      document.getElementById("products-section").scrollIntoView({
        behavior: "smooth",
      });
    }}
  >
    Shop Trending
  </button>
          <button
    className="cta outline"
    onClick={() => {
      window.scrollTo({
        top: document.body.scrollHeight / 2,
        behavior: "smooth",
      });
    }}
  >
    View Today&apos;s Deals
  </button>
        </div>
        <p className="hero-note">
          Tip: Start typing &quot;phone&quot; or &quot;smart&quot; in the search
          bar to see autosuggestions.
        </p>
      </div>
      <div className="hero-visual">
        <div className="hero-card hero-card-main">
          <span className="hero-badge">Featured</span>
          <p className="hero-card-title">Smartphone Max 20</p>
          <p className="hero-card-price">₹18,999</p>
          <p className="hero-card-rating">★★★★☆ 4.3</p>
        </div>
        <div className="hero-card hero-card-secondary">
          <p className="hero-card-mini">Aurora Wireless Earbuds</p>
          <p className="hero-card-mini-price">₹2,499</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
