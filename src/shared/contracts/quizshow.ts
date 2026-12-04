/**
 * Frontend entry to the Pulse Live (`quizshow`) wire contract. Every name here
 * comes from files the backend generates with `pnpm run contracts:emit` into
 * `./generated/quizshow/`; edit the backend sources and rerun the emit.
 * Source of truth: QUEERPULSE-QUIZ-NIGHTS-CONTRACT-2026-10-19.md, with the
 * wheel additions of QUEERPULSE-PULSE-LIVE-WHEEL-CONTRACT-2026-11-09.md
 * (section 15 overrides earlier sections).
 */

export * from "./generated/quizshow/quizshow.contract";
export * from "./generated/quizshow/quizshow-frame-map.contract";
