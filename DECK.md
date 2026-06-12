# Talos Hackathon Deck

Premium, sparse presentation deck for Talos — distributed robot training on the hardware you already have.

## Slide structure

| # | Slide | Headline |
|---|-------|----------|
| 1 | Title | Talos — Distributed robot training on the hardware you already have. |
| 2 | The problem | Robotics AI has a compute access problem. |
| 3 | The insight | Most labs already have compute. They just do not have a system. |
| 4 | What we built | A distributed training control plane for robotics experiments. |
| 5 | Why ClickHouse | ClickHouse is the event spine. |
| 6 | Why Hex | Hex is the command center. |
| 7 | Live demo | From scattered machines to coordinated training. |
| 8 | Impact | We are not replacing GPU clusters. We are making robotics experimentation possible without one. |

## Visual theme

- **Fonts:** Cormorant Garamond (titles), Inter (body), IBM Plex Mono (technical labels)
- **Palette:** Black/charcoal gradient backgrounds, warm white/ivory text, champagne gold accents
- **Style:** Premium, calm, research-grade — mission control meets scientific publication

## Run locally

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) and navigate with arrow keys. Press `S` for speaker notes.

## Speaker notes

Each slide includes `<aside class="notes">` with full narrative detail. Press `S` in the browser to open the speaker view.
