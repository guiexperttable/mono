// Frame of a video recording (prompt 026, stage 3). CLAUDE.md §10: the series is portrait-friendly, ≤ 60 s.
//
//   E2E_VIDEO_FORMAT=portrait   1080 × 1920 (default)      E2E_VIDEO_FORMAT=landscape   1920 × 1080
//   E2E_VIDEO_SCALE=2           zoom: the page gets size / scale CSS pixels and is drawn with `scale` device pixels
//                               per CSS pixel – larger text in the same frame (the script asks for a zoom of ~150 %)
//
// The zoom is the device scale factor of the BROWSER (`--force-device-scale-factor`, window = viewport, context with
// `viewport: null`). Playwright's own `deviceScaleFactor` does not reach the film: the recorder takes CSS pixels, a
// 540 × 960 page then fills a quarter of the 1080 × 1920 frame (measured with Playwright 1.64).
export interface VideoFormatIf {
  name: 'portrait' | 'landscape';
  /** Size of the video file in pixels. */
  size: { width: number; height: number };
  /** Device pixels per CSS pixel. */
  scale: number;
  /** Viewport of the page in CSS pixels (= size / scale). */
  viewport: { width: number; height: number };
  /** Chromium arguments that give exactly this frame (headless). */
  launchArgs: string[];
}

export function videoFormat(env: NodeJS.ProcessEnv = process.env): VideoFormatIf {
  const name = env.E2E_VIDEO_FORMAT === 'landscape' ? 'landscape' : 'portrait';
  const size = name === 'portrait' ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 };
  const scale = Number(env.E2E_VIDEO_SCALE) || (name === 'portrait' ? 2 : 1.5);
  const viewport = { width: Math.round(size.width / scale), height: Math.round(size.height / scale) };
  const launchArgs = [`--force-device-scale-factor=${scale}`, `--window-size=${viewport.width},${viewport.height}`];
  return { name, size, scale, viewport, launchArgs };
}
