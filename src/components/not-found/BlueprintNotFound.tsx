import Link from 'next/link';
import styles from './BlueprintNotFound.module.css';

/* 404 page drawn as a technical blueprint. Server component: no client JS. */

export type BlueprintNotFoundCopy = {
  sheet: string;
  site: string;
  title: string;
  body: string;
  cta: string;
  width: string;
  height: string;
  missing: string;
  block: { drawing: [string, string]; status: [string, string]; drawnBy: [string, string] };
};

const EN: BlueprintNotFoundCopy = {
  sheet: 'SHEET 404',
  site: 'ROSSIDEV.VERCEL.APP',
  title: 'This page isn’t on the plans.',
  body: 'It was moved, renamed or never built. The rest of the site is right where I left it.',
  cta: 'RETURN TO HOME →',
  width: 'WIDTH: UNKNOWN',
  height: 'HEIGHT: N/A',
  missing: 'MISSING PIECE · PAGE NOT FOUND',
  block: { drawing: ['DRAWING', 'PAGE NOT FOUND'], status: ['STATUS', '404'], drawnBy: ['DRAWN BY', 'G. ROSSI'] },
};

// Rótulos do desenho em mono 12px + 1.5px de espaçamento: 8.7 unidades por caractere.
// O fundo da cota e a legenda acompanham o tamanho do texto (em inglês, ficam como no original).
const CHAR_W = 8.7;
const RIGHT_EDGE = 1130; // borda direita do viewBox

export default function BlueprintNotFound({ copy = EN, homeHref = '/' }: { copy?: BlueprintNotFoundCopy; homeHref?: string }) {
  const maskW = Math.max(148, copy.width.length * CHAR_W + 26);
  const missingW = copy.missing.length * CHAR_W;
  const leaderEnd = Math.min(860, RIGHT_EDGE - 6 - missingW);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div className={styles.sheet}>
          <span>{copy.sheet}</span>
          <span className={styles.site}>{copy.site}</span>
        </div>
        <svg className={styles.north} viewBox="-18 -18 36 36" aria-hidden="true">
          <circle r="16" className={styles.thin} />
          <path d="M0 -12 L5 4 L0 0 L-5 4 Z" className={styles.solid} />
        </svg>
      </header>

      <svg className={styles.drawing} viewBox="220 140 910 300" role="img" aria-label="404, page not found">
        <text x="640" y="380" className={styles.digits}>404</text>

        <line x1="245" y1="420" x2="1035" y2="420" className={styles.dim} />
        <line x1="245" y1="410" x2="245" y2="430" className={styles.dim} />
        <line x1="1035" y1="410" x2="1035" y2="430" className={styles.dim} />
        <rect x={640 - maskW / 2} y="410" width={maskW} height="20" className={styles.mask} />
        <text x="640" y="425" className={styles.dimText}>{copy.width}</text>

        <line x1="1080" y1="160" x2="1080" y2="380" className={styles.dim} />
        <line x1="1070" y1="160" x2="1090" y2="160" className={styles.dim} />
        <line x1="1070" y1="380" x2="1090" y2="380" className={styles.dim} />
        <text transform="translate(1104 270) rotate(90)" className={styles.dimText}>{copy.height}</text>

        <circle cx="640" cy="248" r="5" className={styles.pin} />
        <polyline points={`640,248 690,150 ${leaderEnd},150`} className={styles.leader} />
        <text x={leaderEnd + 6} y="154" className={styles.missing}>{copy.missing}</text>
      </svg>

      <footer className={styles.footer}>
        <div className={styles.message}>
          <h1>{copy.title}</h1>
          <p>{copy.body}</p>
          <Link href={homeHref} className={styles.cta}>{copy.cta}</Link>
        </div>

        <dl className={styles.titleBlock}>
          {[copy.block.drawing, copy.block.status, copy.block.drawnBy].map(([k, v]) => (
            <div key={k} className={styles.row}>
              <dt>{k}</dt>
              <dd className={k === copy.block.status[0] ? styles.status : undefined}>{v}</dd>
            </div>
          ))}
        </dl>
      </footer>
    </main>
  );
}
