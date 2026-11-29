# 공통 규칙
- ARCHITECTURE.md 계약을 지켜라. 네 담당 파일만 수정. CSV 열 이름·의미 변경 금지(필요하면 팀장에게 제안).
- 외부 CDN·폰트 금지(viewer 는 file:// 로 열려야 함). 파이썬 의존성은 playwright 하나만.
- 네이버 과다 요청 금지: 지점 간 3~6초 대기 유지, 하루 측정은 최대 4회.
- 작업 끝나면 `python tests/test_rank.py` 통과 확인 후 커밋.
