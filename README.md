# 달려라 안정원
장애물을 피해 달리는 모바일 러너 게임입니다. 순수 HTML/CSS/JavaScript(Canvas 2D)로 만들어졌고, PWA로 설치해서 사용할 수 있습니다.

## 실행 방법
로컬 웹 서버로 열어야 합니다 (서비스워커/manifest 때문에 `file://`로 직접 열면 일부 기능이 동작하지 않을 수 있습니다).

```bash
npx serve .
# 또는
python -m http.server 8000
```
브라우저에서 접속 후 모바일 화면 비율(세로)로 확인하세요.

## 조작법
- 화면 탭 / 클릭, 또는 `Space` / `↑` 키: 점프 (공중에서 한 번 더 눌러 2단 점프)

## 게임 규칙
- 생명 3개(하트)로 시작, 장애물에 부딪히면 1개 감소
- 장애물에 맞으면 1.5초간 무적
- 점수가 오를수록 이동 속도가 빨라짐
- 점수 300 이후부터 "연기" 장애물 추가 등장
- 라이프 아이템을 먹으면 생명 회복 (최대 3개)
- 생명이 0이 되면 게임 오버, 탭하면 재시작

## 파일 구조
```
index.html        게임 전체 (마크업/스타일/로직)
manifest.json     PWA 매니페스트
sw.js             서비스워커 (오프라인 캐싱)
assets/           이미지·효과음 리소스
test-sound.html   사운드 재생 테스트용
test-vibrate.html 진동 API 테스트용
```

## 기술 스택
- Vanilla JS, Canvas 2D API
- 커스텀 웹폰트: NeoDunggeunmo
- 모바일 대응: `visualViewport`, `env(safe-area-inset-*)`, PWA 아이콘/매니페스트
