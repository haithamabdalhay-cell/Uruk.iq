import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Language } from '../i18n/translations';
import { URUK_EASE } from './MotionPrimitives';

interface IntroSplashProps {
  lang: Language;
  greeting: string;
  skipLabel: string;
  visible: boolean;
  onComplete: () => void;
}

const URUK_PATHS = [
  // U
  'M4 6H20L17 11V42C17 50 22 55 30 55C32.5 55 34.5 54.5 36.2 53.5L37.5 57.5C35 59 31.8 60 28 60C14 60 7 52 7 40V11L4 6Z',
  'M42 6H58L55 11V40C55 47.5 52 53 45.5 56.5L43.5 52.5C47.2 50.2 48.5 46 48.5 41V11L42 6Z',
  // R
  'M68 6H86L83 11V55L86 60H68L71 55V11L68 6Z',
  'M87 6H104C116 6 123 12 123 21.5C123 29.5 117.5 35 108 37L124 60H111L95.5 37.5C93.5 37.2 91.5 36.5 89.5 35.5L91 31.5C94 33 98 33.5 101.5 33C109 32 113 27.5 113 21.5C113 14.5 108 10.5 99.5 10.5H87V6Z',
  // U
  'M132 6H148L145 11V42C145 50 150 55 158 55C160.5 55 162.5 54.5 164.2 53.5L165.5 57.5C163 59 159.8 60 156 60C142 60 135 52 135 40V11L132 6Z',
  'M170 6H186L183 11V40C183 47.5 180 53 173.5 56.5L171.5 52.5C175.2 50.2 176.5 46 176.5 41V11L170 6Z',
  // K
  'M196 6H214L211 11V55L214 60H196L199 55V11L196 6Z',
  'M242 6H256L227 33L257 60H242L216 35.5L218 31L242 6Z',
];

/**
 * Creative 2.1s Welcome Intro Splash:
 * Flowing liquid golden waves + geometric URUK outline line-draw -> metallic fill
 * -> curved golden wave curtain lifting smoothly to reveal the Hero.
 * Plays on every page load and refresh.
 */
