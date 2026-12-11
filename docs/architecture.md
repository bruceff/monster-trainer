# Architecture - Monster Trainers

## Goals

- **Mobile-first** experience (primary target: smartphones)
- Solid single-player foundation
- Architecture ready for multiplayer later
- Visual fidelity to Albion Online isometric style
- Open-source friendly (MIT)

## Client (apps/web)

- **Engine**: Phaser 3
- **Language**: TypeScript
- **Bundler**: Vite
- **Input**:
  - Primary: Virtual Joystick (touch)
  - Secondary: Keyboard (WASD / Arrows) for development
- **Scale mode**: `Phaser.Scale.RESIZE` (adapts to screen + orientation)
- **Key systems**:
  - `IsoWorld`: tile ↔ world conversion + ground
  - `VirtualJoystick`: mobile movement control
  - `Player`: controllable character

### Isometric Conventions

- Tile ratio: 2:1 (64×32 base)
- Depth sorting by screen Y
- Movement converted from screen direction to isometric velocity

## Mobile Rules

- All new UI must be touch-friendly (min ~44px targets)
- Avoid hover-only interactions
- Prefer bottom / side fixed controls
- Test on real devices or Chrome device mode regularly

## Future Server

- Fastify + TypeScript
- PostgreSQL + Prisma
- WebSocket ready structure
- Shared types in `packages/shared`

## Roadmap (high level)

0. Foundation + Mobile controls (current)
1. Core data models (Player, Monster)
2. Capture + Inventory
3. Simple turn-based battle
4. First region + gym
5. Breeding / Feeding
6. Player-created gyms
7. Multiplayer preparation
