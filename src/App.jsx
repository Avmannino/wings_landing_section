import { useEffect, useState } from "react";

import "./App.css";

const backgroundImages = [
  "assets/background-01",
  "assets/background-02",
  "assets/background-03",
  "assets/background-04",
  "assets/background-05",
];

const CAROUSEL_INTERVAL = 4500;

const LEARN_TO_PLAY_URL =
  "https://www.wingsarena.com/learntoplay";

const LEARN_TO_SKATE_URL =
  "https://www.wingsarena.com/learntoskate";

const ADULT_HOCKEY_URL =
  "https://www.wingsarena.com/adulthockey";

const CATCHCORNER_URL =
  "https://www.catchcorner.com/facility-page/embedded/rental/wings-arena";

// Asks the parent (Wix) page to scroll to the schedule section.
// The Wix page needs a matching listener:
//   $w("#htmlXX").onMessage((e) => {
//     if (e.data?.type === "wings:scrollTo") $w("#section56").scrollTo();
//   });
function requestScheduleScroll() {
  window.parent.postMessage(
    { type: "wings:scrollTo", target: "section56" },
    "*",
  );
}

const socialLinks = [
  {
    id: "instagram",
    label: "Instagram",
    image: "assets/instagram.png",
    fallback: "IG",
    href: "https://www.instagram.com/wingsarenact?igsh=MWZ0aTlwZHdhemZyeQ%3D%3D&utm_source=qr",
  },
  {
    id: "facebook",
    label: "Facebook",
    image: "assets/facebook.png",
    fallback: "f",
    href: "https://www.facebook.com/profile.php?id=61577163134118",
  },
  {
    id: "livebarn",
    label: "LiveBarn",
    image: "assets/livebarn.png",
    fallback: "◉",
    href: "https://watch.livebarn.com/en/video/5540/live",
  },
  {
    id: "catchcorner",
    label: "CatchCorner",
    image: "assets/catchcorner.png",
    fallback: "CC",
    href: CATCHCORNER_URL,
  },
];

function AssetImage({
  src,
  webpSrc = null,
  alt = "",
  className = "",
  fallback = null,
  loading,
  decoding,
  fetchPriority,
}) {
  const [failed, setFailed] = useState(false);

  if (failed && fallback) {
    return fallback;
  }

  if (failed) {
    return null;
  }

  const base = import.meta.env.BASE_URL;

  const img = (
    <img
      className={className}
      src={`${base}${src}`}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={() => {
        setFailed(true);
      }}
    />
  );

  if (!webpSrc) {
    return img;
  }

  return (
    <picture>
      <source
        type="image/webp"
        srcSet={`${base}${webpSrc}`}
      />

      {img}
    </picture>
  );
}

// Six-armed snowflake for the promo topbar: one arm (a spoke plus a
// V-shaped branch) drawn once and rotated around the centre.
const SNOWFLAKE_ARMS = [0, 60, 120, 180, 240, 300];

function SnowflakeIcon() {
  return (
    <svg
      className="promo-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <g
        fill="none"
        stroke="#a5e3ff"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {SNOWFLAKE_ARMS.map((angle) => (
          <g
            key={angle}
            transform={`rotate(${angle} 12 12)`}
          >
            <path d="M12 12V2.5" />
            <path d="M9.4 4.6 12 7.2l2.6-2.6" />
          </g>
        ))}
      </g>
    </svg>
  );
}

