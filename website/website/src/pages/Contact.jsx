import { useEffect, useRef, useState } from 'react'
import anime from '../utils/anime'
import { COLORS, FONTS, WEIGHT, SHADOW } from '../styles/tokens'
import { InstagramIcon, WhatsAppIcon } from '../components/PixelIcons'

const C = { maxWidth: '1200px', marginInline: 'auto', paddingInline: '48px' }

const INSTAGRAM_LINK = 'https://www.instagram.com/murdochdubaislt/'
const WHATSAPP_LINK  = '#'

export default function Contact() {
  const [form,   setForm]   = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const sendBtnRef          = useRef(null)
  const successRef          = useRef(null)

  useEffect(() => {
    const els = document.querySelectorAll('[data-contact]')
    els.forEach(el => { el.style.opacity = '0'; el.style.transform = 'translateY(16px)' })
    anime({ targets: '[data-contact]', opacity: [0,1], translateY: [16,0], delay: anime.stagger(70), duration: 650, easing: 'easeOutExpo' })
  }, [])

  useEffect(() => {
    if (status !== 'success' || !successRef.current) return
    anime.set(successRef.current, { opacity: 0, translateY: 10 })
    anime({ targets: successRef.current, opacity: [0,1], translateY: [10,0], duration: 600, easing: 'easeOutExpo' })
  }, [status])

  const onSubmit = (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    if (sendBtnRef.current) anime({ targets: sendBtnRef.current, translateY: 2, scale: 0.98, duration: 120, easing: 'easeOutQuad' })
    setTimeout(() => setStatus('success'), 700)
  }

  const s = {
    page: { background: COLORS.bg, paddingBottom: '48px' },

    hero: { ...C, paddingBlock: '48px 24px', display: 'grid', gridTemplateColumns: '1fr auto', gap: '24px', alignItems: 'flex-start' },
    heroBadge: { display: 'inline-block', fontFamily: FONTS.mono, fontSize: '10px', fontWeight: WEIGHT.bold, letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.black, border: `2px solid ${COLORS.black}`, padding: '5px 12px', marginBottom: '16px' },
    heroTitle: { fontFamily: FONTS.heading, fontWeight: WEIGHT.black, fontSize: 'clamp(2rem, 5.5vw, 3.2rem)', textTransform: 'uppercase', color: COLORS.black, lineHeight: 1.1, letterSpacing: '0.02em', marginBottom: '14px' },
    heroTitleBox: { display: 'inline-block', color: COLORS.blue, border: `3px solid ${COLORS.blue}`, padding: '0 0.22em', lineHeight: 1.15 },
    heroSub: { fontFamily: FONTS.mono, fontSize: '14px', color: COLORS.muted, maxWidth: '420px', lineHeight: 1.8, borderLeft: '3px solid #CCCCCC', paddingLeft: '14px' },
    heroFrame: { width: '150px', height: '130px', border: `3px solid ${COLORS.black}`, boxShadow: SHADOW.card, background: COLORS.white, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },

    divider: { ...C, height: 0, borderTop: '2px dashed rgba(0,0,0,0.18)', marginBottom: '32px' },

    layout: { ...C, display: 'grid', gridTemplateColumns: '1fr 1.55fr', gap: '24px', alignItems: 'flex-start' },

    left: { display: 'flex', flexDirection: 'column', gap: '14px' },

    baseCard: { position: 'relative', border: `3px solid ${COLORS.black}`, background: COLORS.white, boxShadow: SHADOW.card, padding: '20px' },
    baseDecor: { position: 'absolute', top: '-5px', left: '-5px', width: 14, height: 14, background: COLORS.blue, border: `2px solid ${COLORS.black}` },
    baseHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' },
    baseTitle: { fontFamily: FONTS.heading, fontWeight: WEIGHT.black, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.06em', color: COLORS.black },
    metaLabel: { fontFamily: FONTS.mono, fontSize: '10px', fontWeight: WEIGHT.bold, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#888888', marginTop: '10px' },
    metaValue: { fontFamily: FONTS.mono, fontSize: '13px', color: COLORS.black, lineHeight: 1.5 },

    nodesCard: { position: 'relative', border: `3px solid ${COLORS.black}`, background: COLORS.purple, boxShadow: SHADOW.card, padding: '20px' },
    nodesDecor: { position: 'absolute', top: '-5px', right: '-5px', width: 14, height: 14, background: COLORS.orange, border: `2px solid ${COLORS.black}` },
    nodesHeader: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' },
    nodesTitle: { fontFamily: FONTS.heading, fontWeight: WEIGHT.black, fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.06em', color: COLORS.white },
    nodesSub: { fontFamily: FONTS.mono, fontSize: '12px', color: 'rgba(255,255,255,0.68)', lineHeight: 1.65, marginBottom: '14px' },
    nodeLink: { display: 'flex', alignItems: 'center', gap: '10px', fontFamily: FONTS.heading, fontWeight: WEIGHT.bold, fontSize: '12px', letterSpacing: '0.1em', textTransform: 'uppercase', color: COLORS.white, background: 'transparent', border: '2px solid rgba(255,255,255,0.35)', padding: '10px 14px', textDecoration: 'none', marginBottom: '8px', transition: 'border-color 0.15s, transform 0.15s' },
    nodeArrow: { marginLeft: 'auto', fontSize: '1rem' },

    right: { display: 'flex', flexDirection: 'column', gap: '14px' },

    formCard: { border: `3px solid ${COLORS.black}`, background: COLORS.white, boxShadow: SHADOW.card, overflow: 'hidden' },
    formHeader: { background: COLORS.bgDark, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: '6px', borderBottom: '2px solid rgba(255,255,255,0.08)' },
    termDot: { width: 10, height: 10, borderRadius: '50%', flexShrink: 0 },
    formTitle: { fontFamily: FONTS.mono, fontSize: '11px', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.1em', marginLeft: '8px' },
    form: { padding: '20px', display: 'flex', flexDirection: 'column', gap: '14px' },
    field: { display: 'flex', flexDirection: 'column', gap: '6px' },
    fieldLabel: { fontFamily: FONTS.mono, fontSize: '10px', fontWeight: WEIGHT.bold, letterSpacing: '0.12em', textTransform: 'uppercase', color: COLORS.muted },
    inputWrap: { display: 'flex', alignItems: 'center', gap: '10px', border: '2px solid #DDDDDD', padding: '0 12px', transition: 'border-color 0.15s' },
    input: { flex: 1, border: 'none', outline: 'none', fontFamily: FONTS.mono, fontSize: '13px', color: COLORS.black, padding: '10px 0', background: 'transparent' },
    textarea: { flex: 1, border: 'none', outline: 'none', fontFamily: FONTS.mono, fontSize: '13px', color: COLORS.black, padding: '10px 0', background: 'transparent', resize: 'vertical', minHeight: '90px' },
    formFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginTop: '4px' },
    secureLabel: { display: 'inline-flex', alignItems: 'center', gap: '6px', fontFamily: FONTS.mono, fontSize: '11px', fontWeight: WEIGHT.bold, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.orange },
    sendBtn: { fontFamily: FONTS.heading, fontWeight: WEIGHT.black, fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.08em', background: COLORS.orange, color: COLORS.white, padding: '11px 20px', border: `2px solid ${COLORS.black}`, boxShadow: SHADOW.card, cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s' },

    successCard: { border: '2px dashed #BBBBBB', background: '#F9F8F3', padding: '20px', display: 'flex', alignItems: 'flex-start', gap: '14px' },
    successIcon: { width: 48, height: 48, background: 'rgba(255,107,43,0.1)', border: `2px solid ${COLORS.orange}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
    successTitle: { fontFamily: FONTS.heading, fontWeight: WEIGHT.black, fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.06em', color: COLORS.black, marginBottom: '4px' },
    successSub: { fontFamily: FONTS.mono, fontSize: '12px', color: COLORS.muted, lineHeight: 1.7 },
  }

  return (
    <div style={s.page}>

      {/* ── HERO ── */}
      <header style={s.hero}>
        <div>
          <span style={s.heroBadge} data-contact>COMM CHANNEL OPEN</span>
          <h1 style={s.heroTitle} data-contact>
            PING THE <span style={s.heroTitleBox}>SERVER</span>
          </h1>
          <p style={s.heroSub} data-contact>
            Got questions about AWS, want to partner for an event, or just need help deploying your first container? Send us a packet.
          </p>
        </div>
        <div style={s.heroFrame} data-contact aria-hidden>
          <img src="https://img.icons8.com/fluency/96/imac.png" width={80} height={80} alt="computer" style={{ display: 'block' }} />
        </div>
      </header>

      <div style={s.divider} data-contact aria-hidden />

      {/* ── LAYOUT ── */}
      <div style={s.layout}>

        {/* LEFT */}
        <div style={s.left}>
          {/* BASE STATION */}
          <div style={s.baseCard} data-contact>
            <div style={s.baseDecor} aria-hidden />
            <div style={s.baseHeader}>
              <img src="https://img.icons8.com/fluency/48/marker.png" width={18} height={18} alt="" style={{ display: 'block' }} />
              <span style={s.baseTitle}>BASE STATION</span>
            </div>
            <p style={s.metaLabel}>LOCATION</p>
            <p style={s.metaValue}>Murdoch University Dubai</p>
            <p style={s.metaValue}>Dubai Knowledge Park, Block 18</p>
          </div>

          {/* NETWORK NODES */}
          <div style={s.nodesCard} data-contact>
            <div style={s.nodesDecor} aria-hidden />
            <div style={s.nodesHeader}>
              <img src="https://img.icons8.com/fluency/48/share.png" width={18} height={18} alt="" style={{ display: 'block' }} />
              <span style={s.nodesTitle}>NETWORK NODES</span>
            </div>
            <p style={s.nodesSub}>Connect with us directly on our active channels.</p>
            <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" style={s.nodeLink}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.white; e.currentTarget.style.transform = 'translate(-1px,-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.transform = '' }}
            >
              <InstagramIcon size={18} />
              <span>INSTAGRAM</span>
              <span style={s.nodeArrow}>&#8599;</span>
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" style={{ ...s.nodeLink, marginBottom: 0 }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.white; e.currentTarget.style.transform = 'translate(-1px,-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.35)'; e.currentTarget.style.transform = '' }}
            >
              <WhatsAppIcon size={18} />
              <span>WHATSAPP GROUP</span>
              <span style={s.nodeArrow}>&#8599;</span>
            </a>
          </div>
        </div>

        {/* RIGHT */}
        <div style={s.right}>
          <div style={s.formCard} data-contact>
            <div style={s.formHeader}>
              <span style={{ ...s.termDot, background: '#ff5f56' }} />
              <span style={{ ...s.termDot, background: '#ffbd2e' }} />
              <span style={{ ...s.termDot, background: '#27c93f' }} />
              <span style={s.formTitle}>SEND_PACKET.SH</span>
            </div>

            {status !== 'success' ? (
              <form style={s.form} onSubmit={onSubmit}>
                <label style={s.field}>
                  <span style={s.fieldLabel}>PLAYER NAME</span>
                  <div style={s.inputWrap}
                    onFocus={e => e.currentTarget.style.borderColor = COLORS.purple}
                    onBlur={e => e.currentTarget.style.borderColor = '#DDDDDD'}
                  >
                    <img src="https://img.icons8.com/fluency/48/user.png" width={15} height={15} alt="" style={{ display: 'block', flexShrink: 0 }} />
                    <input style={s.input} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Enter your full name..." required />
                  </div>
                </label>
                <label style={s.field}>
                  <span style={s.fieldLabel}>COMMS ADDRESS (EMAIL)</span>
                  <div style={s.inputWrap}
                    onFocus={e => e.currentTarget.style.borderColor = COLORS.purple}
                    onBlur={e => e.currentTarget.style.borderColor = '#DDDDDD'}
                  >
                    <img src="https://img.icons8.com/fluency/48/email.png" width={15} height={15} alt="" style={{ display: 'block', flexShrink: 0 }} />
                    <input style={s.input} type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="you@murdoch.edu.au" required />
                  </div>
                </label>
                <label style={s.field}>
                  <span style={s.fieldLabel}>PAYLOAD (MESSAGE)</span>
                  <div style={{ ...s.inputWrap, alignItems: 'flex-start' }}
                    onFocus={e => e.currentTarget.style.borderColor = COLORS.purple}
                    onBlur={e => e.currentTarget.style.borderColor = '#DDDDDD'}
                  >
                    <img src="https://img.icons8.com/fluency/48/chat.png" width={15} height={15} alt="" style={{ display: 'block', flexShrink: 0, marginTop: '12px' }} />
                    <textarea style={s.textarea} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} placeholder="Type your message here..." rows={4} required />
                  </div>
                </label>
                <div style={s.formFooter}>
                  <span style={s.secureLabel}>
                    <img src="https://img.icons8.com/fluency/48/shield.png" width={13} height={13} alt="" style={{ display: 'block' }} />
                    SECURE CONNECTION
                  </span>
                  <button ref={sendBtnRef} type="submit" style={s.sendBtn} disabled={status === 'sending'}
                    onMouseEnter={e => { if (status !== 'sending') { e.currentTarget.style.transform = 'translate(-2px,-2px)'; e.currentTarget.style.boxShadow = '6px 6px 0 #111' } }}
                    onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = SHADOW.card }}
                  >
                    {status === 'sending' ? 'SENDING...' : 'TRANSMIT DATA'}
                  </button>
                </div>
              </form>
            ) : (
              <div style={{ padding: '20px' }}>
                <p style={{ fontFamily: FONTS.mono, fontSize: '13px', color: COLORS.muted }}>Message sent. See confirmation below.</p>
              </div>
            )}
          </div>

          {status === 'success' && (
            <div ref={successRef} style={s.successCard}>
              <div style={s.successIcon}>
                <img src="https://img.icons8.com/fluency/48/checkmark.png" width={22} height={22} alt="Success" style={{ display: 'block' }} />
              </div>
              <div>
                <h3 style={s.successTitle}>TRANSMISSION SUCCESSFUL</h3>
                <p style={s.successSub}>Your message is in our inbox. We usually reply within 48 hours.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
