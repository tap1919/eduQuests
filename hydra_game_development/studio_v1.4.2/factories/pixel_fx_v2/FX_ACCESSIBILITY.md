# Effects accessibility

Version 1.4.2 | 2026-12-16 | Published on setup/initial-import (D18)

Avoid rapid flashes, excessive shake and full-screen overlays. Provide reduced-motion option and static/nonvisual feedback. Cap particle counts; use elapsed time and cleanup on scene exit; pool objects only if profiling justifies it. Validate repeated triggers, settings persistence and target-device frame budget. Never rely on effects alone to communicate mathematical feedback or essential state.

Reduced motion keeps the message (v1.4): show a still frame, short fade or static text in place of the moving effect; never switch feedback off entirely. Large flashes: three or fewer per second.
