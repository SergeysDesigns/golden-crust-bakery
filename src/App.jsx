import { useState, useEffect, useRef } from "react";
import content from "./content.js";

function useInView(t = 0.1) {
  const ref = useRef(null);
  const [v, setV] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setV(true); obs.disconnect(); } }, { threshold: t });
    obs.observe(el);
    return () => obs.disconnect();
  }, [t]);
  return [ref, v];
}

function Fade({ children, delay = 0, style = {} }) {
  const [ref, v] = useInView();
  return <div ref={ref} style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(20px)", transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`, ...style }}>{children}</div>;
}

// ═══════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      display: "flex", justifyContent: "space-between", alignItems: "center",
      padding: "0 clamp(20px, 4vw, 48px)", height: "60px",
      background: scrolled ? "rgba(255,252,247,0.97)" : "transparent",
      backdropFilter: scrolled ? "blur(16px)" : "none",
      borderBottom: scrolled ? "1px solid #F0E8DD" : "none",
      transition: "all 0.4s ease",
    }}>
      <a href="#" style={{
        fontFamily: "'Fraunces', serif", fontSize: "22px", fontWeight: 600,
        color: "#2C1810", textDecoration: "none",
      }}>
        Golden <span style={{ color: "#D4883C" }}>Crust</span>
      </a>
      <div style={{ display: "flex", gap: "clamp(16px, 3vw, 32px)", alignItems: "center" }}>
        {["Menu", "About", "Visit"].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} style={{
            fontFamily: "'Outfit', sans-serif", fontSize: "15px", fontWeight: 400,
            color: "#8A7A6E", textDecoration: "none", transition: "color 0.2s",
          }}
            onMouseEnter={(e) => e.target.style.color = "#2C1810"}
            onMouseLeave={(e) => e.target.style.color = "#8A7A6E"}
          >{l}</a>
        ))}
        <a href={content.orderPhoneUrl} style={{
          fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 500,
          background: "#2C1810", color: "#FFFCF7", borderRadius: "100px",
          padding: "10px 22px", textDecoration: "none", transition: "background 0.2s",
        }}
          onMouseEnter={(e) => e.target.style.background = "#D4883C"}
          onMouseLeave={(e) => e.target.style.background = "#2C1810"}
        >Order Now</a>
      </div>
    </nav>
  );
}

