import { useEffect, useRef, useState } from "react";
import anime from "../utils/anime";
import { COLORS, FONTS, WEIGHT, SHADOW } from "../styles/tokens";
import { LinkedInIcon, GitHubIcon } from "../components/PixelIcons";

const C = { maxWidth: "1200px", marginInline: "auto", paddingInline: "48px" };

const TEAM = [
  {
    name: "WADIQA",
    role: "AWS SBG Leader",
    photo: "/team-pictures/wadiqa.png",
    linkedin: "https://www.linkedin.com/in/wadiqa-baig-4706a0249/",
    github: "https://github.com/wadiqabaig",
    isCaptain: true,
    bio: "From an AWS beginner in 2024 to your AWS SBG Leader today! I'm dedicated to helping our community thrive and proving that anyone can achieve their dreams on their own timeline..",
  },
  {
    name: "FAHAD",
    role: "Technical Lead",
    photo: "/team-pictures/fahad.png",
    linkedin: "https://www.linkedin.com/in/a-fahadullah/",
    github: "https://github.com/Fahadullah-dev",
    isCaptain: false,
  },
  {
    name: "KAMILLA",
    role: "Operations Lead",
    photo: "/team-pictures/kamilla.png",
    linkedin: "https://www.linkedin.com/in/kamilla-devetiarova-080821321/",
    github: "",
    isCaptain: false,
  },
  {
    name: "MUAAZ",
    role: "Marketing & Comms Lead",
    photo: "/team-pictures/muaaz.png",
    linkedin: "https://www.linkedin.com/in/muaaz-syed-4367242b7/",
    github: "https://github.com/Muaaz2007",
    isCaptain: false,
  },
  {
    name: "BILAL",
    role: "Logistics & Events Lead",
    photo: "/team-pictures/bilal.png",
    linkedin: "https://www.linkedin.com/in/mohmed-bilal-madrawala-a51065362/",
    github: "",
    isCaptain: false,
  },
  {
    name: "RAYAAN",
    role: "Membership Outreach Lead",
    photo: "/team-pictures/rayaan.png",
    linkedin: "https://www.linkedin.com/in/mohammed-rayaan-220495280/",
    github: "",
    isCaptain: false,
  },
  ,
];

const captain = TEAM.find((m) => m.isCaptain);
const guild = TEAM.filter((m) => !m.isCaptain);

function PhotoOrInitials({ src, name, style: outerStyle = {}, size = "lg" }) {
  const [failed, setFailed] = useState(false);
  const initials = name.slice(0, 2).toUpperCase();
  if (failed)
    return (
      <div
        style={{
          ...outerStyle,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#CCCCCC",
          color: "#555555",
          fontFamily: FONTS.heading,
          fontWeight: WEIGHT.black,
          fontSize: size === "lg" ? "2.2rem" : "1.3rem",
          letterSpacing: "0.05em",
        }}
      >
        {initials}
      </div>
    );
  return (
    <img
      src={src}
      alt={name}
      style={{ ...outerStyle, objectFit: "cover", display: "block" }}
      onError={() => setFailed(true)}
    />
  );
}

