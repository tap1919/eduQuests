# Asset validation

Version 1.4.1 | 2026-12-15 | Published on setup/initial-import (D13)

Automated: open image, verify dimensions/grid/alpha, inspect frame bounds, detect empty or clipped cells, verify frame indices and asset paths, compare expected counts and hash exports. Visual: identity, silhouette, proportions, baseline, motion continuity, loop seams and readability at target size. Runtime: load and play each action in intended environment, verify event timing. Report actual checks with evidence; no blanket pass from dimensions alone. Transparent pixels can be intentional; human review handles exceptions.
