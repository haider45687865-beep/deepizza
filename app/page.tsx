import Reveal from "./reveal";

const dishes = [
  {
    number: "01",
    name: "Malai Boti Pizza",
    tag: "A local favourite",
    description: "A creamy, desi-inspired flavour idea made for big pizza cravings.",
    symbol: "✦",
    style: "lavender"
  },
  {
    number: "02",
    name: "Crown Crust Pizza",
    tag: "A little extra",
    description: "A crown-inspired crust concept for those who like their pizza with a twist.",
    symbol: "♛",
    style: "peach"
  },
  {
    number: "03",
    name: "Chickiza",
    tag: "Something different",
    description: "One of the names featured in Deepizza's food-review coverage.",
    symbol: "✳",
    style: "pink"
  },
  {
    number: "04",
    name: "Spin Rolls",
    tag: "Perfect on the side",
    description: "A snack-style pick to round out your meal.",
    symbol: "↗",
    style: "blue"
  }
];

const drinks = ["Blue Lagoon", "Pineapple Drink"];

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <span className="announcement-dot" />
        A little more delicious · Central Park, Lahore
        <a href="https://www.instagram.com/deepizza.official/" target="_blank" rel="noreferrer">
          Follow along <span aria-hidden="true">↗</span>
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Deepizza home">
          <img src="/images/deepizza-logo.webp" alt="Deepizza logo" />
          <span className="brand-word">DEEPIZZA</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">Our story</a>
          <a href="#menu">The menu</a>
          <a href="#visit">Find us</a>
        </nav>
        <a className="header-cta" href="https://www.instagram.com/deepizza.official/" target="_blank" rel="noreferrer">
          Say hello <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span /> MADE FOR THE CRAVINGS</div>
          <h1>Good days<br />are <em>pizza</em> days.</h1>
          <p className="hero-description">
            Big flavours, feel-good bites and a little something different.
            Make your next meal a Deepizza moment.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#menu">Explore the menu <span>↗</span></a>
            <a className="text-link" href="#visit">Find our location <span>→</span></a>
          </div>
          <div className="hero-note">
            <span className="note-star">✳</span>
            <span><strong>Made for sharing.</strong><br />Better when enjoyed together.</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Pizza food photography">
          <div className="hero-photo hero-photo-main">
            <img src="https://static.wixstatic.com/media/8aa618_f3ff428405b249049cf903658364ca75~mv2.jpg" alt="Freshly baked pizza with melted cheese and toppings" />
            <span className="photo-label">FRESH FROM THE OVEN</span>
          </div>
          <div className="hero-photo hero-photo-small">
            <img src="https://g-cdn.blinkco.io/ordering-system/55426/dish_image/1698749670.jpg" alt="Crown crust style pizza" />
          </div>
          <div className="hero-photo-note"><span>✦</span><strong>Made for<br />the moment.</strong></div>
          <div className="hero-orbit-text">GOOD FOOD · GOOD MOOD · DEEPIZZA · </div>
        </div>
        <div className="hero-bottom-label"><span>01 / 03</span><span>SCROLL TO DISCOVER ↓</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">HELLO, PIZZA PEOPLE</div>
        <Reveal className="intro-reveal"><div className="intro-grid">
          <h2>Not just a meal.<br /><em>A whole mood.</em></h2>
          <div className="intro-copy">
            <p>
              At Deepizza, the good stuff is in the details: the flavours you
              come back for, the bites you share, and the moments around the table.
            </p>
            <p className="muted">
              Find us in Central Park, Lahore, and discover your next favourite.
            </p>
            <a className="underlined-link" href="https://www.instagram.com/deepizza.official/" target="_blank" rel="noreferrer">
              Get to know us on Instagram <span>↗</span>
            </a>
          </div>
        </div></Reveal>
        <div className="value-strip">
          <div><span className="value-icon">✳</span><strong>Big on flavour</strong><small>For the curious cravings</small></div>
          <div><span className="value-icon">♡</span><strong>Made to share</strong><small>Bring your favourite people</small></div>
          <div><span className="value-icon">✦</span><strong>Always a good idea</strong><small>Any day is pizza day</small></div>
        </div>
      </section>

      <section className="menu-section section-pad" id="menu">
        <div className="menu-heading">
          <div>
            <div className="section-kicker">A FEW CROWD FAVOURITES</div>
            <h2>Meet the <em>good stuff.</em></h2>
          </div>
          <p>Some of the names spotted in Deepizza's public food coverage. Visit or message the team for the latest menu and availability.</p>
        </div>
        <Reveal className="menu-reveal"><div className="menu-grid">
          {dishes.map((dish) => (
            <article className={`dish-card ${dish.style}`} key={dish.number}>
              <div className="dish-top"><span>{dish.number} / SIGNATURE PICKS</span><span className="dish-symbol">{dish.symbol}</span></div>
              <div className="dish-illustration">
                <img
                  src={dish.number === "02"
                    ? "https://g-cdn.blinkco.io/ordering-system/55426/dish_image/1698749670.jpg"
                    : dish.number === "01"
                    ? "https://assets.indolj.io/upload/1745928994-The-Royal.jpg"
                    : dish.number === "03"
                    ? "https://cdn.myportfolio.com/74db4d120f26515333524efa5c634a2f/5ea60a9d-a9bf-44ab-bcca-7893452e8047_rw_1920.jpg?h=728cf9c6e890b8e6fde34d30e7e4e24d"
                    : "https://theindianpizzahouse.com/assets/Pizza-manu-DJs8vJhF.jpg"}
                  alt={`${dish.name} food photography - illustrative reference`}
                  loading="lazy"
                />
              </div>
              <div className="dish-info">
                <span className="dish-tag">{dish.tag}</span>
                <h3>{dish.name}</h3>
                <p>{dish.description}</p>
              </div>
              <div className="dish-arrow">↗</div>
            </article>
          ))}
        </div></Reveal>
        <div className="menu-footnote">
          <span>THIRSTY?</span>
          <strong>Make it a combo with something refreshing.</strong>
          <div className="drink-pills">{drinks.map((drink) => <span key={drink}>{drink} <b>✦</b></span>)}</div>
        </div>
      </section>

      <section className="purple-banner">
        <div className="banner-spark spark-a">✳</div>
        <div className="banner-spark spark-b">✦</div>
        <div className="banner-inner">
          <div className="section-kicker light-kicker">YOUR NEXT GOOD BITE IS CALLING</div>
          <h2>Bring the appetite.<br /><em>We'll bring the vibe.</em></h2>
          <p>Catch up, dig in, and make a meal out of the moment.</p>
          <a className="button button-white" href="https://www.instagram.com/deepizza.official/" target="_blank" rel="noreferrer">
            Find us on Instagram <span>↗</span>
          </a>
        </div>
      </section>

      <section className="visit-section section-pad" id="visit">
        <div className="visit-left">
          <div className="section-kicker">COME THROUGH</div>
          <h2>Good things<br />are <em>close by.</em></h2>
          <p>Drop by Deepizza in Central Park, Lahore. For the latest opening hours, menu and ordering details, reach out to the team directly.</p>
          <div className="visit-actions">
            <a className="button button-primary" href="https://www.google.com/maps/search/?api=1&query=Deepizza+Central+Park+Lahore" target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
            <a className="text-link" href="tel:+923716513851">Call the team <span>→</span></a>
          </div>
        </div>
        <div className="visit-card">
          <div className="visit-card-top"><span className="map-pin">⌖</span><span>FIND DEEPIZZA</span></div>
          <div className="map-art">
            <div className="map-road road-one" /><div className="map-road road-two" /><div className="map-road road-three" />
            <div className="map-block block-one" /><div className="map-block block-two" /><div className="map-block block-three" />
            <div className="map-marker"><span>✦</span></div>
            <div className="map-label">CENTRAL PARK<br /><b>LAHORE</b></div>
          </div>
          <div className="address">
            <div><small>OUR ADDRESS</small><strong>14-B, Block B, Central Park Housing Scheme, Lahore</strong></div>
            <a href="https://www.google.com/maps/search/?api=1&query=Deepizza+Central+Park+Lahore" target="_blank" rel="noreferrer" aria-label="Open directions">↗</a>
          </div>
          <div className="contact-line"><span>PHONE</span><a href="tel:+923716513851">+92 371 6513851</a></div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a className="footer-brand" href="#home"><img src="/images/deepizza-logo.webp" alt="" /><span>DEEPIZZA</span></a>
          <p>Good food. Good people.<br />A little more delicious.</p>
          <a className="footer-social" href="https://www.instagram.com/deepizza.official/" target="_blank" rel="noreferrer">INSTAGRAM <span>↗</span></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} DEEPIZZA</span><span>MADE WITH A LITTLE EXTRA LOVE <b>✦</b></span><a href="#home">BACK TO TOP ↑</a></div>
      </footer>
    </main>
  );
}