// ═══════════════════════════════════════════
// HERO — Split layout
// ═══════════════════════════════════════════
function Hero() {
  return (
    <div style={{
      minHeight: "0", display: "grid",
      gridTemplateColumns: "1fr 1fr",
      background: "#FFFCF7",
    }}>
      <div style={{
        display: "flex", flexDirection: "column",
        justifyContent: "center",
        padding: "80px clamp(32px, 5vw, 72px) 40px",
      }}>
        <div style={{ animation: "fadeUp 0.8s ease 0.1s both" }}>
          <div style={{
            fontFamily: "'Outfit', sans-serif", fontSize: "13px",
            letterSpacing: "4px", textTransform: "uppercase",
            color: "#D4883C", marginBottom: "16px", fontWeight: 500,
          }}>Artisan Bakery · {content.location}</div>

          <h1 style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(40px, 5.5vw, 68px)",
            fontWeight: 300, lineHeight: 1.08,
            color: "#2C1810", marginBottom: "20px",
          }}>
            Baked fresh.
            <br />
            <span style={{ fontWeight: 700, fontStyle: "italic", color: "#D4883C" }}>
              Made from scratch.
            </span>
          </h1>

          <p style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "16px", lineHeight: 1.7, color: "#8A7A6E",
            maxWidth: "400px", marginBottom: "28px",
          }}>
            {content.tagline}
          </p>

          <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
            <a href="#menu" style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 500,
              background: "#2C1810", color: "#FFFCF7", borderRadius: "100px",
              padding: "12px 28px", textDecoration: "none", transition: "all 0.2s",
            }}
              onMouseEnter={(e) => e.target.style.background = "#D4883C"}
              onMouseLeave={(e) => e.target.style.background = "#2C1810"}
            >See the Menu</a>
            <a href="#about" style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "14px", fontWeight: 500,
              background: "transparent", color: "#2C1810", borderRadius: "100px",
              border: "1px solid #E0D5C8", padding: "12px 28px", textDecoration: "none",
              transition: "all 0.2s",
            }}
              onMouseEnter={(e) => e.target.style.borderColor = "#D4883C"}
              onMouseLeave={(e) => e.target.style.borderColor = "#E0D5C8"}
            >Our Story</a>
          </div>

          <div style={{
            display: "flex", gap: "36px", marginTop: "36px",
            borderTop: "1px solid #F0E8DD", paddingTop: "20px",
          }}>
            {content.stats.map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: "'Fraunces', serif", fontSize: "22px", fontWeight: 600, color: "#2C1810" }}>{s.num}</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", color: "#8A7A6E", marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gridTemplateRows: "250px 200px",
        gap: "4px",
      }}>
        <div style={{ gridColumn: "1 / 3", overflow: "hidden", background: "#3D2B1F" }}>
          <img src={content.images.hero1} alt="Fresh bread" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ overflow: "hidden", background: "#3D2B1F" }}>
          <img src={content.images.hero2} alt="Pastries" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ overflow: "hidden", background: "#3D2B1F" }}>
          <img src={content.images.hero3} alt="Baked goods" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
        }
        @keyframes fadeUp { from { opacity:0; transform:translateY(30px); } to { opacity:1; transform:translateY(0); } }
      `}</style>
    </div>
  );
}

// ═══════════════════════════════════════════
// HORIZONTAL SCROLLING FEATURED ITEMS
// ═══════════════════════════════════════════
function FeaturedItems() {
  const scrollRef = useRef(null);
  const items = content.featuredItems.map(item => ({ ...item, img: content.images[item.image] }));

  return (
    <div id="menu" style={{
      background: "#2C1810", color: "#FFFCF7",
      padding: "clamp(40px, 6vw, 64px) 0",
    }}>
      <div style={{ padding: "0 clamp(24px, 4vw, 48px)", marginBottom: "24px" }}>
        <Fade>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px" }}>
            <div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", letterSpacing: "4px", textTransform: "uppercase", color: "#D4883C", marginBottom: "6px" }}>Bestsellers</div>
              <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 600 }}>
                Fresh from the oven.
              </h2>
            </div>
            <div style={{ display: "flex", gap: "8px" }}>
              <button onClick={() => scrollRef.current?.scrollBy({ left: -320, behavior: "smooth" })} style={{
                width: "36px", height: "36px", borderRadius: "50%",
                border: "1px solid rgba(255,252,247,0.2)", background: "transparent",
                color: "#FFFCF7", fontSize: "16px", cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={(e) => { e.target.style.borderColor = "#D4883C"; e.target.style.color = "#D4883C"; }}
                onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,252,247,0.2)"; e.target.style.color = "#FFFCF7"; }}
              >←</button>
              <button onClick={() => scrollRef.current?.scrollBy({ left: 320, behavior: "smooth" })} style={{
                width: "36px", height: "36px", borderRadius: "50%",
                border: "1px solid rgba(255,252,247,0.2)", background: "transparent",
                color: "#FFFCF7", fontSize: "16px", cursor: "pointer", transition: "all 0.2s",
              }}
                onMouseEnter={(e) => { e.target.style.borderColor = "#D4883C"; e.target.style.color = "#D4883C"; }}
                onMouseLeave={(e) => { e.target.style.borderColor = "rgba(255,252,247,0.2)"; e.target.style.color = "#FFFCF7"; }}
              >→</button>
            </div>
          </div>
        </Fade>
      </div>

      <div ref={scrollRef} style={{
        display: "flex", gap: "14px",
        overflowX: "auto", scrollSnapType: "x mandatory",
        padding: "0 clamp(24px, 4vw, 48px) 12px",
        scrollbarWidth: "none",
      }}>
        {items.map((item, i) => (
          <div key={i} style={{
            flex: "0 0 280px", scrollSnapAlign: "start",
            background: "rgba(255,252,247,0.05)",
            border: "1px solid rgba(255,252,247,0.08)",
            borderRadius: "14px", overflow: "hidden",
            transition: "all 0.3s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(212,136,60,0.3)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,252,247,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            <div style={{ height: "180px", overflow: "hidden" }}>
              <img src={item.img} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s" }}
                onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"} />
            </div>
            <div style={{ padding: "16px 18px 20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "6px" }}>
                <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: "17px", fontWeight: 600 }}>{item.name}</h3>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontFamily: "'Fraunces', serif", fontSize: "17px", color: "#D4883C", fontWeight: 600 }}>{item.price}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", color: "rgba(255,252,247,0.4)" }}>{item.size}</div>
                </div>
              </div>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "rgba(255,252,247,0.5)", lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// ABOUT — Image left, text right
// ═══════════════════════════════════════════
function About() {
  return (
    <div id="about" style={{
      display: "grid", gridTemplateColumns: "1.2fr 1fr",
      background: "#FFFCF7",
    }}>
      <div style={{
        display: "grid", gridTemplateRows: "1fr 1fr", gap: "4px",
        overflow: "hidden", maxHeight: "560px",
      }}>
        <div style={{ overflow: "hidden" }}>
          <img src={content.images.about1} alt="Bakery display" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ overflow: "hidden" }}>
          <img src={content.images.about2} alt="Fresh pastries" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
      </div>

      <div style={{
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "clamp(32px, 5vw, 56px)",
      }}>
        <Fade>
          <div style={{
            fontFamily: "'Outfit', sans-serif", fontSize: "12px",
            letterSpacing: "4px", textTransform: "uppercase",
            color: "#D4883C", marginBottom: "12px", fontWeight: 500,
          }}>Our Story</div>

          <h2 style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "clamp(24px, 3.5vw, 34px)",
            fontWeight: 300, lineHeight: 1.25, color: "#2C1810", marginBottom: "20px",
          }}>
            {content.aboutHeading}
            <span style={{ fontWeight: 700, fontStyle: "italic", color: "#D4883C" }}>{content.aboutAccent}</span>
          </h2>

          {content.aboutText.map((p, i) => (
            <p key={i} style={{
              fontFamily: "'Outfit', sans-serif", fontSize: "15px", lineHeight: 1.75,
              color: "#8A7A6E", marginBottom: i < content.aboutText.length - 1 ? "12px" : "20px",
            }}>{p}</p>
          ))}

          <div style={{
            background: "rgba(212,136,60,0.08)",
            borderLeft: "3px solid #D4883C",
            borderRadius: "0 10px 10px 0",
            padding: "16px 20px",
          }}>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "18px", fontWeight: 600, color: "#2C1810", marginBottom: "2px" }}>
              "{content.aboutQuote}"
            </div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "13px", color: "#8A7A6E" }}>
              {content.aboutQuoteAttribution}
            </div>
          </div>
        </Fade>
      </div>

      <style>{`@media (max-width: 768px) { div[style*="grid-template-columns: 1.2fr 1fr"] { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}

// ═══════════════════════════════════════════
// FULL MENU — Card grid
// ═══════════════════════════════════════════
function FullMenu() {
  const categories = content.menuCategories;

  return (
    <div style={{
      background: "#FAF5EE",
      padding: "clamp(40px, 6vw, 64px) clamp(24px, 5vw, 64px)",
    }}>
      <Fade>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "12px", letterSpacing: "4px", textTransform: "uppercase", color: "#D4883C", marginBottom: "6px" }}>Full Menu</div>
          <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 600, color: "#2C1810" }}>
            Everything we bake.
          </h2>
        </div>
      </Fade>

      <div style={{
        display: "flex", flexWrap: "wrap", justifyContent: "center",
        gap: "18px", maxWidth: "960px", margin: "0 auto",
      }}>
        {categories.map((cat, ci) => (
          <Fade key={ci} delay={ci * 0.06}>
            <div style={{
              background: "#FFFCF7", borderRadius: "14px",
              padding: "22px 20px", border: "1px solid #F0E8DD",
              width: "280px", flex: "0 0 auto",
            }}>
              <h3 style={{
                fontFamily: "'Fraunces', serif", fontSize: "18px", fontWeight: 600,
                color: "#2C1810", marginBottom: "12px",
                paddingBottom: "10px", borderBottom: "2px solid #D4883C",
              }}>{cat.name}</h3>
              {cat.items.map((item, ii) => (
                <div key={ii} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: ii < cat.items.length - 1 ? "1px solid #F0E8DD" : "none",
                }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "#2C1810" }}>{item.name}</span>
                  <span style={{ fontFamily: "'Fraunces', serif", fontSize: "14px", color: "#D4883C", fontWeight: 600, flexShrink: 0, marginLeft: "12px" }}>{item.price}</span>
                </div>
              ))}
            </div>
          </Fade>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// VISIT
