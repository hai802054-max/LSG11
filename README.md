# 아침 꿈 회고 MVP

꿈 해몽이 아니라 수면, 꿈, 감정, 현실 고민을 연결해 아침마다 자신의 상태를 회고하는 AI 기반 웹앱 MVP입니다. 현재 버전은 로그인 없이 `localStorage`에 기록을 저장하며, 저장 계층을 `lib/storage.ts`에 분리해 이후 Supabase 연동으로 교체할 수 있게 설계했습니다.

## 폴더 구조

```txt
app/
  page.tsx              # 홈 및 제품 콘셉트/구현 계획
  check-in/page.tsx     # 오늘 아침 체크인 폼
  report/[id]/page.tsx  # AI 아침 리포트 결과
  records/page.tsx      # 기록 목록
components/
  AppHeader.tsx
  BottomNav.tsx
  Field.tsx
  ReportCard.tsx
lib/
  report.ts             # 리포트 생성 로직
  storage.ts            # localStorage 저장소 어댑터
  types.ts              # 향후 Supabase 테이블과 맞출 도메인 타입
```

## 실행

```bash
npm install
npm run dev
```

## 검증

```bash
npm run lint
npm run typecheck
npm run build
```
