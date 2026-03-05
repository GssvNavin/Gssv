'use client'

import { motion } from 'framer-motion'
import FadeIn from './FadeIn'

const certs = [
  {
    badge: '/google-cert-badge.png',
    name: 'Google AI Professional',
    issuer: 'Google',
    year: 'Certificate of Completion',
    extra: '',
    verified: true,
  },
  {
    badge: '/google-cert-badge.png',
    name: 'Google Cloud Data Engineer',
    issuer: 'Google Cloud',
    year: 'Since 2020',
    extra: '',
    verified: true,
  },
  {
    icon: '🔷',
    color: 'from-blue-600 to-indigo-700',
    name: 'Microsoft Azure Data Engineer',
    issuer: 'Microsoft',
    year: '2018 – 2020',
    extra: '',
    verified: true,
  },
  {
    icon: '🎓',
    color: 'from-blue-700 to-blue-900',
    name: 'BE in Electrical & Electronics Engineering',
    issuer: 'Anna University, Chennai',
    year: '2010 – 2014',
    extra: 'CGPA: 9.46 · College Topper',
    verified: true,
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn>
          <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-sky-500 mb-3">
            Certifications &amp; Education
          </p>
        </FadeIn>
        <FadeIn delay={0.05}>
          <h2 className="font-serif text-4xl md:text-5xl text-blue-900 leading-tight mb-3 tracking-tight">
            <em className="text-blue-600 not-italic italic">Credentials</em>
          </h2>
          <div className="w-14 h-1 bg-sky-400 rounded-full mb-4" />
          <p className="text-slate-500 max-w-xl mb-14 text-base">
            Professional certifications and academic background validating cloud, data, and AI expertise.
          </p>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {certs.map((c, i) => (
            <FadeIn key={c.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(15,42,74,0.12)' }}
                className="bg-white rounded-2xl border border-blue-100 p-6 flex flex-col items-center text-center gap-4 shadow-sm transition-shadow duration-300 h-full"
                style={{ borderTop: '3px solid #1a4880' }}
              >
                {/* Badge or icon */}
                {'badge' in c && c.badge ? (
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-md flex items-center justify-center bg-transparent">
                    <img src={c.badge} alt={c.name} className="w-full h-full object-contain" />
                  </div>
                ) : (
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${'color' in c ? c.color : ''} flex items-center justify-center text-2xl shadow-md`}>
                    {'icon' in c ? c.icon : ''}
                  </div>
                )}

                {/* Name & issuer */}
                <div>
                  <h4 className="font-bold text-blue-900 text-sm leading-snug mb-1">{c.name}</h4>
                  <p className="text-slate-400 text-xs">{c.issuer}</p>
                  {c.extra && (
                    <p className="text-blue-600 text-xs font-semibold mt-1">{c.extra}</p>
                  )}
                </div>

                {/* Year badge */}
                <div className="mt-auto">
                  <span className="px-3 py-1 bg-green-50 text-green-700 border border-green-200 text-xs font-semibold rounded-full">
                    ✓ {c.year}
                  </span>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
