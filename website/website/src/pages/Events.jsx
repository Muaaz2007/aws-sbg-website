import { useEffect, useRef, useState } from "react";
import anime from "../utils/anime";
import { getUpcomingEvents, MEETUP_GROUP_URL } from "../services/meetupService";
import { COLORS, FONTS, WEIGHT, SHADOW } from "../styles/tokens";
import {
  InstagramIcon,
  WhatsAppIcon,
  CalendarIcon,
  RadarIcon,
} from "../components/PixelIcons";

const C = { maxWidth: "1200px", marginInline: "auto", paddingInline: "48px" };

const INSTAGRAM_LINK = "https://www.instagram.com/murdochdubaislt/";
const WHATSAPP_LINK = "#";

const FEATURED_RAID = {
  dateBadge: "OCT 24",
  title: "DEPLOY YOUR FIRST SERVER",
  timeLabel: "TBA · 6:00–8:00 PM",
  venueLabel: "Murdoch University Dubai",
  description:
    "Stop running code on localhost. In this 2-hour workshop, we guide you through spinning up an EC2 instance, setting up security groups, and hosting a live webpage. Bring your laptop and your passport.",
  slots: "30/50 SLOTS FILLED",
  registerUrl: MEETUP_GROUP_URL,
};

const REG_PROTOCOL = [
  {
    badge: "Step 1",
    color: COLORS.orange,
    step: "DISCOVER",
    icon: "https://img.icons8.com/fluency/48/wifi.png",
    desc: "Follow our insta + join the whatsapp — that's where drops happen first",
  },
  {
    badge: "Step 2",
    color: COLORS.purple,
    step: "SECURE SLOT",
    icon: "https://img.icons8.com/external-tal-revivo-color-tal-revivo/48/external-meetup-app-for-hosting-in-person-events-with-similar-interests-logo-color-tal-revivo.png",
    desc: "Hit the meetup.com link and register — slots are limited, first come first served",
  },
  {
    badge: "Step 3",
    color: COLORS.blue,
    step: "EQUIP TICKET",
    icon: "https://img.icons8.com/doodle/96/ticket.png",
    desc: "Check your email for the confirmation — that is your ticket in, you are good to go.",
  },
  {
    badge: "Step 4",
    color: COLORS.black,
    step: "JOIN RAID",
    icon: "https://img.icons8.com/comic/100/today.png",
    desc: "Show up, scan in, eat good, build better",
  },
];

const STATIC_UPCOMING = [
  {
    dateBadge: "NOV",
    type: "WORKSHOP",
    typeTone: "orange",
    name: "S3 & CLOUDFRONT MASTERCLASS",
    description:
      "Host and accelerate a real website with S3 and CloudFront. Master best-practice caching and deployment.",
    registerUrl: MEETUP_GROUP_URL,
  },
  {
    dateBadge: "NOV",
    type: "BUILDATHON",
    typeTone: "purple",
    name: "SERVERLESS MICRO-HACK",
    description:
      "Ship a tiny serverless app end-to-end using AWS Lambda, API Gateway, and DynamoDB.",
    registerUrl: MEETUP_GROUP_URL,
  },
];

const TONE_COLOR = {
  orange: COLORS.orange,
  purple: COLORS.purple,
  blue: COLORS.blue,
};

function ServerRackIllustration() {
  return (
    <div
      style={{
        background: "#0D0D1A",
        border: `2px solid ${COLORS.black}`,
        padding: "12px",
        minWidth: "160px",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "10px",
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#27c93f",
            display: "block",
          }}
        />
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: "#ffbd2e",
            display: "block",
          }}
        />
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: "9px",
            color: "rgba(255,255,255,0.5)",
            letterSpacing: "0.06em",
          }}
        >
          SERVER PRIME — 98%
        </span>
      </div>
      {[80, 70, 60, 50, 40].map((w, i) => (
        <div
          key={i}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginBottom: "6px",
          }}
        >
          <div
            style={{
              flex: 1,
              height: "6px",
              background: "rgba(255,255,255,0.06)",
              position: "relative",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                width: `${w}%`,
                background: i === 0 ? COLORS.orange : COLORS.purple,
              }}
            />
          </div>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#27c93f",
              display: "block",
              flexShrink: 0,
            }}
          />
        </div>
      ))}
      <p
        style={{
          fontFamily: FONTS.mono,
          fontSize: "8px",
          color: "rgba(255,255,255,0.35)",
          marginTop: "8px",
        }}
      >
        PROCESSING DEPLOY ON BATTLE_01
      </p>
    </div>
  );
}

