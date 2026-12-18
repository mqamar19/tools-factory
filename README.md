# tools-factory (Ocean of Tools)

[![Open in Bolt](https://bolt.new/static/open-in-bolt.svg)](https://bolt.new/~/sb1-bjjurgtq)

A fast, client-friendly collection of free online utilities built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Radix UI**. No sign-ups or downloads required.

## Features

- **11 Tool Categories** organized under `tools/` and registered in `lib/tools.ts`:
  - **Text & Data** (`text-data`): Word Counter, Lorem Ipsum Generator, Case Converter, JSON Formatter, String Generator, JSON to CSV Converter, YAML to JSON, Remove Duplicate Lines, Sort Text Lines, Markdown Editor, Morse Code Converter, Hashtag Generator, Random Name Generator, Emoji Remover, Fake Data Generator
  - **Security & Privacy** (`security`): Password Generator, Hash Generator (MD5, SHA-1, SHA-256), Base64 Encoder/Decoder, URL Encoder/Decoder, IP Address Lookup, JWT Decoder, and more
  - **File & Media** (`file-media`)
  - **Finance** (`finance`)
  - **Math & Science** (`math-science`)
  - **Web Development** (`web-dev`)
  - **Computer Science** (`computer-science`)
  - **Health & Fitness** (`health`)
  - **Business** (`business`)
  - **Education** (`education`)
  - **Audio & Video** (`audio-video`)
- **Dynamic Routing**: Category pages (`app/category/[id]`) and individual tool pages (`app/tools/[category]/[tool]`) wrapped in a shared `ToolWrapper` component.
- **Modern UI**: Accessible Radix UI primitives (`components/ui/`) styled with Tailwind CSS and Lucide icons.
- **Deployment Ready**: Includes `netlify.toml` and `@netlify/plugin-nextjs` configuration.

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Primitives**: Radix UI & shadcn/ui (`components.json`)
- **Forms & Validation**: `@hookform/resolvers`

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
git clone https://github.com/mqamar19/tools-factory.git
cd tools-factory
npm install
```

### Development

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

- `npm run dev` — Start the Next.js development server (`next dev`)
- `npm run build` — Create a production build (`next build`)
- `npm run start` — Start the production server (`next start`)
- `npm run lint` — Run ESLint (`next lint`)
- `npm run typecheck` — Run TypeScript type checking (`tsc --noEmit`)

## Project Structure

```text
.
├── app/            # Next.js App Router pages and layouts
├── components/     # Reusable UI primitives and tool-wrapper.tsx
├── hooks/          # Custom React hooks
├── lib/            # Tool registry (tools.ts) and utilities (utils.ts)
├── tools/          # Tool implementations grouped by category
└── netlify.toml    # Netlify deployment configuration
```

## License

This project is licensed under the [MIT License](LICENSE).
## Testing

This project is tested with BrowserStack