export function IntroSplash({
  lang,
  greeting,
  skipLabel,
  visible,
  onComplete,
}: IntroSplashProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      onComplete();
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="uruk-wave-intro"
          role="status"
          aria-live="polite"
          aria-label={greeting}
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: '-105%',
            transition: { duration: 0.95, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-50 bg-[#0F0D0B] text-[#F5EFE4] flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Ambient radial golden glow behind monogram */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.65, 0.45, 0.6], scale: [0.5, 1.12, 1.0, 1.2] }}
            transition={{ duration: 4.6, ease: URUK_EASE }}
            className="absolute w-[36rem] h-[36rem] rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle, rgba(219,185,107,0.24) 0%, rgba(183,143,58,0.08) 42%, transparent 72%)',
            }}
          />

          {/* Geometric Mesopotamian guide lines drawing smoothly */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 810"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
          >
            <motion.path
              d="M120 405H1320"
              stroke="rgba(219,185,107,0.12)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, ease: URUK_EASE }}
            />
            <motion.circle
              cx="720"
              cy="405"
              r="210"
              stroke="rgba(219,185,107,0.16)"
              strokeWidth="1"
              initial={{ pathLength: 0, rotate: -60, opacity: 0 }}
              animate={{ pathLength: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 2.8, ease: URUK_EASE }}
              style={{ transformOrigin: '720px 405px' }}
            />
            <motion.polygon
              points="720,165 960,405 720,645 480,405"
              stroke="rgba(219,185,107,0.12)"
              strokeWidth="1"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.6, delay: 0.3, ease: URUK_EASE }}
            />
          </svg>

          {/* Dual-Layer Flowing Liquid Golden Waves */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[58%] pointer-events-none overflow-hidden"
          >
            <motion.svg
              viewBox="0 0 1440 360"
              preserveAspectRatio="none"
              className="absolute inset-0 w-[130%] h-full -left-[15%]"
              initial={{ y: '70%', x: '-6%', opacity: 0 }}
              animate={{ y: ['70%', '18%', '10%'], x: ['-6%', '3%', '6%'], opacity: [0, 0.9, 0.85] }}
              transition={{ duration: 4.4, ease: URUK_EASE }}
            >
              <defs>
                <linearGradient id="urukWaveBack" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(183,143,58,0.12)" />
                  <stop offset="50%" stopColor="rgba(219,185,107,0.38)" />
                  <stop offset="100%" stopColor="rgba(183,143,58,0.10)" />
                </linearGradient>
              </defs>
              <path
                d="M0,180 C240,70 460,260 720,150 C980,40 1200,220 1440,115 L1440,360 L0,360 Z"
                fill="url(#urukWaveBack)"
              />
            </motion.svg>

            <motion.svg
              viewBox="0 0 1440 360"
              preserveAspectRatio="none"
              className="absolute inset-0 w-[130%] h-full -left-[15%]"
              initial={{ y: '84%', x: '6%', opacity: 0 }}
              animate={{ y: ['84%', '28%', '20%'], x: ['6%', '-2%', '-6%'], opacity: [0, 1, 1] }}
              transition={{ duration: 4.2, delay: 0.25, ease: URUK_EASE }}
            >
              <defs>
                <linearGradient id="urukWaveStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(183,143,58,0)" />
                  <stop offset="50%" stopColor="rgba(230,212,167,0.95)" />
                  <stop offset="100%" stopColor="rgba(183,143,58,0)" />
                </linearGradient>
                <linearGradient id="urukWaveFront" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(219,185,107,0.2)" />
                  <stop offset="100%" stopColor="rgba(15,13,11,0.96)" />
                </linearGradient>
              </defs>
              <path
                d="M0,210 C280,105 520,275 780,165 C1040,55 1240,215 1440,145 L1440,360 L0,360 Z"
                fill="url(#urukWaveFront)"
              />
              <motion.path
                d="M0,210 C280,105 520,275 780,165 C1040,55 1240,215 1440,145"
                fill="none"
                stroke="url(#urukWaveStroke)"
                strokeWidth="2.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 3.4, delay: 0.4, ease: URUK_EASE }}
              />
            </motion.svg>
          </div>

          {/* Center Geometric URUK Line-Draw + Gold Fill */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            <svg
              viewBox="0 0 260 66"
              className="w-56 sm:w-72 md:w-80 h-auto overflow-visible"
              fill="none"
              role="img"
              aria-label="URUK"
            >
              <defs>
                <linearGradient id="introUrukFill" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F2DFAC" />
                  <stop offset="48%" stopColor="#C5A059" />
                  <stop offset="100%" stopColor="#9E7835" />
                </linearGradient>
              </defs>

              {URUK_PATHS.map((d, idx) => (
                <g key={idx}>
                  {/* Stroke Draw */}
                  <motion.path
                    d={d}
                    stroke="#DBB96B"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 1.55,
                      delay: 0.2 + idx * 0.12,
                      ease: URUK_EASE,
                    }}
                  />
                  {/* Liquid Metallic Gold Fill */}
                  <motion.path
                    d={d}
                    fill="url(#introUrukFill)"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: 1.25,
                      delay: 1.45 + idx * 0.08,
                      ease: URUK_EASE,
                    }}
                  />
                </g>
              ))}
            </svg>

            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.45em' }}
              animate={{ opacity: 1, letterSpacing: '0.28em' }}
              transition={{ duration: 1.25, delay: 1.95, ease: URUK_EASE }}
              className="font-inscribed text-[10px] sm:text-xs text-[#E6D4A7]/90 mt-4"
            >
              BORN IN MESOPOTAMIA
            </motion.p>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 1.4, delay: 1.8, ease: URUK_EASE }}
              className="w-40 h-px bg-gradient-to-r from-transparent via-[#DBB96B] to-transparent my-5"
            />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 2.4, ease: URUK_EASE }}
              className={`text-sm sm:text-base text-[#F5EFE4]/88 ${
                lang === 'en' ? 'font-display-en text-xl tracking-wide' : 'font-arabic text-lg sm:text-xl'
              }`}
            >
              {greeting}
            </motion.p>
          </div>

          {/* Trailing curved gold bottom rim during curtain lift */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 48"
            preserveAspectRatio="none"
            className="absolute bottom-0 inset-x-0 w-full h-8 translate-y-full pointer-events-none"
          >
            <path
              d="M0,0 L1440,0 L1440,12 Q720,56 0,12 Z"
              fill="#0F0D0B"
            />
            <path
              d="M0,12 Q720,56 1440,12"
              fill="none"
              stroke="rgba(219,185,107,0.45)"
              strokeWidth="1.5"
            />
          </svg>

          {/* Subtle Skip Button */}
          <motion.button
            type="button"
            onClick={onComplete}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.35 }}
            className="absolute bottom-6 end-6 z-20 px-3 py-1.5 text-xs font-medium text-[#B9AD9A] hover:text-[#DBB96B] border-b border-[#C5A059]/35 hover:border-[#DBB96B] transition-colors cursor-pointer"
          >
            {skipLabel}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
