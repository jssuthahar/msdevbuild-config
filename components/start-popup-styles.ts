/** Start learning popup styles (StartLearningPopup.astro), imported on the first click only so other pages pay nothing. */
export default `
  .mss {
    position: fixed; inset: 0; margin: auto; height: fit-content;
    --mss-bg: linear-gradient(150deg, #fffaf0 0%, #fff1da 60%, #ffe6c2 100%);
    --mss-line: #f1d19b;
    --mss-text: #3b2410;
    --mss-muted: #6b4a2b;
    width: min(26rem, calc(100vw - 2rem));
    max-height: calc(100dvh - 2rem);
    padding: 1.6rem 1.4rem 1.3rem;
    border: 1px solid var(--mss-line);
    border-radius: 1.3rem;
    background: var(--mss-bg);
    color: var(--mss-text);
    box-shadow: 0 30px 70px -20px rgb(120 60 10 / 0.5);
    font-family: var(--font-sans, system-ui, sans-serif);
    overflow-y: auto;
  }
  .mss::backdrop { background: rgb(10 16 32 / 0.55); backdrop-filter: blur(2px); }
  [data-theme='dark'] .mss {
    --mss-bg: linear-gradient(150deg, #2a1d10 0%, #33220f 60%, #3d2810 100%);
    --mss-line: #6b4a22;
    --mss-text: #fbeedd;
    --mss-muted: #e5cfb3;
  }
  .mss[open] { animation: mss-in 0.35s cubic-bezier(0.2, 0.9, 0.3, 1.15) both; }
  @keyframes mss-in { from { opacity: 0; transform: translateY(16px) scale(0.97); } to { opacity: 1; transform: none; } }
  .mss-step[hidden] { display: none; }
  .mss-step { text-align: center; }

  .mss-x {
    position: absolute; top: 0.6rem; right: 0.6rem; width: 2rem; height: 2rem;
    display: grid; place-items: center; border: 0; border-radius: 999px; background: transparent;
    cursor: pointer; font-size: 1.4rem; line-height: 1; color: var(--mss-muted);
  }
  .mss-x:hover { background: rgb(160 90 20 / 0.12); color: var(--mss-text); }
  .mss-cup {
    width: 3.4rem; height: 3.4rem; margin: 0 auto 0.6rem; display: grid; place-items: center;
    border-radius: 50%; background: #ffdd00; font-size: 1.7rem; box-shadow: 0 6px 16px -4px rgb(180 120 0 / 0.5);
  }
  .mss-title { margin: 0; font-size: 1.25rem; font-weight: 800; line-height: 1.3; color: var(--mss-text); }
  .mss-course { color: #b0560a; }
  [data-theme='dark'] .mss-course { color: #ffc46b; }
  .mss-sub { margin: 0.45rem 0 0; font-size: 0.93rem; line-height: 1.5; color: var(--mss-muted); }

  .mss-actions { margin-top: 1.2rem; display: grid; gap: 0.6rem; }
  .mss-btn {
    display: flex; align-items: center; justify-content: center; gap: 0.5rem; width: 100%;
    min-height: 2.9rem; padding: 0.6rem 1rem; border: 0; border-radius: 0.9rem; cursor: pointer;
    font: inherit; font-size: 1rem; font-weight: 750; text-decoration: none !important;
    transition: transform 0.15s ease, filter 0.15s ease;
  }
  .mss-btn:hover { transform: translateY(-1px); filter: brightness(1.05); }
  .mss-coffee { background: #ffdd00; color: #1f1300 !important; box-shadow: 0 8px 18px -8px rgb(180 120 0 / 0.7); }
  .mss-share { background: #0a66c2; color: #fff !important; box-shadow: 0 8px 18px -8px rgb(10 102 194 / 0.7); }
  .mss-go { margin-top: 1.1rem; background: var(--accent, #0078d4); color: #fff !important; }
  .mss-later, .mss-back {
    width: 100%; margin-top: 0.2rem; padding: 0.6rem 0.75rem; border: 1px solid var(--mss-line);
    border-radius: 0.9rem; background: rgb(255 255 255 / 0.35); cursor: pointer;
    font: inherit; font-size: 0.92rem; font-weight: 650; color: var(--mss-muted);
  }
  .mss-later:hover, .mss-back:hover { background: rgb(255 255 255 / 0.6); }
  [data-theme='dark'] .mss-later, [data-theme='dark'] .mss-back { background: rgb(0 0 0 / 0.15); }
  .mss-back { margin-top: 0.9rem; }

  .mss-label { display: block; margin-top: 1rem; text-align: left; font-size: 0.8rem; font-weight: 700; color: var(--mss-muted); }
  .mss-msg {
    display: block; width: 100%; margin-top: 0.3rem; padding: 0.65rem 0.75rem; resize: vertical;
    border: 1px solid var(--mss-line); border-radius: 0.8rem; background: rgb(255 255 255 / 0.7);
    font: inherit; font-size: 0.88rem; line-height: 1.45; color: #2a1a0a;
  }
  [data-theme='dark'] .mss-msg { background: rgb(0 0 0 / 0.25); color: var(--mss-text); }
  .mss-share-grid { margin-top: 0.8rem; display: grid; grid-template-columns: 1fr 1fr; gap: 0.5rem; }
  .mss-chan {
    display: flex; align-items: center; justify-content: center; gap: 0.4rem; min-height: 2.6rem;
    padding: 0.5rem; border: 0; border-radius: 0.8rem; cursor: pointer; background: var(--c, #0a66c2); color: #fff;
    font: inherit; font-size: 0.9rem; font-weight: 700;
  }
  .mss-chan[hidden] { display: none; }
  .mss-chan:hover { filter: brightness(1.1); }
  .mss-native, [data-mss-chan="copy"] { grid-column: 1 / -1; }
  .mss-native { background: #0a66c2; }
  .mss-btn:focus-visible, .mss-later:focus-visible, .mss-back:focus-visible, .mss-chan:focus-visible, .mss-x:focus-visible, .mss-msg:focus-visible {
    outline: 3px solid var(--accent, #0078d4); outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    .mss[open] { animation: none; }
    .mss-btn { transition: none; }
    .mss-btn:hover { transform: none; }
  }
`;
