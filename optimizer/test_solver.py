"""Smoke test for OR-Tools CP-SAT optimizer."""
from solver import _eval_metrics, optimize_schedule

SAMPLE_CONFIG = {
    "workStart": 360,
    "workEnd": 1080,
    "opStart": 390,
    "opEnd": 1050,
    "peakStart": 510,
    "peakEnd": 570,
    "minFloorCount": 2,
}
SAMPLE_SHIFTS = [
    {"type": "OPEN", "role": "ASM", "start": 360, "end": 870, "breakStart": 600, "ncBlocks": [{"label": "Opening", "start": 360, "end": 390}]},
    {"type": "OPEN", "role": "HL", "start": 360, "end": 870, "breakStart": 630, "ncBlocks": []},
    {"type": "CLOSE", "role": "SSV", "start": 540, "end": 1080, "breakStart": 750, "ncBlocks": []},
    {"type": "CLOSE", "role": "FT", "start": 540, "end": 1080, "breakStart": 780, "ncBlocks": []},
]

if __name__ == "__main__":
    m = _eval_metrics(SAMPLE_SHIFTS, SAMPLE_CONFIG, 30.0)
    assert m["peakViolations"] == 0
    try:
        import ortools  # noqa: F401
        res = optimize_schedule({"config": SAMPLE_CONFIG, "wfm": {"targetC": 28.0}, "shifts": SAMPLE_SHIFTS})
        assert res["ok"] and len(res["options"]) == 3
        print("PASS: OR-Tools CP-SAT solved 3 options:", [o["metrics"] for o in res["options"]])
    except ImportError:
        print("SKIP: ortools not installed in this VM; _eval_metrics check PASS:", m)
