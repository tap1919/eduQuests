# HYDRA Playtest Lab — Falling Seals pilot

Run from repository root in a clean workspace with Python 3.12.

    python -m pip install playwright==1.55.0
    python -m playwright install --with-deps chromium
    python hydra_game_development/playtest_lab/check.py

The workflow targets power-of-ten/falling-seals.html. To test a separately supplied standalone Chapter Two v1.3 file, append --preview /path/to/Power_of_Ten_Chapter_Two_Redesign.html. Use --static for place-value checks only. Run each build in a clean directory to avoid mixing evidence.

Head 11 should review reports/summary.md, failure logs, WebM recordings and screenshots. The first viewport runs the core path. Five other sizes check the opening layout. The standalone path checks the seal background, motion, first impact, health and retry. Compare the images visually before approval. A green job alone does not verify animation quality, devices, the whole curriculum or human play.

The workflow uses read-only repository access and retains reports for seven days. No deployment. Revert the QA changes to remove this pilot. Existing games and studio packs stay unchanged.