function BackgroundCarousel({
  activeBackground,
  loadedSlides,
}) {
  return (
    <div
      className="background-carousel"
      aria-hidden="true"
    >
      {backgroundImages.map(
        (image, index) => (
          <div
            className={`background-slide ${
              index === activeBackground
                ? "background-slide-active"
                : ""
            }`}
            key={image}
          >
            {loadedSlides.includes(index) && (
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${import.meta.env.BASE_URL}${image}.webp`}
                />

                <img
                  className="background-image"
                  src={`${import.meta.env.BASE_URL}${image}.jpg`}
                  alt=""
                  loading="eager"
                  fetchPriority={
                    index === 0
                      ? "high"
                      : "low"
                  }
                  decoding="async"
                />
              </picture>
            )}
          </div>
        ),
      )}

      <div className="background-blue-wash" />

      <div className="background-top-shade" />

      <div className="background-edge-vignette" />
    </div>
  );
}

function StoreButton() {
  return (
    <a
      className="store-button"
      href="https://shop.gearupwithus.com/wings-arena"
      target="_top"
    >
      <span
        className="store-wing store-wing-left"
        aria-hidden="true"
      >
        <span className="store-wing-feathers">
          <i />
          <i />
          <i />
        </span>
      </span>

      <span className="store-button-face">
        <span>STORE</span>
      </span>

      <span
        className="store-wing store-wing-right"
        aria-hidden="true"
      >
        <span className="store-wing-feathers">
          <i />
          <i />
          <i />
        </span>
      </span>
    </a>
  );
}

function NewsletterButton() {
  return (
    <a
      className="newsletter-button"
      href="http://eepurl.com/jpMhqI"
      target="_top"
    >
      <span>NEWSLETTER</span>
    </a>
  );
}

function SocialButton({
  item,
}) {
  return (
    <a
      className={`social-button social-button-${item.id}`}
      href={item.href}
      target="_blank"
      rel="noreferrer"
      aria-label={item.label}
    >
      <AssetImage
        src={item.image}
        alt={item.label}
        className="social-image"
        fallback={
          <span className="social-fallback">
            {item.fallback}
          </span>
        }
      />
    </a>
  );
}

function PromotionalCard() {
  // The desktop unroll entrance is pure CSS (see `promo-card-unroll` in
  // App.css) so it replays on every refresh, just like the other
  // entrance animations.
  return (
    <main className="promo-page">
      <article className="promo-card">
        <div className="promo-topbar">
          <SnowflakeIcon />

          <span className="promo-topbar-label">
            Winter{" "}
            <span className="promo-topbar-sep">
              |
            </span>{" "}
            Open Registrations
          </span>

          <SnowflakeIcon />
        </div>

        <div className="promo-content">
          <div className="promo-program">
            <div className="promo-heading">
              <span className="promo-heading-red">
                LEARN TO PLAY
              </span>

              <span className="promo-heading-amp">
                &amp;
              </span>

              <span className="promo-heading-skate">
                LEARN TO SKATE
              </span>
            </div>

            <a
              className="promo-button"
              href={LEARN_TO_PLAY_URL}
              target="_top"
              rel="noopener noreferrer"
            >
              Learn to Play
            </a>

            <a
              className="promo-button promo-button-blue"
              href={LEARN_TO_SKATE_URL}
              target="_top"
              rel="noopener noreferrer"
            >
              Learn to Skate
            </a>
          </div>

          <div className="promo-divider" />

          <div className="promo-program promo-program-alt">
            <div className="promo-heading">
              <span className="promo-heading-waahl promo-heading-waahl-lead">
                WINGS ARENA
              </span>

              <span className="promo-heading-waahl promo-heading-waahl-main">
                ADULT HOCKEY LEAGUE
              </span>

              <span className="promo-heading-ice">
                WINTER SEASON
              </span>
            </div>

            <a
              className="promo-button promo-button-red"
              href={ADULT_HOCKEY_URL}
              target="_top"
              rel="noopener noreferrer"
            >
              Registration &amp; Info
            </a>
          </div>
        </div>

        <div className="promo-footer">
          <a
            className="promo-footer-link"
            href="http://eepurl.com/jpMhqI"
            target="_top"
            rel="noopener noreferrer"
          >
            <span className="promo-footer-text">
              Subscribe to Wings Weekly
            </span>
          </a>

          <a
            className="promo-footer-link promo-footer-merch"
            href="https://shop.gearupwithus.com/wings-arena"
            target="_top"
            rel="noopener noreferrer"
          >
            <span className="promo-footer-text">
              Wings Merch
            </span>
          </a>
        </div>

        <span
          className="promo-shine"
          aria-hidden="true"
        />

        <span
          className="promo-roll-edge"
          aria-hidden="true"
        />
      </article>
    </main>
  );
}

const SANTA_SKATE_TIMES = [
  { day: "Fri 12/18", time: "4:30–6:30pm" },
  { day: "Sat 12/19", time: "4:30–6:30pm" },
  { day: "Sun 12/20", time: "3:00–5:00pm" },
  { day: "Mon 12/21", time: "1:30–3:30pm" },
  { day: "Tues 12/22", time: "1:30–3:30pm" },
  { day: "Wed 12/23", time: "1:30–3:30pm" },
];

const SANTA_SKATE_PERKS = [
  "Santa on ice",
  "Free pictures with Santa",
  "Christmas tree on ice",
  "Free Gofer ice cream",
];

const SANTA_SKATE_PRICES = [
  { price: "$20", label: "Includes skates!" },
  { price: "$50", label: "Families of 3+" },
  { price: "$10", label: "Age 5 & under" },
];

// Skate With Santa event card — the left-hand twin of the programs card,
// sharing its glass shell (and desktop unroll), minus the top bar. Santa skates in along the
// card's top edge; the motion is pure CSS (see `event-santa` in App.css).
function SkateWithSantaCard() {
  return (
    <aside className="event-column">
      <div className="promo-page event-page">
        <article className="promo-card event-card">
          <div className="event-content">
            <p className="event-kicker">
              Celebrate The Season &amp; Come
            </p>

            <h2 className="event-title">
              Skate With Santa!
            </h2>

            <div className="event-details">
              <ul className="event-times">
                {SANTA_SKATE_TIMES.map(
                  ({ day, time }) => (
                    <li key={day}>
                      <strong>{day}</strong>

                      <span>{time}</span>
                    </li>
                  ),
                )}
              </ul>

              <ul className="event-perks">
                {SANTA_SKATE_PERKS.map(
                  (perk) => (
                    <li key={perk}>{perk}</li>
                  ),
                )}
              </ul>
            </div>

            <ul className="event-prices">
              {SANTA_SKATE_PRICES.map(
                ({ price, label }) => (
                  <li key={label}>
                    <strong>{price}</strong>

                    <span>{label}</span>
                  </li>
                ),
              )}
            </ul>
          </div>

          <span
            className="promo-shine"
            aria-hidden="true"
          />

          <span
            className="promo-roll-edge"
            aria-hidden="true"
          />
        </article>
      </div>

      <div
        className="event-santa-track"
        aria-hidden="true"
      >
        <AssetImage
          src="assets/santa.png"
          webpSrc="assets/santa.webp"
          className="event-santa"
          decoding="async"
        />
      </div>
    </aside>
  );
}

// Temporary service notice above the hero — delete this component (and
// its use in <App />) once card payments are back.
function NoticeBanner() {
  return (
    <div
      className="notice-banner"
      role="status"
    >
      <svg
        className="notice-banner-icon"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M12 3 2 20h20L12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M12 10v4.5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="12"
          cy="17.25"
          r="1.15"
          fill="currentColor"
        />
      </svg>

      <p>
        Due to a building-wide internet outage, we are only
        accepting <strong>cash payments</strong> at this time.
        We apologize for any inconvenience.
      </p>
    </div>
  );
}

function App() {
  const [
    activeBackground,
    setActiveBackground,
  ] = useState(0);

  // Only the first slide ships on load; the rest are mounted just before
  // they're needed so ~360KB of imagery stays off the critical path.
  const [
    loadedSlides,
    setLoadedSlides,
  ] = useState([0]);

  useEffect(() => {
    if (
      backgroundImages.length <= 1
    ) {
      return undefined;
    }

    const mediaQuery =
      window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      );

    if (mediaQuery.matches) {
      return undefined;
    }

    // Stagger the remaining slides onto the page: each is mounted one
    // carousel step before its turn, so its image has time to load but
    // never competes with the first paint.
    const warmers = backgroundImages
      .slice(1)
      .map((_, offset) =>
        window.setTimeout(
          () => {
            setLoadedSlides((slides) => [
              ...slides,
              offset + 1,
            ]);
          },
          1200 + offset * CAROUSEL_INTERVAL,
        ),
      );

    const interval =
      window.setInterval(() => {
        setActiveBackground(
          (current) =>
            (current + 1) %
            backgroundImages.length,
        );
      }, CAROUSEL_INTERVAL);

    return () => {
      warmers.forEach(window.clearTimeout);
      window.clearInterval(
        interval,
      );
    };
  }, []);

  return (
    <main className="landing-page">
      <NoticeBanner />

      <section className="wings-landing">
        <BackgroundCarousel
          activeBackground={
            activeBackground
          }
          loadedSlides={
            loadedSlides
          }
        />

        <div className="landing-layout">
          <div className="top-actions">
            <div className="top-action-left">
              <StoreButton />
            </div>

            <div className="top-action-right">
              <NewsletterButton />
            </div>
          </div>

          <div className="center-content">
            <div className="main-logo-wrap">
              <AssetImage
                src="assets/wings-logo.png"
                webpSrc="assets/wings-logo.webp"
                alt="Wings Arena"
                className="main-logo"
                fetchPriority="high"
                decoding="async"
                fallback={
                  <div className="main-logo-fallback">
                    <span>WINGS</span>

                    <strong>W</strong>

                    <span>ARENA</span>
                  </div>
                }
              />

              <AssetImage
                src="assets/santa-hat.png"
                webpSrc="assets/santa-hat.webp"
                className="santa-hat"
                decoding="async"
              />
            </div>

            <h1 className="main-tagline">
              CONNECTICUT&apos;S NEWEST ICE
              ARENA
            </h1>

            <div className="cta-row">
              <button
                type="button"
                className="schedule-button"
                onClick={requestScheduleScroll}
              >
                Schedule
              </button>

              <a
                className="ice-rentals-button"
                href={CATCHCORNER_URL}
                target="_top"
              >
                ICE RENTALS
              </a>
            </div>

            <div
              className="center-divider"
              aria-hidden="true"
            />

            <div className="social-section">
              <p>FOLLOW US ON</p>

              <div className="social-row">
                {socialLinks.map(
                  (item) => (
                    <SocialButton
                      key={item.id}
                      item={item}
                    />
                  ),
                )}
              </div>
            </div>

            <a
              className="livebarn-link"
              href="https://livebarn.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LiveBarn"
            >
              <AssetImage
                src="assets/livebarn-banner.jpg"
                webpSrc="assets/livebarn-banner.webp"
                alt="LiveBarn - Streaming Live and On Demand"
                className="livebarn-banner"
                loading="lazy"
                decoding="async"
                fallback={
                  <div className="livebarn-fallback">
                    <strong>
                      LiveBarn
                    </strong>

                    <span>
                      STREAMING LIVE &amp; ON
                      DEMAND
                    </span>
                  </div>
                }
              />
            </a>
          </div>

          <aside className="featured-column">
            <div className="featured-store">
              <StoreButton />
            </div>

            <PromotionalCard />
          </aside>

          <SkateWithSantaCard />
        </div>
      </section>
    </main>
  );
}

export default App;