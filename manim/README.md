# HYDRA Manim rendering pilot
**Status:** isolated engineering pilot; no game integration or release. Manim 0.22.1; Python 3.12; no student data, game assets, narration, public deployment or automatic commits of binaries. This repository is public; do not put private material here. The pilot branch is hydra/manim-render-pilot, based on setup/initial-import at 7b8772dc38194de70dfa6118e812f45a1fcb14bb. Local render reported working by Creative Director; CI verification is separate.

## Run
A push affecting manim/ or the workflow on the pilot branch triggers a bounded build. Manual workflow dispatch becomes available once workflow is on default branch (merge only after approval). The job installs official dependencies on a GitHub-hosted Ubuntu runner, renders a fixed scene, validates metadata and uploads the MP4, metadata and checksum as a seven-day artifact. No write permission to the repository. A failed attempt does not alter any game. Actions usage is subject to repository settings and quotas.

Open Actions > HYDRA Manim render pilot > run > Artifacts > hidden-values-preview. Download the ZIP and inspect playback, exact place labels, reading pace and mobile/classroom visibility. The rendered/ folder is for local review outputs and ignores generated files intentionally. After director approval, a separate integration can commit the approved small MP4 to the relevant game's assets/videos/ and reference it locally (not a GitHub URL), preserving offline playback. Do not commit intermediate renders.

## Local fallback
Install the official Manim 0.22.1 release in a virtual environment per https://docs.manim.community/en/stable/installation.html, then from repo root:
```
python -m pip install -r manim/requirements.txt
python manim/verify_math.py
python -m manim -qm manim/scenes/hidden_values.py HiddenValues
```

## CODE HANDOFF
Engineering Mode, Standard. Lead HEAD 12 Architecture & Deployment; support 04 animation, 09 education, 11 QA. Director approved rendering automation pilot; approved paths limited to manim/ and .github/workflows/manim-render.yml on isolated branch. No changes to game source, main branch, HYDRA knowledge versions or releases. No automatic publication. Baseline: previous managed-workspace installation blocked by missing native headers; user confirmed local installation. Reproducible acceptance: independent math check; render success; 720p H.264/yuv420p MP4 10–40s under 5 MiB; artifact retrieval; human review before approval. The pilot is explanatory only, not a game feature: hint/retry and gameplay inputs are outside scope; separate device/browser QA upon integration. No sprite assets or gameplay FX. No Claude-only edu-game-polish skill available here; education and accessibility standards guide the scene (legible, calm motion and text-only meaning). Studio v1.4.2 read at source ref: start, setup, instructions, controller, resource registry, commands, production pipeline, decisions, HEAD 04/09/11/12, EDUCATION, ACCESSIBILITY, DEVICE_TEST_MATRIX, RELEASE_GATE, sprite/FX factory and engine documents, adoption protocol and handoff. Rollback: abandon the pilot branch; default remains unchanged. Version pin is direct dependency, not a complete transitive lock. Third-party actions pinned to major release tags for pilot; verify exact immutable SHAs and dependency lock before production.
