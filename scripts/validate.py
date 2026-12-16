"""Validate a test-case CSV (and its links to the test plan).

Usage: python3 -I scripts/validate.py <2-test-cases.csv> [1-test-plan.md]
Exit code 0 = OK, 1 = errors found.
"""
import csv
import re
import sys

HEADER = ["TC ID", "Title", "Module", "Preconditions", "Test Steps", "Test Data",
          "Expected Result", "Priority", "Type", "Technique", "Linked Requirement", "Status"]
REQUIRED = ["TC ID", "Title", "Test Steps", "Expected Result", "Priority", "Type",
            "Linked Requirement", "Status"]
PRIORITIES = {"High", "Medium", "Low"}
TYPES = {"Positive", "Negative", "Boundary", "UI", "Security", "Accessibility"}
STATUSES = {"Not Run", "Pass", "Fail", "Blocked", "Skipped"}
ID_RE = re.compile(r"^TC-[A-Z0-9]+(-[A-Z0-9]+)*-\d{3}$")
REQ_RE = re.compile(r"REQ-\d{3}")


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    csv_path = sys.argv[1]
    plan_reqs = set()
    if len(sys.argv) > 2:
        with open(sys.argv[2], encoding="utf-8") as f:
            plan_reqs = set(REQ_RE.findall(f.read()))

    errors = []
    with open(csv_path, encoding="utf-8-sig", newline="") as f:
        rows = list(csv.reader(f))
    if not rows:
        print("ERROR: file is empty")
        return 1
    if rows[0] != HEADER:
        errors.append(f"header differs from expected: {rows[0]}")

    seen, linked = set(), set()
    prio_count, type_count = {}, {}
    for n, row in enumerate(rows[1:], start=2):
        if len(row) != len(HEADER):
            errors.append(f"line {n}: {len(row)} columns, expected {len(HEADER)}")
            continue
        r = dict(zip(HEADER, (c.strip() for c in row)))
        tid = r["TC ID"] or f"line {n}"
        for col in REQUIRED:
            if not r[col]:
                errors.append(f"{tid}: '{col}' is empty")
        if r["TC ID"]:
            if not ID_RE.match(r["TC ID"]):
                errors.append(f"{tid}: ID format should be TC-<MODULE>-001")
            if r["TC ID"] in seen:
                errors.append(f"{tid}: duplicate ID")
            seen.add(r["TC ID"])
        if r["Priority"] and r["Priority"] not in PRIORITIES:
            errors.append(f"{tid}: Priority '{r['Priority']}' not in {sorted(PRIORITIES)}")
        if r["Type"] and r["Type"] not in TYPES:
            errors.append(f"{tid}: Type '{r['Type']}' not in {sorted(TYPES)}")
        if r["Status"] and r["Status"] not in STATUSES:
            errors.append(f"{tid}: Status '{r['Status']}' not in {sorted(STATUSES)}")
        reqs = set(REQ_RE.findall(r["Linked Requirement"]))
        if r["Linked Requirement"] and not reqs:
            errors.append(f"{tid}: Linked Requirement has no REQ-### ID")
        if plan_reqs:
            for unknown in sorted(reqs - plan_reqs):
                errors.append(f"{tid}: {unknown} is not in the test plan")
        linked |= reqs
        prio_count[r["Priority"]] = prio_count.get(r["Priority"], 0) + 1
        type_count[r["Type"]] = type_count.get(r["Type"], 0) + 1

    print(f"Cases: {len(rows) - 1} | Priority: {prio_count} | Type: {type_count}")
    if plan_reqs:
        uncovered = sorted(plan_reqs - linked)
        print(f"Plan REQs: {len(plan_reqs)} | Uncovered: {', '.join(uncovered) or 'none'}")
        if uncovered:
            errors.append(f"requirements without any test case: {', '.join(uncovered)}")
    for e in errors:
        print("ERROR:", e)
    print("RESULT: FAIL" if errors else "RESULT: PASS", f"({len(errors)} errors)")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