// ═══════════════════════════════════════════
function Visit() {
  return (
    <div id="visit" style={{
      background: "#2C1810", color: "#FFFCF7",
      padding: "clamp(40px, 6vw, 64px) clamp(24px, 5vw, 64px)",
    }}>
      <Fade>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
          gap: "clamp(24px, 4vw, 48px)", maxWidth: "900px", margin: "0 auto",
        }}>
          <div>
            <div style={{ fontFamily: "'Fraunces', serif", fontSize: "28px", fontWeight: 600, marginBottom: "12px" }}>
              Come <span style={{ fontStyle: "italic", color: "#D4883C" }}>visit</span> us.
            </div>
            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(255,252,247,0.5)", lineHeight: 1.7 }}>
              Walk in, grab a box of señorita bread, and try not to eat it all on the drive home. We dare you.
            </p>
          </div>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "#D4883C", marginBottom: "10px", fontWeight: 500 }}>Hours</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(255,252,247,0.6)", lineHeight: 1.9 }}>
              <div>{content.hours.weekday.days}</div>
              <div style={{ color: "#FFFCF7", fontWeight: 500 }}>{content.hours.weekday.time}</div>
              <div style={{ marginTop: "6px" }}>{content.hours.weekend.days}</div>
              <div style={{ color: "#FFFCF7", fontWeight: 500 }}>{content.hours.weekend.time}</div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "#D4883C", marginBottom: "10px", fontWeight: 500 }}>Location</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "14px", color: "rgba(255,252,247,0.6)", lineHeight: 1.9 }}>
              <div>{content.address.street}</div>
              <div>{content.address.city}</div>
              <div style={{ marginTop: "6px", color: "#D4883C", fontWeight: 500 }}>{content.phone}</div>
            </div>
          </div>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase", color: "#D4883C", marginBottom: "10px", fontWeight: 500 }}>Order</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <a href={content.orderDoordashUrl} style={{
                fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
                background: "#D4883C", color: "#FFFCF7", borderRadius: "100px",
                padding: "10px 22px", textDecoration: "none", textAlign: "center", transition: "all 0.2s",
              }}>DoorDash</a>
              <a href={content.orderPhoneUrl} style={{
                fontFamily: "'Outfit', sans-serif", fontSize: "13px", fontWeight: 500,
                background: "transparent", color: "#D4883C", border: "1px solid rgba(212,136,60,0.3)",
                borderRadius: "100px", padding: "10px 22px", textDecoration: "none", textAlign: "center",
              }}>Call to Order</a>
            </div>
          </div>
        </div>
      </Fade>
    </div>
  );
}

// ═══════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════
function Footer() {
  return (
    <div style={{
      background: "#231209", textAlign: "center",
      padding: "24px 24px", color: "rgba(255,252,247,0.3)",
    }}>
      <div style={{ fontFamily: "'Fraunces', serif", fontSize: "18px", color: "#FFFCF7", marginBottom: "6px" }}>
        {content.name}
      </div>
      <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "11px", letterSpacing: "2px" }}>
        © {new Date().getFullYear()} {content.name.toUpperCase()} · {content.location.toUpperCase()}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════
// APP
// ═══════════════════════════════════════════
export default function App() {
  return (
    <>
      <Nav />
      <Hero />
      <FeaturedItems />
      <About />
      <FullMenu />
      <Visit />
      <Footer />
    </>
  );
}
