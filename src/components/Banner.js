import React from "react";

function Banner({ 
  title = "Affordable Gadgets, Phones & Accessories",
  subtitle = "Best Prices • Trusted Quality • Fast Delivery across Uganda",
  badges = ["📦 Cash on Delivery", "💳 Mobile Money Payments", "🚚 Free Delivery over UGX 100k", "⭐ Trusted Quality"],
  cta = [
    { text: "Shop Now", href: "/products", type: "primary" },
    { text: "Contact Us", href: "#contact", type: "ghost" }
  ]
}) {

  const bannerStyle = {
    position: "relative",
    minHeight: "30vh",
    display: "grid",
    placeItems: "center",
    padding: "clamp(16px, 4vw, 48px)",
    overflow: "hidden",
    background: `radial-gradient(1200px 600px at 80% -10%, rgba(103,232,249,0.25), transparent 60%),
                 linear-gradient(135deg, #045d64 0%, #0ea5a1 55%, #67e8f9 120%)`,
    boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
    color: "white",
    fontFamily: `"Poppins", system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial`,
    isolation: "isolate",
    textAlign: "center",
  };

  const containerStyle = {
    maxWidth: "1100px",
    width: "100%",
    zIndex: 2,
  };

  const toplineStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "10px",
    background: "rgba(255,255,255,0.14)",
    padding: "8px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    letterSpacing: ".4px",
    textTransform: "uppercase",
    backdropFilter: "blur(6px)",
  };

  const dotStyle = {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "#67e8f9",
  };

  const h1Style = {
    margin: "16px 0 8px",
    fontSize: "clamp(28px, 5vw, 54px)",
    lineHeight: 1.1,
    fontWeight: 700,
  };

  const subStyle = {
    fontSize: "clamp(14px, 2.2vw, 20px)",
    opacity: 0.95,
  };

  const badgesStyle = {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    margin: "18px 0 28px",
    justifyContent: "center",
  };

  const badgeStyle = {
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.18)",
    padding: "8px 12px",
    borderRadius: "999px",
    fontSize: "13px",
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    backdropFilter: "blur(6px)",
  };

  const ctaStyle = {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    flexWrap: "wrap",
    justifyContent: "center",
  };

  const btnPrimaryStyle = {
    appearance: "none",
    border: 0,
    cursor: "pointer",
    padding: "14px 22px",
    borderRadius: "999px",
    fontWeight: 600,
    fontSize: "15px",
    color: "#0b1214",
    background: "linear-gradient(180deg, #a7f3d0 0%, #34d399 100%)",
    boxShadow: "0 10px 25px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.6)",
    textDecoration: "none",
  };

  const btnGhostStyle = {
    padding: "14px 18px",
    borderRadius: "999px",
    fontWeight: 600,
    fontSize: "15px",
    color: "#fff",
    background: "rgba(255,255,255,0.12)",
    border: "1px solid rgba(255,255,255,0.22)",
    backdropFilter: "blur(6px)",
    textDecoration: "none",
  };

  const decorStyle = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    opacity: 0.2,
    filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.25))",
  };

  const svgStyle = {
    position: "absolute",
    width: "clamp(64px,10vw,120px)",
    height: "auto",
    animation: "float 8s ease-in-out infinite",
  };

  return (
    <main style={bannerStyle} role="img" aria-label="Brian Duuka Digital Shop banner with call to action">
      {/* Decorative floating icons */}
      <div style={decorStyle} aria-hidden="true">
        {/* Cart */}
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ ...svgStyle, left: "6%", top: "10%", animationDelay: "0s" }}>
          <circle cx="9" cy="21" r="1.6" />
          <circle cx="20" cy="21" r="1.6" />
          <path d="M1 1h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 6H6" />
        </svg>
        {/* Phone */}
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ ...svgStyle, right: "10%", top: "16%", animationDelay: "1.2s" }}>
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.98.37 1.93.72 2.83a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.25-1.29a2 2 0 0 1 2.11-.45 12.3 12.3 0 0 0 2.83.72A2 2 0 0 1 22 16.92z" />
        </svg>
        {/* Tag */}
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ ...svgStyle, left: "14%", bottom: "12%", animationDelay: "2.1s" }}>
          <path d="M20.59 13.41L11 3.83A2 2 0 0 0 9.59 3H4a2 2 0 0 0-2 2v5.59A2 2 0 0 0 2.59 12l9.59 9.59a2 2 0 0 0 2.82 0l5.59-5.59a2 2 0 0 0 0-2.82z" />
          <circle cx="7.5" cy="7.5" r="1.5" />
        </svg>
        {/* Box */}
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" style={{ ...svgStyle, right: "6%", bottom: "10%", animationDelay: "3.3s" }}>
          <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          <path d="M3.27 6.96L12 12l8.73-5.04" />
          <path d="M12 22V12" />
        </svg>
      </div>

      {/* Main content */}
      <div style={containerStyle}>
        <span style={toplineStyle}>
          <span style={dotStyle}></span> Brian Duuka Digital Shop
        </span>
        <h1 style={h1Style}>{title}</h1>
        <p style={subStyle}>{subtitle}</p>

        <div style={badgesStyle} aria-hidden="true">
          {badges.map((b, i) => (
            <span key={i} style={badgeStyle}>{b}</span>
          ))}
        </div>

        <div style={ctaStyle}>
          {cta.map((button, i) => (
            <a
              key={i}
              href={button.href}
              style={button.type === "primary" ? btnPrimaryStyle : btnGhostStyle}
            >
              {button.text}
            </a>
          ))}
        </div>
      </div>

      {/* Float animation keyframes */}
      <style>{`
        @keyframes float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </main>
  );
}

export default Banner;
