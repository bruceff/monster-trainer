# Monster Trainers

**Open-source isometric monster collecting game — Mobile First**  
Inspired by Pokémon (collection, capture, gyms, breeding) + Albion Online (isometric freedom & visual style).

> You are a monster trainer. Collect as many as you want, conquer regional gyms, create your own, feed and breed your monsters.

## Current Status (Phase 0 - Foundation)

- [x] Mobile-first architecture
- [x] Virtual joystick (touch)
- [x] Keyboard support (desktop testing)
- [x] Isometric world + depth sorting
- [x] Player movement
- [ ] Real Albion-style assets
- [ ] Monster data model
- [ ] Capture system
- [ ] Battle system
- [ ] Gyms

## Tech Stack

| Layer     | Tech                          |
|-----------|-------------------------------|
| Client    | Phaser 3 + TypeScript + Vite  |
| Target    | **Mobile browsers (primary)** |
| Server    | Node.js + Fastify (planned)   |
| Database  | PostgreSQL + Prisma (planned) |
| Style     | Isometric (Albion-inspired)   |

## Getting Started

```bash
cd apps/web
npm install
npm run dev
```

Open on your phone (same network) or use Chrome DevTools device mode.

**Controls**
- **Mobile**: Virtual joystick on the left side of the screen
- **Desktop**: WASD or Arrow keys

## Project Structure

```
monster-trainers/
├── apps/
│   └── web/                 # Phaser client (mobile-first)
├── packages/
│   └── shared/              # Shared types
├── assets/                  # Sprites, tilesets, UI, audio
└── docs/
```

## Mobile Considerations

- Designed primarily for touch
- Virtual joystick for movement
- RESIZE scale mode (handles orientation changes)
- Prevents browser zoom / scroll
- Ready for PWA improvements later

## License

MIT
