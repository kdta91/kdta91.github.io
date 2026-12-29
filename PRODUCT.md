# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS on GitHub Pages (kdta91.github.io), no build step. Motion clips are pre-rendered video files (HyperFrames) committed to the repo.

## Purpose

Personal portfolio of Kristoff Ampong, a full-stack and mobile engineer (14 years in production). It exists to win freelance and contract work by proving he can design, build and ship a product end to end.

## Primary user

Prospective freelance or contract clients (founders, product leads, agencies) deciding whether to reach out. They skim on desktop or phone and want evidence of shipped work, range and seniority, fast.

## Evidence (confirmed)

- **Maiden** (https://maidenfpv.pages.dev): a browser FPV drone simulator and build academy, for beginners starting the hobby and for pilots who already fly. TypeScript, three.js (WebGL 2), Preact, Vite, Vitest, hosted on Cloudflare; built with Claude Opus 5.6 in Claude Code, and the site says so. Copy is checked against the app and its README: 369 parts from 49 brands, 3 to 12 inch, 28 academy steps, 4 kHz physics. The code repository is private: don't link it. Not affiliated with any parts brand.
- **Gallopwood** (App Store id6837073905, live since 2026-12-06, v1.2.0 since 2026-12-28): an offline 3D horse world for kids, iPhone and iPad, paid once, no in-app purchases. Godot 4, GDScript; meshes, world, sound and music generated in code. Copy is checked against the game's README and the live listing. Trailer: https://youtu.be/F-VeVj81CDw. Game page: https://kdta91.github.io/gallopwood-site/. On 2026-12-28 Gallopwood Lite, Android and macOS were not public: don't mention them until they are live. Avoid quoting the price.
- **Liftrix** (liftrix.app, App Store id6770000287, v1.8.0 released 2026-12-24): training app for functional fitness, fitness racing, powerlifting, weightlifting and bodybuilding. iOS and Apple Watch live, Android in closed testing, plus web and a multi-tenant gym portal. Expo/React Native, native Swift and Kotlin modules, Supabase, RevenueCat, Gemini, Next.js on Cloudflare Workers.
- **Linaw** (linaw.app): voice-first money log for iPhone. SwiftUI, SwiftData + CloudKit, App Intents, Vision, StoreKit 2 with server verification, Supabase, Gemini.
- **DropCove** (dropcoveapp.com, live since 2026-11-11, latest v1.2.2 released 2026-11-18; Pro on sale through Polar; Product Hunt launch 2026-12-01). 1.2 added a file shelf with AirDrop, now playing, battery levels and a meeting Join button: a native macOS menu bar app that acts on files dropped onto the notch (image, video and PDF actions) and on what you copy (a clipboard lens with ten detectors, plus history). Free download with a one-time Pro upgrade; offline Ed25519 license keys issued by a Cloudflare Worker from Polar webhooks. Swift 6, AppKit, SwiftUI, AVFoundation, PDFKit, Vision, an XPC media helper, SQLite, Sparkle, CryptoKit. macOS 26+, Apple silicon, signed and notarized, not on the Mac App Store. Copy on the site is checked against dropcoveapp.com and the PRD: every action on-device (video and OCR in the XPC helper, PDF in-app); no account or telemetry, the only network traffic is the update check; API keys masked, never saved, cleared from the clipboard after 60 s; the top action is pre-run for images and text only. The marketing site is Astro on Cloudflare. The site's clip is the hero loop recorded from the real app by `dropcove/scripts/record-hero.sh`. Avoid quoting the dated launch price.
- **tortui** (github.com/kdta91/tortui, public, MIT, latest release v1.1.0): a terminal UI for searching torrent indexers and downloading in one place. Go, Bubble Tea, Lip Gloss, anacrolix/torrent, bbolt. Single static binary for macOS, Linux and Windows; Torznab or YAML sources; ships with one lawful default source (the Internet Archive); no telemetry. The site's clip is the repo's own `tortui --demo` recording (synthetic data, no network), labelled as such.
- Prior work (anonymised only): real-time voice and applied AI, platforms and infrastructure, security and delivery, leading a team of five. Figures used on the site come from the owner's résumé (Kristoff-Ampong-Resume.pdf, 2026) and the earlier version of this site: 14 years in production; live voice translation in nine languages at about three seconds end to end; compute cut about 29% with scheduled operating hours; 58 penetration-test and audit findings remediated.

## Channels

- YouTube: @kristoffbuilds (https://www.youtube.com/@kristoffbuilds); latest demo https://youtu.be/LQPvZWMQlDQ.
- Link-in-bio page for social profiles: kdta91.github.io/links/ (links/index.html). DropCove links there carry `?ref=kristoffbuilds`.

## Interactive demos (on the site)

Each band has a playground that runs in the browser: no uploads by the site, no trackers, no third-party scripts. The one exception is Linaw's optional mic, which uses the browser's own speech recognition (Chrome sends that audio to its maker); the page says so beside it, and typing never leaves the page. They are demos of a flow, not the product: DropCove's notch converts images with canvas; Linaw's logging flow uses a small client-side phrase parser (browser speech recognition where available, typing everywhere); Gallopwood's sky rings are a small canvas flight; tortui's terminal replays `tortui --demo` with the repo's synthetic fixtures; Liftrix's timer is a working AMRAP / EMOM / For time clock. The "Now" strip is the `NOW` array at the top of script.js.

## Constraints

- No personal contact details (no phone, personal email, home location). Contact is GitHub only: github.com/kdta91.
- No employer, client or education names.
- Liftrix copy stays multi-discipline, never CrossFit-exclusive; no HYROX branding.
- Linaw marketing avoids "AI-powered", "smart" and "intelligent".
- Screenshots and icons are real captures from the apps; never generated.
- Experience and skills are condensed (index list + stack strip), never résumé bullets.
