"""Google OR-Tools CP-SAT Daily Shift Optimizer for Store Labor Scheduling Tool."""
from __future__ import annotations
from typing import Any, Dict, List, Optional

SLOT_MIN = 30


def _round_half(val: float) -> float:
    return round(val * 2) / 2


def _eval_metrics(shifts: List[Dict[str, Any]], config: Dict[str, Any], target_c: float) -> Dict[str, Any]:
    work_start = int(config["workStart"])
    work_end = int(config["workEnd"])
    op_start = int(config["opStart"])
    op_end = int(config["opEnd"])
    peak_start = int(config["peakStart"])
    peak_end = int(config["peakEnd"])
    min_floor = int(config.get("minFloorCount", 2))

    floor_slots = 0
    nc_slots = 0
    floor_violations = 0
    peak_violations = 0

    for t in range(work_start, work_end, SLOT_MIN):
        f_cnt = 0
        is_op = op_start <= t < op_end
        is_peak = peak_start <= t < peak_end
        for s in shifts:
            if not (s["start"] <= t < s["end"]):
                continue
            b_start = s.get("breakStart")
            in_brk = b_start is not None and b_start <= t < b_start + 60
            in_nc = any(b["start"] <= t < b["end"] for b in (s.get("ncBlocks") or []))
            if in_brk:
                if is_peak:
                    peak_violations += 1
            elif in_nc:
                nc_slots += 1
                if is_peak:
                    peak_violations += 1
            else:
                f_cnt += 1
                floor_slots += 1
        if is_op and f_cnt < min_floor:
            floor_violations += 1

    floor_hrs = floor_slots * 0.5
    nc_hrs = nc_slots * 0.5
    vti_pct = ((floor_hrs - target_c) / target_c * 100.0) if target_c > 0 else 0.0
    return {
        "floorHrs": _round_half(floor_hrs),
        "ncHrs": _round_half(nc_hrs),
        "vtiPct": round(vti_pct, 1),
        "floorViolations": floor_violations,
        "peakViolations": peak_violations,
    }


