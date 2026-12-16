# Animation standards

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Plan idle, move, attack, hit, block, defeat and victory as appropriate. Frames zero-based row-major; FPS positive; duration frame count/FPS for uniform timing. Explicit loop flag, pivot and optional event frames. Use hitFrame as absolute sheet index and require it to be present in the animation. Gameplay collision is independent of image bounds. Check loop seams, feet sliding, facing, anchor stability, clipping, timing and contact. Support per-frame duration only through a documented runtime adapter.
