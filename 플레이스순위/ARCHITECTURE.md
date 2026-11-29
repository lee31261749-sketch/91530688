# 플레이스순위 — 계약서

네이버 플레이스(모바일) 검색 결과가 **GPS 위치마다 다르게** 나오는 것을, 지점별로 브라우저 GPS를 바꿔가며 측정한다.
실행은 **왕세모님 PC(Windows)** 에서만 한다. 네이버는 해외·데이터센터 IP를 막거나 다른 결과를 주므로 클라우드/GitHub Actions 실행 금지.

## 파일·담당
| 파일 | 담당 | 내용 |
|---|---|---|
| rank.py, tests/ | Claude(팀장) | 측정 엔진·CLI·오프라인 테스트 (완료) |
| config.json, setup.bat, run.bat | Claude | 설정·설치·실행 |
| tasks/agy-live.md 수행 결과 | Antigravity (PC 로컬) | 실제 네이버로 검증·선택자 보정·좌표 확정·자동 실행 등록 |
| viewer/ (index.html, viewer.js, viewer.css) | Copilot (GitHub) | 순위 기록 대시보드 |

## 결과 계약 — `history/ranks.csv` (UTF-8 BOM, 엑셀에서 바로 열림)
| 열 | 뜻 |
|---|---|
| checked_at | 측정 시각 `YYYY-MM-DD HH:MM` (한 번 실행 = 같은 값) |
| keyword / point / lat / lng | 키워드, 지점 이름, 좌표 |
| status | `found` 찾음 · `not_found` 목록엔 결과 있으나 내 가게 없음 · `empty` 목록 0건 · `error` 실패 |
| exposed_rank | 광고 칸 포함, 화면 위에서부터 내 가게가 처음 보이는 위치 (**1 = 맨 위**) |
| organic_rank | 광고 제외 자연 순위 |
| ad_rank | 광고 칸으로 노출된 위치(없으면 빈칸) |
| total_seen / ad_slots | 수집한 칸 수 / 그중 광고 칸 수 |
| place_id / name | 찾은 내 가게 ID·상호 |
| top1~3 | 자연 1~3위 상호(경쟁 파악) |
| source / error | `dom`(화면) 또는 `api`(대체 경로) / 오류 메시지 |

`history/latest.json` = 마지막 실행의 행 + 지점별 목록(`list: [{id,name,is_ad}]`, 최대 60칸).

## 측정 지점
`anchor` 기준 `ring_km` 링(0km + 동서남북 1·2·3km = 13곳) + `named_points`.
첫 지점에서 내 가게 실제 좌표를 API 응답으로 알게 되면, 나머지는 **가게 기준 링**으로 자동 재설정한다.