def solve_daily_mode(
    shifts: List[Dict[str, Any]],
    config: Dict[str, Any],
    target_c: float,
    mode: str = "balanced",
) -> Optional[Dict[str, Any]]:
    """Solve one optimization mode using Google OR-Tools CP-SAT."""
    from ortools.sat.python import cp_model

    model = cp_model.CpModel()
    work_start = int(config["workStart"])
    work_end = int(config["workEnd"])
    op_start = int(config["opStart"])
    op_end = int(config["opEnd"])
    peak_start = int(config["peakStart"])
    peak_end = int(config["peakEnd"])
    min_floor = int(config.get("minFloorCount", 2))

    times = list(range(work_start, work_end, SLOT_MIN))
    num_t = len(times)
    num_s = len(shifts)
    if num_s == 0 or num_t == 0:
        return None

    # Fixed NC masks per employee (moved out of Peak when optimizing)
    on_shift = {}
    on_break = {}
    on_floor = {}
    start_idx = {}
    end_idx = {}
    brk_idx = {}
    nc_by_shift: List[List[Dict[str, Any]]] = []

    for i, s in enumerate(shifts):
        is_locked = bool(s.get("locked", False))
        # Preserve NC durations verbatim when locked; otherwise shift out of Peak if needed
        cleaned_nc = []
        for b in (s.get("ncBlocks") or []):
            dur = max(SLOT_MIN, int(b["end"]) - int(b["start"]))
            ns, ne = int(b["start"]), int(b["end"])
            if (not is_locked) and ns < peak_end and ne > peak_start:
                if peak_end + dur <= work_end:
                    ns, ne = peak_end, peak_end + dur
                else:
                    ne, ns = peak_start, max(work_start, peak_start - dur)
            cleaned_nc.append({**b, "start": ns, "end": ne})
        nc_by_shift.append(cleaned_nc)

        orig_st = max(0, min(num_t - 1, (int(s["start"]) - work_start) // SLOT_MIN))
        orig_en = max(orig_st + 8, min(num_t, (int(s["end"]) - work_start) // SLOT_MIN))

        if is_locked:
            st_var = model.NewConstant(orig_st)
            en_var = model.NewConstant(orig_en)
            orig_brk = s.get("breakStart")
            if orig_brk is not None:
                b_slot = max(0, min(num_t - 2, (int(orig_brk) - work_start) // SLOT_MIN))
                b_var = model.NewConstant(b_slot)
            else:
                b_var = model.NewConstant(max(0, min(num_t - 2, orig_st + 2)))
        else:
            st_var = model.NewIntVar(0, max(0, num_t - 8), f"start_{i}")
            en_var = model.NewIntVar(8, num_t, f"end_{i}")
            model.Add(en_var - st_var >= 8)    # >= 4 hrs
            model.Add(en_var - st_var <= 20)   # <= 10 hrs
            b_var = model.NewIntVar(0, max(0, num_t - 2), f"brk_{i}")
            model.Add(b_var >= st_var + 2)
            model.Add(b_var + 2 <= en_var - 2)
        start_idx[i] = st_var
        end_idx[i] = en_var
        brk_idx[i] = b_var

        for ti, t in enumerate(times):
            after_st = model.NewBoolVar(f"as_{i}_{ti}")
            before_en = model.NewBoolVar(f"be_{i}_{ti}")
            model.Add(ti >= st_var).OnlyEnforceIf(after_st)
            model.Add(ti < st_var).OnlyEnforceIf(after_st.Not())
            model.Add(ti < en_var).OnlyEnforceIf(before_en)
            model.Add(ti >= en_var).OnlyEnforceIf(before_en.Not())

            act = model.NewBoolVar(f"act_{i}_{ti}")
            model.AddBoolAnd([after_st, before_en]).OnlyEnforceIf(act)
            model.AddBoolOr([after_st.Not(), before_en.Not()]).OnlyEnforceIf(act.Not())
            on_shift[(i, ti)] = act

            b1 = model.NewBoolVar(f"b1_{i}_{ti}")
            b2 = model.NewBoolVar(f"b2_{i}_{ti}")
            model.Add(ti >= b_var).OnlyEnforceIf(b1)
            model.Add(ti < b_var).OnlyEnforceIf(b1.Not())
            model.Add(ti < b_var + 2).OnlyEnforceIf(b2)
            model.Add(ti >= b_var + 2).OnlyEnforceIf(b2.Not())
            brk = model.NewBoolVar(f"brk_{i}_{ti}")
            model.AddBoolAnd([b1, b2]).OnlyEnforceIf(brk)
            model.AddBoolOr([b1.Not(), b2.Not()]).OnlyEnforceIf(brk.Not())
            on_break[(i, ti)] = brk

            if (not is_locked) and peak_start <= t < peak_end:
                model.Add(brk == 0)

            in_nc_fixed = any(b["start"] <= t < b["end"] for b in cleaned_nc)
            fl = model.NewBoolVar(f"fl_{i}_{ti}")
            if in_nc_fixed:
                model.Add(fl == 0)
            else:
                model.AddBoolAnd([act, brk.Not()]).OnlyEnforceIf(fl)
                model.AddBoolOr([act.Not(), brk]).OnlyEnforceIf(fl.Not())
            on_floor[(i, ti)] = fl

    # Soft floor coverage penalties (keeps solver feasible even with tight staff)
    floor_short_penalties = []
    for ti, t in enumerate(times):
        if op_start <= t < op_end:
            f_sum = sum(on_floor[(i, ti)] for i in range(num_s))
            short = model.NewIntVar(0, min_floor, f"short_{ti}")
            model.Add(f_sum + short >= min_floor)
            floor_short_penalties.append(short)

    target_slots = int(round(target_c * 2))
    total_floor_slots = sum(on_floor[(i, ti)] for i in range(num_s) for ti in range(num_t))
    diff = model.NewIntVar(-num_s * num_t, num_s * num_t, "vti_diff")
    model.Add(diff == total_floor_slots - target_slots)
    abs_diff = model.NewIntVar(0, num_s * num_t, "abs_vti_diff")
    model.AddAbsEquality(abs_diff, diff)

    over_slots = model.NewIntVar(0, num_s * num_t, "over_slots")
    model.Add(over_slots >= diff)

    # Minimal disruption from current shifts
    move_penalties = []
    for i, s in enumerate(shifts):
        orig_st = max(0, min(num_t - 8, (int(s["start"]) - work_start) // SLOT_MIN))
        orig_en = max(8, min(num_t, (int(s["end"]) - work_start) // SLOT_MIN))
        ds = model.NewIntVar(0, num_t, f"ds_{i}")
        de = model.NewIntVar(0, num_t, f"de_{i}")
        model.AddAbsEquality(ds, start_idx[i] - orig_st)
        model.AddAbsEquality(de, end_idx[i] - orig_en)
        move_penalties.extend([ds, de])

    if mode == "cost_save":
        model.Minimize(
            500 * sum(floor_short_penalties)
            + 120 * over_slots
            + 60 * abs_diff
            + 5 * sum(move_penalties)
        )
    elif mode == "floor_first":
        model.Minimize(
            1000 * sum(floor_short_penalties)
            + 40 * abs_diff
            + 3 * sum(move_penalties)
        )
    else:  # balanced
        model.Minimize(
            600 * sum(floor_short_penalties)
            + 100 * abs_diff
            + 6 * sum(move_penalties)
        )

    solver = cp_model.CpSolver()
    solver.parameters.max_time_in_seconds = 2.0
    solver.parameters.num_search_workers = 4
    status = solver.Solve(model)
    if status not in (cp_model.OPTIMAL, cp_model.FEASIBLE):
        return None

    new_shifts = []
    for i, s in enumerate(shifts):
        ns = work_start + solver.Value(start_idx[i]) * SLOT_MIN
        ne = work_start + solver.Value(end_idx[i]) * SLOT_MIN
        nb = work_start + solver.Value(brk_idx[i]) * SLOT_MIN
        new_shifts.append({
            **s,
            "start": ns,
            "end": ne,
            "breakStart": nb,
            "ncBlocks": [b for b in nc_by_shift[i] if b["start"] >= ns and b["end"] <= ne],
        })

    metrics = _eval_metrics(new_shifts, config, target_c)
    label_map = {
        "balanced": ("สมดุลตามเป้า (แนะนำ)", "ปรับเวลาเข้า-ออกและพักให้ใกล้ Target C. ที่สุด โดยไม่ชน Peak"),
        "cost_save": ("ประหยัดชั่วโมง", "ลดชั่วโมงส่วนเกินให้ VTI% ต่ำที่สุดเท่าที่ยังดูแลหน้าร้านครบ"),
        "floor_first": ("เน้นหน้าร้านแน่น", "ให้ความสำคัญกับการมีคนอยู่หน้าร้านครบตลอดช่วงเปิดร้าน"),
    }
    label, summary = label_map[mode]
    return {
        "id": mode,
        "label": label,
        "mode": mode,
        "summary": summary,
        "metrics": metrics,
        "shifts": new_shifts,
    }


def optimize_schedule(payload: Dict[str, Any]) -> Dict[str, Any]:
    config = payload["config"]
    wfm = payload["wfm"]
    shifts = payload["shifts"]
    target_c = float(wfm.get("targetC") or 0.0)
    modes = payload.get("modes") or ["balanced", "cost_save", "floor_first"]

    options = []
    for m in modes:
        res = solve_daily_mode(shifts, config, target_c, m)
        if res:
            options.append(res)

    return {
        "ok": True,
        "engine": "ortools-cp-sat",
        "options": options,
    }
