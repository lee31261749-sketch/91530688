"""history/ranks.csv(이번 실행분) → 측정기록/누적.csv 에 추가, 요약 마크다운 출력."""
import csv
from pathlib import Path

B = Path(__file__).resolve().parent
src, dst = B / "history" / "ranks.csv", B / "측정기록" / "누적.csv"
rows = list(csv.DictReader(src.open(encoding="utf-8-sig")))
last = rows[-1]["checked_at"] if rows else ""
now = [r for r in rows if r["checked_at"] == last]
new = not dst.exists()
with dst.open("a", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=list(rows[0].keys()))
    if new:
        w.writeheader()
    w.writerows(now)
print(f"### {last} 순위 (춘천명품닭갈비, 첫 화면 10위 기준)\n")
kws = list(dict.fromkeys(r["keyword"] for r in now))
pts = list(dict.fromkeys(r["point"] for r in now))
cell = lambda r: (r["exposed_rank"] or (">" + (r["total_seen"] or "?") if r["status"] == "not_found" else r["status"])) + (f" (광고 {r['ad_rank']})" if r.get("ad_rank") else "")
print("| 지점 | " + " | ".join(kws) + " |\n|---|" + "---|" * len(kws))
for p in pts:
    print(f"| {p} | " + " | ".join(cell(next(r for r in now if r["point"] == p and r["keyword"] == k)) for k in kws) + " |")
