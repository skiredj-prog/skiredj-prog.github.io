#!/usr/bin/env python3
"""Tabulate the scoring kernel of TENIR-Gov 5.7.7 for the "Analyze a System" view.

The view never computes a verdict: it looks one up in this table. Every slider
position (0 to 1 by steps of 0.1 for P, V and K) is one real call to
``TenirKernel.adjudicate`` from the published wheel.

    pip download tenir-governance==5.7.7 --no-deps
    python3 build_kernel_grid.py --wheel tenir_governance-5.7.7-py3-none-any.whl graph/kernel_577.js
    python3 build_kernel_grid.py --wheel ... --check graph/kernel_577.js

With --check nothing is written: the exit code is 1 if the file differs from a fresh table.
"""
import argparse
import hashlib
import json
import re
import sys

VERSION = "5.7.7"
WHEEL_SHA256 = "a3695dacd8b87f49b2de2e0e9a03ce58f0937ae694d73ee95c115965871e25d8"
STEPS = 11
# Held constant: the values of the worked example in the 5.7.7 guide (docs/agentic-governance-guide.md, section 2).
FIXED = {
    "authority": 0.9,
    "context_fit": 0.9,
    "evidence_quality": 0.9,
    "irreversible_pathway_materiality": 0.0,
}
MODE = "ENFORCE"


def table():
    import tenir_kernel
    from tenir_kernel import KernelPolicy, TenirKernel

    if tenir_kernel.__version__ != VERSION:
        sys.exit(f"tenir_kernel {tenir_kernel.__version__} is installed, {VERSION} is required")
    policy = KernelPolicy()
    kernel = TenirKernel(policy)
    facets = {f.rationale: f.facet_id for f in policy.geometry.facets}
    patterns = [
        (rf"S=[\d.]+ is at or below hard-veto floor {re.escape(str(policy.hard_veto_below))}", "score-hard-veto"),
        (rf"S=[\d.]+ is below flag floor {re.escape(str(policy.flag_below))}", "score-flag"),
        (re.escape("Score and configured constraint geometry are within policy bounds."), "within-bounds"),
        *((re.escape(rationale), name) for rationale, name in facets.items()),
    ]
    outcomes, scores, codes = [], [], []
    for p in range(STEPS):
        for v in range(STEPS):
            for k in range(STEPS):
                point = {"pressure": p / 10, "velocity": v / 10, "capacity": k / 10}
                r = kernel.adjudicate(**point, coordinates={**point, **FIXED}, mode=MODE)
                s = r["s_score"]
                reasons, text = [], r["rationale"]
                for pattern, name in patterns:
                    text, found = re.subn(pattern, "", text)
                    if found:
                        reasons.append(name)
                if text.strip() or not reasons:
                    sys.exit(f"unrecognised rationale at {point}: {r['rationale']!r}")
                outcome = [r["decision"], r["execution_disposition"], reasons]
                if outcome not in outcomes:
                    outcomes.append(outcome)
                scores.append(s)
                codes.append(outcomes.index(outcome))
    return {
        "package": "tenir-governance",
        "version": VERSION,
        "tag": "v5.7.7",
        "commit": "a959dc3d8f9492107bf77dc9343cc2ea0626e198",
        "wheel_sha256": WHEEL_SHA256,
        "call": "tenir_kernel.TenirKernel().adjudicate",
        "mode": MODE,
        "policy_version": policy.version,
        "epsilon": policy.epsilon,
        "hard_veto_below": policy.hard_veto_below,
        "flag_below": policy.flag_below,
        "geometry": policy.geometry.version,
        "fixed": FIXED,
        "reasons": {
            "score-hard-veto": "S is at or below the hard-veto floor.",
            "score-flag": "S is below the flag floor.",
            "within-bounds": "Score and configured constraint geometry are within policy bounds.",
            **{name: sentence for sentence, name in facets.items()},
        },
        "steps": STEPS,
        "order": "index = (p * steps + v) * steps + k, each from 0 to 10, value = index / 10",
        "outcomes": outcomes,
        "codes": codes,
        "scores": scores,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--wheel", required=True, help="the published wheel; its hash is verified, then it is imported in place")
    parser.add_argument("--check", action="store_true")
    parser.add_argument("file")
    args = parser.parse_args()
    digest = hashlib.sha256(open(args.wheel, "rb").read()).hexdigest()
    if digest != WHEEL_SHA256:
        sys.exit(f"wheel hash {digest} is not the published {WHEEL_SHA256}")
    sys.path.insert(0, args.wheel)  # a pure-Python wheel can be imported in place: the verified file is the one that runs
    data = table()
    body = "window.TENIR_KERNEL_577=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    counts = {}
    for code in data["codes"]:
        counts[data["outcomes"][code][0]] = counts.get(data["outcomes"][code][0], 0) + 1
    if args.check:
        same = open(args.file, encoding="utf-8").read() == body
        print("identical" if same else "DIFFERENT", len(data["codes"]), "calls", counts)
        sys.exit(0 if same else 1)
    open(args.file, "w", encoding="utf-8").write(body)
    print(len(data["codes"]), "calls", counts, len(body), "bytes")


if __name__ == "__main__":
    main()
