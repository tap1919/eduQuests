# Engine Library

Version 1.4.3 | 2026-12-17 | Published on setup/initial-import (D19)

Lead 05/12. Specifications only. Build small modules through actual game needs; do not replace existing engine. Start with shared scroll, then asset loader, sprite animator, event bus, save manager, FX manager, mastery tracker and input manager; adjust for dependencies after source review. Version public interfaces; test independently, integrate narrowly, verify second game context before reusable status. Keep executable code outside this knowledge pack. Gate EN-01–10.

- **Core:** Scene Manager, Event Bus, Input Manager, Game Clock
- **Animation:** Sprite Animator, Animation States, Frame Events, Asset Loader
- **Combat:** Health System, Hit Detection, Combat Resolver, Enemy AI
- **World:** Camera, Tile Maps, Dialogue, Quest System
- **FX:** Particle Manager, Impact Effects, Audio Manager, Transitions
- **Learning:** Scroll Library, Question Engine, Feedback, Mastery Tracker
- **Progression:** XP System, Achievements, Inventory, Save Manager
- **Interface:** HUD, Menus, Touch Controls, Settings