export default function Team() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-team]");
    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
    });
    anime({
      targets: "[data-team]",
      opacity: [0, 1],
      translateY: [20, 0],
      delay: anime.stagger(80),
      duration: 700,
      easing: "easeOutExpo",
    });
  }, []);

  const s = {
    page: { background: COLORS.bg, paddingBottom: 0 },

    hero: {
      ...C,
      paddingBlock: "48px 24px",
      textAlign: "center",
      position: "relative",
    },
    heroDecorL: {
      position: "absolute",
      top: "48px",
      left: "48px",
      width: 14,
      height: 14,
      background: COLORS.purple,
      border: `2px solid ${COLORS.black}`,
    },
    heroDecorR: {
      position: "absolute",
      top: "56px",
      right: "48px",
      width: 10,
      height: 10,
      background: COLORS.orange,
      border: `2px solid ${COLORS.black}`,
    },
    heroTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(2.2rem, 6vw, 3.5rem)",
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      color: COLORS.black,
      lineHeight: 1.05,
    },
    heroTitleBox: {
      display: "inline-block",
      color: COLORS.orange,
      border: `4px solid ${COLORS.orange}`,
      padding: "0 0.2em",
      lineHeight: 1.15,
    },
    heroSub: {
      fontFamily: FONTS.mono,
      fontSize: "13px",
      color: COLORS.muted,
      maxWidth: "520px",
      margin: "12px auto 0",
      lineHeight: 1.8,
    },
    heroDivider: {
      height: 0,
      borderTop: "2px dashed rgba(0,0,0,0.18)",
      margin: "24px 0 0",
    },

    captainSection: { ...C, paddingBlock: "32px 40px" },
    captainLabel: {
      display: "inline-flex",
      alignItems: "center",
      gap: "8px",
      fontFamily: FONTS.mono,
      fontSize: "11px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: COLORS.black,
      marginBottom: "12px",
    },
    captainCard: {
      display: "grid",
      gridTemplateColumns: "240px 1fr",
      background: COLORS.purple,
      border: `3px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
      overflow: "hidden",
    },
    captainPhoto: {
      width: "100%",
      height: "100%",
      minHeight: "240px",
      objectFit: "cover",
    },
    captainBody: {
      padding: "28px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      position: "relative",
    },
    playerBadge: {
      position: "absolute",
      top: "12px",
      right: "12px",
      fontFamily: FONTS.mono,
      fontSize: "10px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      background: COLORS.orange,
      color: COLORS.white,
      padding: "4px 10px",
      border: `2px solid ${COLORS.black}`,
    },
    captainName: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
      textTransform: "uppercase",
      color: COLORS.white,
      letterSpacing: "0.04em",
      marginTop: "24px",
    },
    captainRole: {
      fontFamily: FONTS.mono,
      fontSize: "11px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: COLORS.orange,
    },
    captainBio: {
      fontFamily: FONTS.mono,
      fontSize: "13px",
      color: "rgba(255,255,255,0.78)",
      lineHeight: 1.75,
      maxWidth: "480px",
    },
    captainBtns: {
      display: "flex",
      gap: "10px",
      flexWrap: "wrap",
      marginTop: "4px",
    },
    captainBtn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "7px",
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.bold,
      fontSize: "11px",
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: COLORS.white,
      background: "transparent",
      border: "2px solid rgba(255,255,255,0.45)",
      padding: "8px 14px",
      textDecoration: "none",
      transition: "border-color 0.15s, transform 0.15s",
    },

    guildSection: { ...C, paddingBlock: "0 48px" },
    guildHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "flex-end",
      gap: "12px",
      marginBottom: "20px",
    },
    guildRule: { flex: 1, height: "2px", background: "#CCCCCC" },
    guildTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.4rem, 4vw, 2rem)",
      textTransform: "uppercase",
      color: COLORS.black,
      whiteSpace: "nowrap",
      letterSpacing: "0.04em",
    },
    guildGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      border: `3px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
    },
    memberCard: (isLast) => ({
      background: COLORS.white,
      borderRight: isLast ? "none" : `3px solid ${COLORS.black}`,
      borderBottom: `3px solid ${COLORS.black}`,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }),
    memberPhoto: {
      width: "100%",
      aspectRatio: "1",
      objectFit: "cover",
      display: "block",
    },
    memberBody: {
      padding: "14px",
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    memberName: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "15px",
      textTransform: "uppercase",
      color: COLORS.black,
      letterSpacing: "0.04em",
    },
    memberRole: {
      fontFamily: FONTS.mono,
      fontSize: "10px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      color: COLORS.orange,
    },
    memberIcons: { display: "flex", gap: "6px", marginTop: "6px" },
    iconLink: {
      display: "inline-flex",
      alignItems: "center",
      opacity: 0.85,
      transition: "opacity 0.15s, transform 0.15s",
      textDecoration: "none",
    },

    ghostCard: {
      background: COLORS.bg,
      border: `3px dashed #BBBBBB`,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    },
    ghostPhoto: {
      aspectRatio: "1",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#EBEBEB",
      borderBottom: "2px dashed #BBBBBB",
      fontSize: "2.5rem",
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      color: "#AAAAAA",
    },
    ghostName: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.bold,
      fontSize: "14px",
      textTransform: "uppercase",
      color: "#AAAAAA",
      letterSpacing: "0.04em",
    },
    ghostRole: {
      fontFamily: FONTS.mono,
      fontSize: "10px",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      color: "#BBBBBB",
    },

    ctaBanner: { background: COLORS.blue, paddingBlock: "64px" },
    ctaInner: {
      ...C,
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "14px",
    },
    ctaTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)",
      textTransform: "uppercase",
      color: COLORS.black,
    },
    ctaSub: {
      fontFamily: FONTS.mono,
      fontSize: "13px",
      color: "#1A1A2E",
      lineHeight: 1.75,
      maxWidth: "440px",
    },
    ctaBtn: {
      display: "inline-block",
      background: COLORS.purple,
      color: COLORS.white,
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "14px",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      padding: "13px 26px",
      border: `2px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
      textDecoration: "none",
      transition: "transform 0.15s, box-shadow 0.15s",
      marginTop: "8px",
    },
  };

  return (
    <div style={s.page}>
      {/* ── HEADER ── */}
      <header style={{ position: "relative" }}>
        <div style={s.hero}>
          <div style={s.heroDecorL} aria-hidden />
          <div style={s.heroDecorR} aria-hidden />
          <h1 style={s.heroTitle} data-team>
            MEET THE <span style={s.heroTitleBox}>BUILDERS</span>
          </h1>
          <p style={s.heroSub} data-team>
            The core team behind AWS Student Builder Group · Murdoch Dubai.
            Passionate about cloud tech, community building, and shipping cool
            projects.
          </p>
        </div>
        <div style={{ ...C, ...s.heroDivider }} data-team aria-hidden />
      </header>

      {/* ── CLUB CAPTAIN ── */}
      <section style={s.captainSection}>
        <div style={s.captainLabel} data-team>
          <img
            src="https://img.icons8.com/fluency/48/star.png"
            width={16}
            height={16}
            alt=""
            style={{ display: "block" }}
          />
          CLUB CAPTAIN
        </div>
        <article style={s.captainCard} data-team>
          <div
            style={{
              borderRight: `3px solid ${COLORS.black}`,
              overflow: "hidden",
              minHeight: "240px",
            }}
          >
            <PhotoOrInitials
              src={captain.photo}
              name={captain.name}
              style={{ width: "240px", height: "100%", minHeight: "240px" }}
              size="lg"
            />
          </div>
          <div style={s.captainBody}>
            <span style={s.playerBadge}>PLAYER 1</span>
            <h2 style={s.captainName}>{captain.name}</h2>
            <p style={s.captainRole}>{captain.role.toUpperCase()}</p>
            <p style={s.captainBio}>{captain.bio}</p>
            <div style={s.captainBtns}>
              <a
                href={captain.linkedin}
                target="_blank"
                rel="noreferrer"
                style={s.captainBtn}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = COLORS.white;
                  e.currentTarget.style.transform = "translate(-1px,-1px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.45)";
                  e.currentTarget.style.transform = "";
                }}
              >
                <LinkedInIcon size={15} /> LINKEDIN
              </a>
              {captain.github && (
                <a
                  href={captain.github}
                  target="_blank"
                  rel="noreferrer"
                  style={s.captainBtn}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = COLORS.white;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor =
                      "rgba(255,255,255,0.45)";
                  }}
                >
                  <GitHubIcon size={15} /> GITHUB
                </a>
              )}
            </div>
          </div>
        </article>
      </section>

      {/* ── CORE GUILD ── */}
      <section style={s.guildSection}>
        <div style={s.guildHeader} data-team>
          <div style={s.guildRule} />
          <h2 style={s.guildTitle}>THE CORE GUILD</h2>
          <img
            src="https://img.icons8.com/fluency/48/user-male.png"
            width={22}
            height={22}
            alt=""
            style={{ display: "block" }}
          />
        </div>
        <div style={s.guildGrid}>
          {guild.map((m, i) => (
            <article
              key={m.name}
              data-team
              style={s.memberCard(i === guild.length && false)}
            >
              <div
                style={{
                  borderBottom: `3px solid ${COLORS.black}`,
                  overflow: "hidden",
                  aspectRatio: "1",
                  background: "#CCCCCC",
                }}
              >
                <PhotoOrInitials
                  src={m.photo}
                  name={m.name}
                  style={{ width: "100%", height: "100%" }}
                  size="sm"
                />
              </div>
              <div style={s.memberBody}>
                <h3 style={s.memberName}>{m.name}</h3>
                <p style={s.memberRole}>{m.role.toUpperCase()}</p>
                <div style={s.memberIcons}>
                  <a
                    href={m.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    style={s.iconLink}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = "1";
                      e.currentTarget.style.transform = "scale(1.12)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = "0.85";
                      e.currentTarget.style.transform = "";
                    }}
                  >
                    <LinkedInIcon size={20} />
                  </a>
                  {m.github && (
                    <a
                      href={m.github}
                      target="_blank"
                      rel="noreferrer"
                      style={s.iconLink}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.opacity = "1";
                        e.currentTarget.style.transform = "scale(1.12)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.opacity = "0.85";
                        e.currentTarget.style.transform = "";
                      }}
                    >
                      <GitHubIcon size={20} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
          <article data-team style={s.ghostCard}>
            <div style={s.ghostPhoto}>+</div>
          </article>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={s.ctaBanner}>
        <div style={s.ctaInner} data-team>
          <img
            src="https://img.icons8.com/fluency/48/game-controller.png"
            width={40}
            height={40}
            alt=""
            style={{ display: "block" }}
          />
          <h2 style={s.ctaTitle}>READY TO JOIN THE PARTY?</h2>
          <p style={s.ctaSub}>
            We are always looking for passionate builders to help run events,
            create content, and scale our community. No cloud experience
            required to join the organizing team!
          </p>
          <a
            href="/passport-gateway"
            style={s.ctaBtn}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translate(-2px,-2px)";
              e.currentTarget.style.boxShadow = "6px 6px 0 #111";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "";
              e.currentTarget.style.boxShadow = SHADOW.card;
            }}
          >
            APPLY FOR CORE TEAM
          </a>
        </div>
      </section>
    </div>
  );
}
