import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import anime from "../utils/anime";
import { COLORS, FONTS, WEIGHT, Z } from "../styles/tokens";

const NAV_LINKS = [
  { label: "HOME", to: "/" },
  { label: "EVENTS", to: "/events" },
  { label: "LEARNING HUB", to: "/hub" },
  { label: "TEAM", to: "/team" },
  { label: "CONTACT", to: "/contact" },
];

const C = { maxWidth: "1200px", marginInline: "auto", paddingInline: "48px" };

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);
  const linksRef = useRef(null);
  const location = useLocation();

  const isActive = (to) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    anime({
      targets: navRef.current,
      translateY: ["-100%", "0%"],
      opacity: [0, 1],
      duration: 600,
      easing: "easeOutExpo",
    });
    anime({
      targets: linksRef.current?.querySelectorAll("[data-nav-link]"),
      opacity: [0, 1],
      translateY: [-8, 0],
      delay: anime.stagger(60, { start: 200 }),
      duration: 500,
      easing: "easeOutExpo",
    });
  }, []);

  const s = {
    header: {
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      zIndex: Z.navbar,
      background: COLORS.black,
      borderBottom: `2px solid ${COLORS.border}`,
      height: "60px",
    },
    inner: {
      ...C,
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "16px",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "18px",
      color: COLORS.white,
      textDecoration: "none",
    },
    logoAws: { color: COLORS.white },
    logoDxb: { color: COLORS.orange },
    links: {
      display: "flex",
      alignItems: "center",
      gap: "28px",
      listStyle: "none",
    },
    link: (active) => ({
      fontFamily: FONTS.mono,
      fontSize: "12px",
      fontWeight: active ? WEIGHT.bold : WEIGHT.regular,
      color: active ? COLORS.orange : COLORS.white,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      textDecoration: "none",
      opacity: active ? 1 : 0.85,
      transition: "color 0.15s",
    }),
    joinBtn: {
      background: COLORS.orange,
      color: COLORS.white,
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "13px",
      padding: "8px 18px",
      border: "none",
      borderRadius: 0,
      cursor: "pointer",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      textDecoration: "none",
      whiteSpace: "nowrap",
    },
    hamburger: {
      display: "none",
      flexDirection: "column",
      gap: "5px",
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "4px",
    },
    bar: {
      display: "block",
      width: "22px",
      height: "2px",
      background: COLORS.white,
    },
    drawer: {
      position: "fixed",
      top: "60px",
      left: 0,
      right: 0,
      background: COLORS.black,
      borderBottom: `2px solid ${COLORS.border}`,
      padding: "20px 24px",
      zIndex: Z.navbar - 1,
    },
    drawerLink: (active) => ({
      display: "block",
      padding: "12px 0",
      borderBottom: `1px solid rgba(255,255,255,0.1)`,
      fontFamily: FONTS.mono,
      fontSize: "14px",
      fontWeight: WEIGHT.regular,
      color: active ? COLORS.orange : COLORS.white,
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      textDecoration: "none",
    }),
    drawerJoin: {
      display: "block",
      marginTop: "16px",
      background: COLORS.orange,
      color: COLORS.white,
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "14px",
      padding: "12px 20px",
      textAlign: "center",
      textTransform: "uppercase",
      textDecoration: "none",
    },
  };

  return (
    <>
      <header ref={navRef} style={s.header}>
        <div style={s.inner}>
          <Link to="/" style={s.logo} aria-label="AWS Cloud Club home">
            <img
              src="https://img.icons8.com/fluency/48/cloud.png"
              width={20}
              height={20}
              alt=""
              style={{ display: "block" }}
            />
            <span>
              <span style={s.logoAws}>AWS Student Builder Group</span>
              <span style={s.logoDxb}> x MU</span>
            </span>
          </Link>

          <ul ref={linksRef} style={s.links}>
            {NAV_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  data-nav-link
                  style={s.link(isActive(to))}
                  onMouseEnter={(e) => {
                    if (!isActive(to))
                      e.currentTarget.style.color = COLORS.orange;
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(to))
                      e.currentTarget.style.color = COLORS.white;
                  }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          <Link to="/passport-gateway" style={s.joinBtn}>
            JOIN CLUB
          </Link>

          <button
            style={s.hamburger}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span style={s.bar} />
            <span style={s.bar} />
            <span style={s.bar} />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div style={s.drawer}>
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={to} to={to} style={s.drawerLink(isActive(to))}>
              {label}
            </Link>
          ))}
          <Link to="/passport-gateway" style={s.drawerJoin}>
            JOIN THE CLUB
          </Link>
        </div>
      )}
    </>
  );
}
