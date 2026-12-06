import styles from "./build-log.module.css";

type DiagramKind = "middleman" | "unhook" | "samuel" | "portfolio" | "synapse" | "cloud";

export function ArchitectureDiagram({ kind }: { kind: DiagramKind }) {
  if (kind === "unhook") {
    return (
      <figure className={styles.diagramFrame}>
        <svg viewBox="0 0 560 156" role="img" aria-label="Unhook architecture: Browser receipt paste to Next.js /api/extract to Meta Model API muse-spark-1.3 and back to localStorage" className={styles.diagramSvg}>
          <rect x="12" y="26" width="142" height="96" rx="4" className={styles.nodeLight} />
          <text x="26" y="54" className={styles.nodeLabel}>Browser UI</text>
          <text x="26" y="76" className={styles.nodeSub}>Receipt paste</text>
          <text x="26" y="96" className={styles.nodeSub}>localStorage only</text>

          <path d="M154 64 H204" className={styles.arrow} />
          <polygon points="204,59 214,64 204,69" className={styles.arrowHead} />
          <path d="M214 86 H164" className={styles.arrowMuted} />
          <polygon points="164,81 154,86 164,91" className={styles.arrowHeadMuted} />

          <rect x="214" y="26" width="136" height="96" rx="4" className={styles.nodeDark} />
          <text x="228" y="54" className={styles.nodeLabelDark}>POST /api/extract</text>
          <text x="228" y="76" className={styles.nodeSubDark}>Next.js server route</text>
          <text x="228" y="96" className={styles.nodeSubDark}>Holds API key</text>

          <path d="M350 64 H400" className={styles.arrow} />
          <polygon points="400,59 410,64 400,69" className={styles.arrowHead} />
          <path d="M410 86 H360" className={styles.arrowMuted} />
          <polygon points="360,81 350,86 360,91" className={styles.arrowHeadMuted} />

          <rect x="410" y="26" width="138" height="96" rx="4" className={styles.nodeAccent} />
          <text x="424" y="54" className={styles.nodeLabelAccent}>Meta Model API</text>
          <text x="424" y="76" className={styles.nodeSubAccent}>muse-spark-1.3</text>
          <text x="424" y="96" className={styles.nodeSubAccent}>json_schema output</text>
        </svg>
        <figcaption>Unhook data flow · Verified public repo architecture</figcaption>
      </figure>
    );
  }

  if (kind === "samuel") {
    return (
      <figure className={styles.diagramFrame}>
        <svg viewBox="0 0 560 156" role="img" aria-label="S.A.M.U.E.L. offline-first pipeline: Vosk STT to Python worker thread to Wikipedia or psutil to Piper TTS and PyQt6 HUD" className={styles.diagramSvg}>
          <rect x="12" y="28" width="118" height="92" rx="4" className={styles.nodeDark} />
          <text x="24" y="56" className={styles.nodeLabelDark}>Vosk STT</text>
          <text x="24" y="78" className={styles.nodeSubDark}>Offline voice</text>
          <text x="24" y="96" className={styles.nodeSubDark}>4GB RAM cap</text>

          <path d="M130 74 H164" className={styles.arrow} />
          <polygon points="164,69 174,74 164,79" className={styles.arrowHead} />

          <rect x="174" y="28" width="144" height="92" rx="4" className={styles.nodeLight} />
          <text x="188" y="56" className={styles.nodeLabel}>Python Core</text>
          <text x="188" y="78" className={styles.nodeSub}>Wikipedia + Notes</text>
          <text x="188" y="96" className={styles.nodeSub}>psutil battery/sys</text>

          <path d="M318 74 H352" className={styles.arrow} />
          <polygon points="352,69 362,74 352,79" className={styles.arrowHead} />

          <rect x="362" y="28" width="186" height="92" rx="4" className={styles.nodeAccent} />
          <text x="376" y="56" className={styles.nodeLabelAccent}>PyQt6 HUD + Piper</text>
          <text x="376" y="78" className={styles.nodeSubAccent}>Arc-reactor console</text>
          <text x="376" y="96" className={styles.nodeSubAccent}>Qt signal thread queue</text>
        </svg>
        <figcaption>S.A.M.U.E.L. v4 · Offline-first Linux pipeline</figcaption>
      </figure>
    );
  }

  if (kind === "middleman") {
    return (
      <figure className={styles.diagramFrame}>
        <svg viewBox="0 0 560 156" role="img" aria-label="The Middleman audit boundary: Browse-only production isolated from gated Escrow v2 preview database" className={styles.diagramSvg}>
          <rect x="12" y="26" width="166" height="96" rx="4" className={styles.nodeLight} />
          <text x="26" y="54" className={styles.nodeLabel}>Live Browse Mode</text>
          <text x="26" y="76" className={styles.nodeSub}>Checkout paused</text>
          <text x="26" y="96" className={styles.nodeSub}>Safe seller views</text>

          <line x1="202" y1="22" x2="202" y2="128" className={styles.barrierLine} />
          <text x="214" y="42" className={styles.nodeSub}>Feature gate</text>
          <text x="214" y="60" className={styles.nodeSub}>+ DB isolation</text>

          <rect x="312" y="26" width="236" height="96" rx="4" className={styles.nodeDark} />
          <text x="326" y="54" className={styles.nodeLabelDark}>Escrow v2 Preview</text>
          <text x="326" y="76" className={styles.nodeSubDark}>Isolated Supabase project</text>
          <text x="326" y="96" className={styles.nodeSubDark}>99 unit + 4 access checks</text>
        </svg>
        <figcaption>Oct 25 audit · Database &amp; checkout isolation boundary</figcaption>
      </figure>
    );
  }

  if (kind === "portfolio") {
    return (
      <figure className={styles.diagramFrame}>
        <svg viewBox="0 0 560 156" role="img" aria-label="bukssamuel.dev architecture: Static Next.js export behind Cloudflare Worker canonical routing and virtual terminal engine" className={styles.diagramSvg}>
          <rect x="12" y="28" width="158" height="92" rx="4" className={styles.nodeDark} />
          <text x="26" y="56" className={styles.nodeLabelDark}>Cloudflare Worker</text>
          <text x="26" y="78" className={styles.nodeSubDark}>www → bukssamuel.dev</text>
          <text x="26" y="96" className={styles.nodeSubDark}>noindex on workers.dev</text>

          <path d="M170 74 H204" className={styles.arrow} />
          <polygon points="204,69 214,74 204,79" className={styles.arrowHead} />

          <rect x="214" y="28" width="156" height="92" rx="4" className={styles.nodeLight} />
          <text x="228" y="56" className={styles.nodeLabel}>Next.js Export</text>
          <text x="228" y="78" className={styles.nodeSub}>Single-page narrative</text>
          <text x="228" y="96" className={styles.nodeSub}>JSON-LD + sitemap</text>

          <path d="M370 74 H404" className={styles.arrow} />
          <polygon points="404,69 414,74 404,79" className={styles.arrowHead} />

          <rect x="414" y="28" width="134" height="92" rx="4" className={styles.nodeAccent} />
          <text x="428" y="56" className={styles.nodeLabelAccent}>Virtual Shell</text>
          <text x="428" y="78" className={styles.nodeSubAccent}>In-memory VFS</text>
          <text x="428" y="96" className={styles.nodeSubAccent}>Node test suite</text>
        </svg>
        <figcaption>bukssamuel.dev · Static export &amp; Worker routing</figcaption>
      </figure>
    );
  }

  if (kind === "synapse") {
    return (
      <figure className={styles.diagramFrame}>
        <svg viewBox="0 0 560 156" role="img" aria-label="Project SYNAPSE flow: Independent model answers feeding structured critique and revision logs" className={styles.diagramSvg}>
          <rect x="12" y="28" width="154" height="92" rx="4" className={styles.nodeDark} />
          <text x="26" y="56" className={styles.nodeLabelDark}>Independent Pass</text>
          <text x="26" y="78" className={styles.nodeSubDark}>Models answer solo</text>
          <text x="26" y="96" className={styles.nodeSubDark}>No premature merge</text>

          <path d="M166 74 H202" className={styles.arrow} />
          <polygon points="202,69 212,74 202,79" className={styles.arrowHead} />

          <rect x="212" y="28" width="158" height="92" rx="4" className={styles.nodeLight} />
          <text x="226" y="56" className={styles.nodeLabel}>Critique Round</text>
          <text x="226" y="78" className={styles.nodeSub}>Cross-examination</text>
          <text x="226" y="96" className={styles.nodeSub}>Disagreement kept</text>

          <path d="M370 74 H406" className={styles.arrow} />
          <polygon points="406,69 416,74 406,79" className={styles.arrowHead} />

          <rect x="416" y="28" width="132" height="92" rx="4" className={styles.nodeAccent} />
          <text x="430" y="56" className={styles.nodeLabelAccent}>Transcript Log</text>
          <text x="430" y="78" className={styles.nodeSubAccent}>Revision diff</text>
          <text x="430" y="96" className={styles.nodeSubAccent}>State preserved</text>
        </svg>
        <figcaption>SYNAPSE · Multi-model critique without forced consensus</figcaption>
      </figure>
    );
  }

  return (
    <figure className={styles.diagramFrame}>
      <svg viewBox="0 0 560 156" role="img" aria-label="Cloud and Linux learning tracks: AWS IAM, EC2, S3, VPC paired with Linux Mint and Cloudflare DNS" className={styles.diagramSvg}>
        <rect x="12" y="28" width="164" height="92" rx="4" className={styles.nodeDark} />
        <text x="26" y="56" className={styles.nodeLabelDark}>AWS Foundations</text>
        <text x="26" y="78" className={styles.nodeSubDark}>IAM · EC2 · S3 · VPC</text>
        <text x="26" y="96" className={styles.nodeSubDark}>Practitioner study</text>

        <path d="M176 74 H210" className={styles.arrow} />
        <polygon points="210,69 220,74 210,79" className={styles.arrowHead} />

        <rect x="220" y="28" width="160" height="92" rx="4" className={styles.nodeLight} />
        <text x="234" y="56" className={styles.nodeLabel}>Linux Mint Daily</text>
        <text x="234" y="78" className={styles.nodeSub}>Muse Code CLI</text>
        <text x="234" y="96" className={styles.nodeSub}>Git &amp; local tools</text>

        <path d="M380 74 H414" className={styles.arrow} />
        <polygon points="414,69 424,74 414,79" className={styles.arrowHead} />

        <rect x="424" y="28" width="124" height="92" rx="4" className={styles.nodeAccent} />
        <text x="438" y="56" className={styles.nodeLabelAccent}>Edge &amp; Hosting</text>
        <text x="438" y="78" className={styles.nodeSubAccent}>Cloudflare DNS</text>
        <text x="438" y="96" className={styles.nodeSubAccent}>Vercel previews</text>
      </svg>
      <figcaption>Infrastructure &amp; systems study track · 2026</figcaption>
    </figure>
  );
}
