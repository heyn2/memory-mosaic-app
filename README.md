# Memory Mosaic App Design

친구들의 시선으로 하루를 기록하고 모자이크로 공개하는 앱 프로토타입입니다.

원본 Figma 디자인: https://www.figma.com/design/Bp1kd4rxDeBfMlYEtzdTXl/Memory-Mosaic-App-Design

## 프로젝트 구조

```
src/
├── app/              # 앱 셸, 레이아웃
├── components/       # 공유 UI 컴포넌트
├── data/             # 목 데이터
├── features/         # 화면별 기능 모듈
├── styles/           # 글로벌 스타일
└── types/            # TypeScript 타입
```

## 실행 방법

```bash
npm install
npm run dev
```

## 스크립트

| 명령어 | 설명 |
|--------|------|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 체크 + 프로덕션 빌드 |
| `npm run typecheck` | TypeScript 타입 검사 |
| `npm run preview` | 빌드 결과 미리보기 |
