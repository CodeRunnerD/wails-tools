# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers — software engineers, backend and frontend, who work daily with JSON payloads, text files, timestamps, CSV exports, and source code. They use this app alongside their main editor and terminal. Context: desktop, focused work, often dark environment.

Secondary audience: any technically-minded person who needs a fast, offline, no-signup alternative to browser-based tools.

## Product Purpose

A native desktop utility suite (built with Wails) that bundles the tools developers reach for every day into one fast, offline, no-tracking app. Each tool does one job well. The value is availability: no browser tab, no account, no paste-to-a-stranger-server.

Current tools: Text Diff, JSON Utils, Epoch Tools, Code Editor, CSV Viewer. More tools planned.

## Positioning

A growing open-source developer toolbox that runs entirely on the user's machine — private by construction, instant to open, always available. The meaningful difference: zero network dependency and zero data leaving the device, packaged as a proper desktop app rather than a browser bookmark.

## Operating Context

- Used during active development sessions alongside an IDE and terminal.
- Common workflows: comparing API responses, formatting and validating JSON, converting timestamps from logs, editing quick code snippets, exploring exported data files.
- Desktop-first: the app runs as a native macOS (and potentially Windows/Linux) binary via Wails (Go + WebView).
- Dark mode is the default; light mode is supported.

## Capabilities and Constraints

- Stack: Wails v2 (Go backend) + React + TypeScript + Vite + Tailwind CSS + shadcn/ui + Monaco Editor.
- The UI runs inside a WebView — native OS widgets are not used.
- Offline-only by design; no backend calls, no telemetry.
- App name is undecided; "Modern Tools" is a placeholder and must not be treated as final.
- Tool set is intentionally extensible; new tools will be added over time.

## Brand Commitments

None confirmed yet. No logo, no brand name, no visual identity established. The name "wails-tools" is the repo slug, not a product name.

## Evidence on Hand

- Source code at `~/wails-tools`
- Five fully functional tools in production
- No screenshots, no logo assets, no marketing copy

## Product Principles

1. **Private by construction** — data never leaves the device; no network required.
2. **One tool, one job** — each surface is focused; no feature bloat inside a tool.
3. **Always ready** — desktop-native speed; opens instantly without a browser or account.
4. **Grows with the user** — the toolset expands over time without breaking existing tools.
5. **Accessible defaults** — dark and light themes, keyboard-navigable, readable at typical developer viewport sizes.

## Accessibility & Inclusion

No specific requirements confirmed. Standard WCAG 2.1 AA as a baseline target.
