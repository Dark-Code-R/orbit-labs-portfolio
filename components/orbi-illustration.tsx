import styles from "./orbi.module.css";

/** The paws pivot independently so Orbi can walk, land and hang from the cursor. */
export function OrbiIllustration() {
  return (
    <svg className={styles.art} viewBox="0 0 128 124" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <linearGradient id="orbi-suit" x2=".3" y2="1">
          <stop stopColor="#fff" /><stop offset=".66" stopColor="#ece9ff" /><stop offset="1" stopColor="#a29cca" />
        </linearGradient>
        <radialGradient id="orbi-fur" cx=".36" cy=".24" r=".8">
          <stop stopColor="#4e4874" /><stop offset=".6" stopColor="#272344" /><stop offset="1" stopColor="#14132e" />
        </radialGradient>
        <linearGradient id="orbi-glass" x2=".68" y2="1">
          <stop stopColor="#fcfbff"/><stop offset=".5" stopColor="#d6ceff"/><stop offset="1" stopColor="#8072bb"/>
        </linearGradient>
        <linearGradient id="orbi-orange" x2=".2" y2="1">
          <stop stopColor="#ffa061"/><stop offset=".58" stopColor="#f36a40"/><stop offset="1" stopColor="#d44c24"/>
        </linearGradient>
      </defs>

      <g className={styles.cat}>
        <g className={styles.tail} stroke="var(--ink)">
          <path d="M55 107Q26 121 18 100T8 89" strokeWidth="12" />
          <path d="M17 99Q13 85 8 89" stroke="#f06b46" strokeWidth="8" />
          <path d="M15 105l7-4m-1 10 6-6" stroke="#7972a2" strokeWidth="3" />
        </g>
        <g className={styles.thruster} data-thruster="">
          <path d="M36 106Q31 121 40 140Q51 120 47 106Z" fill="#f06b46" />
          <path d="M39 107Q36 118 41 129Q47 115 44 107Z" fill="#fff1bd" />
          <path d="M31 119l-2 6m18 7-1 4" stroke="#ff965e" strokeWidth="2.8" />
        </g>
        <g stroke="var(--ink)" strokeWidth="3" fill="url(#orbi-suit)">
          <g className={styles.leftBoot}>
            <path d="M48 101q-5 8-5 15 0 6 10 6t11-5l1-14z" />
            <path d="M44 117q6 3 18 1" />
          </g>
          <g className={styles.rightBoot}>
            <path d="m70 101 13 2q4 6 4 10 8 9-8 9-10 0-11-5l-1-12z" />
            <path d="M70 118q9 2 17-1" />
          </g>
          <g className={styles.body}>
            <rect x="35" y="79" width="20" height="30" rx="7" fill="url(#orbi-orange)" />
            <path d="M49 84q-6 10-3 22 2 8 20 8t19-9q1-14-7-21z" />
            <g className={styles.rightPaw}>
              <path d="M82 89q10 3 13 12 1 8-6 8-5 0-9-10" />
              <path d="m86 104 7-4" stroke="#ef693f" strokeWidth="4" />
            </g>
            <g className={styles.leftPaw}>
              <path d="M47 90q-9 3-10 13-1 8 7 7 6-2 7-11" />
              <path d="m39 101 10 3" stroke="#ef693f" strokeWidth="4" />
            </g>
            <ellipse cx="66" cy="88" rx="21" ry="6" fill="url(#orbi-orange)" />
            <circle cx="66" cy="103" r="5" strokeWidth="2.6" />
            <ellipse cx="66" cy="103" rx="10" ry="3" transform="rotate(-34 66 103)" strokeWidth="1.6" />
            <circle cx="73" cy="97" r="2.1" fill="#f06b46" stroke="none" />

            <g className={styles.helmet}>
              <ellipse cx="65" cy="48" rx="46" ry="44" fill="url(#orbi-glass)" strokeWidth="3.4" />
              <ellipse cx="65" cy="48" rx="42.7" ry="40.7" stroke="#fffcf2" strokeWidth="2.6" />
              <path d="M5 72Q1 57 20 42m85-14q15-4 17 6" fill="none" stroke="#c84d27" strokeWidth="4.8" />
              <g className={styles.face}>
                <path d="M30 48Q25 26 30 20q4-4 23 8 13-4 25 0 17-13 21-10 5 4 2 29 8 13-3 25-10 11-32 11-27 0-35-12-7-10-1-23Z" fill="url(#orbi-fur)" />
                <path d="m34 27 11 7-10 6zm61-2-10 8 10 6z" fill="#f58c6a" stroke="none" />
                <g fill="none" stroke="#7972a2" strokeWidth="2.5">
                  <path d="m59 31 1 4m6-5v6m7-5-1 4" />
                </g>
                <g className={styles.eyes} stroke="none">
                  {[49, 83].map(x => (
                    <g key={x}>
                      <ellipse cx={x} cy="52" rx="8.4" ry="10" fill="#fffaf0" />
                      <g className={styles.pupil}>
                        <ellipse cx={x} cy="52" rx="5.7" ry="7.1" fill="#0b1c1d" />
                        <circle cx={x - 2} cy="49.4" r="2" fill="#fff" />
                      </g>
                    </g>
                  ))}
                </g>
                <path className={styles.smile} d="M42 54q7-11 14 0m20 0q7-11 14 0" stroke="#fff9ee" strokeWidth="4" fill="none" />
                <path d="M66 62q-3 6-7 1m7-1q3 6 7 1" fill="none" stroke="#fff4e2" strokeWidth="2.6" />
                <path d="M63 59h6l-3 3z" stroke="#ff9973" strokeWidth="2" fill="#ff9973" />
                <path d="M38 63h5m46 0h5" stroke="#fa8861" strokeWidth="4.4" />
              </g>
              <path d="M36 18Q47 8 66 9m26 8 3 2" stroke="white" strokeWidth="4" fill="none" />
              <path d="M5 72C8 104 117 78 122 34" stroke="#87371d" strokeWidth="6" fill="none" />
              <path d="M5 71C8 103 117 77 122 33" stroke="#ff804d" strokeWidth="4.5" fill="none" />
              <circle cx="117" cy="46" r="7.3" fill="url(#orbi-orange)" strokeWidth="2.2" />
              <circle cx="115" cy="43" r="2" fill="#ffead0" stroke="none" />
            </g>
          </g>
        </g>
      </g>
      <g className={styles.heart} stroke="none">
        <path d="M66-7 54-18c-7-8 4-17 12-8 8-9 19 0 12 8z" fill="url(#orbi-orange)" />
        <path d="m39-22 2 6 6 2-6 2-2 6-2-6-6-2 6-2zm50-17 2 6 6 2-6 2-2 6-2-6-6-2 6-2z" fill="#f06b46" />
      </g>
    </svg>
  );
}