export default function Events() {
  const [apiEvents, setApiEvents] = useState(null);
  const igBtnRef = useRef(null);
  const waBtnRef = useRef(null);

  useEffect(() => {
    getUpcomingEvents().then(setApiEvents);
  }, []);

  useEffect(() => {
    const sel = [
      '[data-ev="hero"]',
      '[data-ev="raid"]',
      '[data-ev="step"]',
      '[data-ev="card"]',
      '[data-ev="social"]',
    ];
    sel.forEach((s) =>
      document.querySelectorAll(s).forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(18px)";
      }),
    );
    anime
      .timeline({ easing: "easeOutExpo" })
      .add({
        targets: '[data-ev="hero"]',
        opacity: [0, 1],
        translateY: [18, 0],
        delay: anime.stagger(80),
        duration: 650,
      })
      .add(
        {
          targets: '[data-ev="raid"]',
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 650,
        },
        "-=300",
      )
      .add(
        {
          targets: '[data-ev="step"]',
          opacity: [0, 1],
          translateY: [18, 0],
          delay: anime.stagger(90),
          duration: 650,
        },
        "-=350",
      )
      .add(
        {
          targets: '[data-ev="card"]',
          opacity: [0, 1],
          translateY: [18, 0],
          delay: anime.stagger(80),
          duration: 650,
        },
        "-=350",
      )
      .add(
        {
          targets: '[data-ev="social"]',
          opacity: [0, 1],
          translateY: [18, 0],
          duration: 650,
        },
        "-=300",
      );
  }, [apiEvents]);

  const hoverIn = (ref) => {
    if (ref.current)
      anime({
        targets: ref.current,
        translateY: -3,
        duration: 200,
        easing: "easeOutQuad",
      });
  };
  const hoverOut = (ref) => {
    if (ref.current)
      anime({
        targets: ref.current,
        translateY: 0,
        duration: 240,
        easing: "easeOutQuad",
      });
  };

  const upcomingEvents =
    apiEvents && apiEvents.length > 0 ? apiEvents : STATIC_UPCOMING;

  const s = {
    page: { background: COLORS.bg, paddingBottom: 0 },

    hero: { paddingBlock: "48px 24px" },
    heroDecor: {
      width: 14,
      height: 14,
      background: COLORS.purple,
      border: `2px solid ${COLORS.black}`,
      marginBottom: "16px",
    },
    heroTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(2.2rem, 6vw, 3.8rem)",
      textTransform: "uppercase",
      letterSpacing: "0.02em",
      color: COLORS.black,
      marginBottom: "12px",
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
      fontSize: "14px",
      color: COLORS.muted,
      lineHeight: 1.8,
      maxWidth: "520px",
      marginBottom: "20px",
    },
    heroRule: {
      height: 0,
      borderTop: "2px dashed rgba(0,0,0,0.15)",
      marginTop: "8px",
    },

    raidSection: { paddingBlock: "32px 40px" },
    raidHeader: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: "12px",
      marginBottom: "20px",
    },
    raidLabel: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.bold,
      fontSize: "14px",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      color: COLORS.black,
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    raidPill: {
      fontFamily: FONTS.mono,
      fontSize: "11px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      background: COLORS.purple,
      color: COLORS.white,
      padding: "4px 12px",
      border: `2px solid ${COLORS.black}`,
    },
    raidCard: {
      border: `3px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
      background: COLORS.white,
      display: "grid",
      gridTemplateColumns: "auto 1fr",
      overflow: "hidden",
    },
    raidVisual: {
      background: "#1A1A2E",
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      alignItems: "flex-start",
      borderRight: `3px solid ${COLORS.black}`,
    },
    dateBadge: {
      fontFamily: FONTS.mono,
      fontSize: "12px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      background: COLORS.orange,
      color: COLORS.white,
      padding: "4px 10px",
      border: `2px solid ${COLORS.black}`,
    },
    raidMain: { padding: "28px" },
    raidTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
      textTransform: "uppercase",
      color: COLORS.black,
      marginBottom: "12px",
    },
    raidMeta: {
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
      marginBottom: "16px",
    },
    raidMetaItem: {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: FONTS.mono,
      fontSize: "12px",
      color: COLORS.orange,
      fontWeight: WEIGHT.bold,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    raidDesc: {
      fontFamily: FONTS.mono,
      fontSize: "13px",
      color: COLORS.muted,
      lineHeight: 1.75,
      marginBottom: "20px",
      maxWidth: "520px",
    },
    raidActions: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      flexWrap: "wrap",
    },
    raidCta: {
      display: "inline-flex",
      alignItems: "center",
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "13px",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      background: COLORS.orange,
      color: COLORS.white,
      padding: "11px 22px",
      border: `2px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
      textDecoration: "none",
      transition: "transform 0.15s, box-shadow 0.15s",
    },
    raidSlots: {
      fontFamily: FONTS.mono,
      fontSize: "12px",
      fontWeight: WEIGHT.bold,
      color: COLORS.muted,
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },

    protocolSection: { background: "#F0EFE9", paddingBlock: "56px" },
    protocolTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
      textTransform: "uppercase",
      color: COLORS.black,
      textAlign: "center",
      marginBottom: "12px",
    },
    protocolSub: {
      fontFamily: FONTS.mono,
      fontSize: "13px",
      color: COLORS.muted,
      textAlign: "center",
      lineHeight: 1.8,
      maxWidth: "520px",
      margin: "0 auto 36px",
    },
    protocolGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      border: `3px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
    },
    stepCard: (last) => ({
      background: COLORS.white,
      padding: "24px",
      borderRight: last ? "none" : `3px solid ${COLORS.black}`,
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      position: "relative",
    }),
    stepBadge: (color) => ({
      display: "inline-block",
      fontFamily: FONTS.mono,
      fontSize: "10px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      background: color,
      color: COLORS.white,
      padding: "3px 8px",
    }),
    stepTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "15px",
      textTransform: "uppercase",
      color: COLORS.black,
    },
    stepDesc: {
      fontFamily: FONTS.mono,
      fontSize: "12px",
      color: COLORS.muted,
      lineHeight: 1.7,
    },

    upcomingSection: { paddingBlock: "48px" },
    sectionHeader: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      marginBottom: "28px",
    },
    sectionTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.4rem, 3.5vw, 2rem)",
      textTransform: "uppercase",
      color: COLORS.black,
    },
    sectionRule: { flex: 1, height: "2px", background: "#CCCCCC" },
    questGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      border: `3px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
    },
    questCard: (last) => ({
      background: COLORS.white,
      borderRight: last ? "none" : `3px solid ${COLORS.black}`,
      display: "flex",
      flexDirection: "column",
      overflow: "hidden",
    }),
    questThumb: (color) => ({
      background: color,
      padding: "20px",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      borderBottom: `3px solid ${COLORS.black}`,
      minHeight: "90px",
    }),
    typeBadge: {
      fontFamily: FONTS.mono,
      fontSize: "10px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.1em",
      textTransform: "uppercase",
      background: COLORS.white,
      color: COLORS.black,
      padding: "3px 8px",
      border: `2px solid ${COLORS.black}`,
    },
    dateBadgeSm: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "22px",
      color: "rgba(255,255,255,0.5)",
    },
    questBody: {
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "8px",
      flex: 1,
    },
    questName: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "15px",
      textTransform: "uppercase",
      color: COLORS.black,
    },
    questDesc: {
      fontFamily: FONTS.mono,
      fontSize: "12px",
      color: COLORS.muted,
      lineHeight: 1.7,
      flex: 1,
    },
    questActions: {
      display: "flex",
      gap: "8px",
      marginTop: "8px",
      flexWrap: "wrap",
    },
    btnDetails: {
      fontFamily: FONTS.mono,
      fontSize: "11px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: COLORS.black,
      border: `2px solid ${COLORS.black}`,
      padding: "6px 12px",
      textDecoration: "none",
      transition: "background 0.15s",
    },
    btnRsvp: {
      fontFamily: FONTS.mono,
      fontSize: "11px",
      fontWeight: WEIGHT.bold,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: COLORS.white,
      background: COLORS.orange,
      border: `2px solid ${COLORS.black}`,
      padding: "6px 12px",
      textDecoration: "none",
    },
    rsvpSoon: {
      fontFamily: FONTS.mono,
      fontSize: "11px",
      color: "#AAAAAA",
      textTransform: "uppercase",
      letterSpacing: "0.08em",
      border: "2px dashed #CCCCCC",
      padding: "6px 12px",
    },
    ghostThumb: {
      background: "#F0EFE9",
      padding: "20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderBottom: `3px solid ${COLORS.black}`,
      minHeight: "90px",
    },

    socialStrip: { background: COLORS.bgDark, paddingBlock: "64px" },
    socialInner: { ...C, textAlign: "center" },
    socialIconWrap: {
      display: "flex",
      justifyContent: "center",
      marginBottom: "16px",
    },
    socialTitle: {
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.black,
      fontSize: "clamp(1.8rem, 4.5vw, 2.8rem)",
      textTransform: "uppercase",
      color: COLORS.white,
      marginBottom: "12px",
    },
    socialSub: {
      fontFamily: FONTS.mono,
      fontSize: "13px",
      color: "rgba(255,255,255,0.6)",
      lineHeight: 1.75,
      maxWidth: "460px",
      margin: "0 auto 28px",
    },
    socialBtns: {
      display: "flex",
      justifyContent: "center",
      gap: "16px",
      flexWrap: "wrap",
    },
    socialBtn: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.bold,
      fontSize: "13px",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      background: COLORS.purple,
      color: COLORS.white,
      padding: "12px 22px",
      border: `2px solid ${COLORS.black}`,
      boxShadow: SHADOW.card,
      textDecoration: "none",
      transition: "transform 0.15s",
    },
    socialBtnOut: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      fontFamily: FONTS.heading,
      fontWeight: WEIGHT.bold,
      fontSize: "13px",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
      background: "transparent",
      color: COLORS.white,
      padding: "12px 22px",
      border: "2px solid rgba(255,255,255,0.4)",
      textDecoration: "none",
      transition: "border-color 0.15s",
    },
  };

  return (
    <div style={s.page}>
      {/* ── HERO ── */}
      <header style={{ ...C, ...s.hero }}>
        <div style={s.heroDecor} data-ev="hero" aria-hidden />
        <div data-ev="hero">
          <h1 style={s.heroTitle}>
            ACTIVE <span style={s.heroTitleBox}>QUESTS</span>
          </h1>
        </div>
        <p style={s.heroSub} data-ev="hero">
          What's live rn workshops. buildathons. community meetups. find your
          next event, lock in your spot, and stack those AWS skills no cap..
        </p>
        <div style={s.heroRule} data-ev="hero" aria-hidden />
      </header>

      {/* ── NEXT AVAILABLE RAID ── */}
      <section style={{ ...C, ...s.raidSection }} data-ev="raid">
        <div style={s.raidHeader}>
          <h2 style={s.raidLabel}>
            <img
              src="https://img.icons8.com/fluency/48/star.png"
              width={16}
              height={16}
              alt=""
              style={{ display: "block" }}
            />
            NEXT AVAILABLE RAID
          </h2>
          <span style={s.raidPill}>LEVEL 1 - BEGINNER FRIENDLY</span>
        </div>
        <article style={s.raidCard}>
          <div style={s.raidVisual}>
            <span style={s.dateBadge}>{FEATURED_RAID.dateBadge}</span>
            <ServerRackIllustration />
          </div>
          <div style={s.raidMain}>
            <h3 style={s.raidTitle}>{FEATURED_RAID.title}</h3>
            <div style={s.raidMeta}>
              <span style={s.raidMetaItem}>
                <img
                  src="https://img.icons8.com/fluency/48/clock.png"
                  width={14}
                  height={14}
                  alt=""
                  style={{ display: "block" }}
                />
                {FEATURED_RAID.timeLabel}
              </span>
              <span style={s.raidMetaItem}>
                <img
                  src="https://img.icons8.com/fluency/48/marker.png"
                  width={14}
                  height={14}
                  alt=""
                  style={{ display: "block" }}
                />
                {FEATURED_RAID.venueLabel}
              </span>
            </div>
            <p style={s.raidDesc}>{FEATURED_RAID.description}</p>
            <div style={s.raidActions}>
              <a
                href={FEATURED_RAID.registerUrl}
                target="_blank"
                rel="noreferrer"
                style={s.raidCta}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translate(-2px,-2px)";
                  e.currentTarget.style.boxShadow = "6px 6px 0 #111";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.boxShadow = SHADOW.card;
                }}
              >
                RSVP ON MEETUP
              </a>
              <span style={s.raidSlots}>{FEATURED_RAID.slots}</span>
            </div>
          </div>
        </article>
      </section>

      {/* ── QUEST REGISTRATION PROTOCOL ── */}
      <section style={s.protocolSection}>
        <div style={C}>
          <h2 style={s.protocolTitle} data-ev="hero">
            QUEST REGISTRATION PROTOCOL
          </h2>
          <p style={s.protocolSub} data-ev="hero">
            We use Instagram and WhatsApp to announce drops. We use Meetup to
            secure your slot. No RSVP = No Entry.
          </p>
          <div style={s.protocolGrid}>
            {REG_PROTOCOL.map((step, i) => (
              <article
                key={step.step}
                data-ev="step"
                style={s.stepCard(i === REG_PROTOCOL.length - 1)}
              >
                <span style={s.stepBadge(step.color)}>{step.badge}</span>
                <img
                  src={step.icon}
                  width={28}
                  height={28}
                  alt={step.step}
                  style={{ display: "block" }}
                />
                <h3 style={s.stepTitle}>{step.step}</h3>
                <p style={s.stepDesc}>{step.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── UPCOMING QUESTS ── */}
      <section style={{ ...C, ...s.upcomingSection }}>
        <div style={s.sectionHeader}>
          <h2 style={s.sectionTitle}>UPCOMING QUESTS</h2>
          <div style={s.sectionRule} />
        </div>
        <div style={s.questGrid}>
          {upcomingEvents.map((ev, i) => {
            const tone = ev.typeTone || "orange";
            const color = TONE_COLOR[tone] || COLORS.orange;
            const isLast =
              i === upcomingEvents.length - 1 && upcomingEvents.length === 3;
            return (
              <article key={ev.name} data-ev="card" style={s.questCard(isLast)}>
                <div style={s.questThumb(color)}>
                  <span style={s.typeBadge}>{ev.type}</span>
                  <span style={s.dateBadgeSm}>{ev.dateBadge}</span>
                </div>
                <div style={s.questBody}>
                  <h3 style={s.questName}>{ev.name}</h3>
                  <p style={s.questDesc}>{ev.description}</p>
                  <div style={s.questActions}>
                    <a
                      href={ev.registerUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={s.btnDetails}
                    >
                      DETAILS
                    </a>
                    <a
                      href={ev.registerUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={s.btnRsvp}
                    >
                      RSVP
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
          <article
            data-ev="card"
            style={{
              ...s.questCard(true),
              borderLeft:
                upcomingEvents.length >= 3
                  ? undefined
                  : `3px solid ${COLORS.black}`,
            }}
          >
            <div style={s.ghostThumb}>
              <CalendarIcon />
            </div>
            <div style={s.questBody}>
              <h3 style={{ ...s.questName, color: "#999999" }}>
                END OF YEAR MIXER
              </h3>
              <p style={s.questDesc}>
                Connect with a teammate, bring an idea, and launch something fun
                at the club's year-end social showcase.
              </p>
              <div style={s.questActions}>
                <span style={s.rsvpSoon}>RSVP OPENS SOON</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ── NEVER MISS A DROP ── */}
      <section style={s.socialStrip} data-ev="social">
        <div style={s.socialInner}>
          <div style={s.socialIconWrap}>
            <img
              src="https://img.icons8.com/fluency/48/cloud.png"
              width={36}
              height={36}
              alt=""
              style={{ display: "block" }}
            />
          </div>
          <h2 style={s.socialTitle}>NEVER MISS A DROP</h2>
          <p style={s.socialSub}>
            Real talk — slots go fast. the move is to turn on notifs so u never
            miss an event drop. follow us on insta or join the whatsapp group
            and stay locked in
          </p>
          <div style={s.socialBtns}>
            <a
              ref={igBtnRef}
              href={INSTAGRAM_LINK}
              target="_blank"
              rel="noreferrer"
              style={s.socialBtn}
              onMouseEnter={() => hoverIn(igBtnRef)}
              onMouseLeave={() => hoverOut(igBtnRef)}
            >
              <InstagramIcon size={20} />
              FOLLOW ON INSTAGRAM
            </a>
            <a
              ref={waBtnRef}
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noreferrer"
              style={s.socialBtnOut}
              onMouseEnter={() => hoverIn(waBtnRef)}
              onMouseLeave={() => hoverOut(waBtnRef)}
            >
              <WhatsAppIcon size={20} />
              JOIN WHATSAPP
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
