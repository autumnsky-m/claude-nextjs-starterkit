# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 명령어

| 명령어 | 용도 |
|---|---|
| `npm run dev` | 개발 서버 (http://localhost:3000, Turbopack) |
| `npm run build` | 프로덕션 빌드 |
| `npm run lint` | ESLint (flat config, `eslint-config-next` core-web-vitals + typescript) |
| `npx tsc --noEmit` | 타입 검사 |
| `npx shadcn@latest add <name>` | shadcn 컴포넌트 추가 → `src/components/ui/` |

테스트 러너는 없습니다. 변경 검증은 `lint` + `tsc --noEmit` + `build`로 하고, 화면 동작은 프로젝트에 설정된 Playwright MCP(`.mcp.json`)로 확인합니다.

## 버전 주의 (학습 데이터와 다름)

- **Next.js 16.5 / React 19.3**: 코드 작성 전 `node_modules/next/dist/docs/`의 해당 가이드를 먼저 읽습니다.
  - `error.tsx`의 props는 `{ error, retry }` (예전 `reset` 아님).
  - `LayoutProps<"/">`, `PageProps<"/x">`는 import 없이 쓰는 전역 타입입니다.
  - `reactCompiler: true` — `useMemo`/`useCallback` 수동 메모이제이션은 보통 불필요합니다.
- **Tailwind CSS 4**: `tailwind.config` · PostCSS 설정이 없습니다. `next.config.ts`의 Turbopack 규칙(`@tailwindcss/turbopack` 로더)으로 CSS를 처리하고, 테마는 `src/app/globals.css`의 `@theme inline` + `:root`(라이트) / `.dark`(다크) 변수로 관리합니다.
- **shadcn/ui `base-nova` 스타일 (Radix가 아닌 Base UI 기반)**:
  - `asChild` 대신 `render` prop: `<DialogTrigger render={<Button variant="outline" />}>열기</DialogTrigger>`
  - 버튼 모양 링크는 Button으로 감싸지 말고 `<Link className={buttonVariants({ variant: "outline" })}>`로 스타일만 입힙니다.
- **TanStack Table v9**: 사용할 기능을 `tableFeatures({...})`로 명시 등록하고, 이 객체는 컴포넌트 밖에 둬 참조를 고정합니다. 예제: `src/components/sections/dashboard/data-table-columns.tsx`
- **zod 4** + `@hookform/resolvers`. 폼은 `Controller` + `Field`/`FieldLabel`/`FieldError` 조합으로 만듭니다. 예제: `src/components/forms/login-form.tsx`
- `cn()`은 직접 구현이 아니라 `cn` 패키지를 재수출한 것입니다 (`src/lib/utils.ts`).

## 아키텍처

### 라우트 그룹 = 레이아웃 3종

`src/app/` 아래 괄호 폴더는 URL에 나타나지 않고 레이아웃만 나눕니다.

- `(marketing)` — 헤더 + 푸터 (`/`, `/components`)
- `(dashboard)` — 사이드바 + 상단 바 (`/dashboard`, `/settings`). 레이아웃이 `cookies()`로 `sidebar_state` 쿠키를 읽으므로 **동적 렌더링**됩니다.
- `(auth)` — 화면 중앙 카드 (`/login`, `/signup`)

루트 `layout.tsx`가 SEO 메타데이터(`title.template = "%s | 사이트명"`)와 `Providers`(next-themes → Tooltip → sonner `Toaster`)를 감쌉니다. 새 전역 프로바이더는 `src/components/providers/providers.tsx`에 추가합니다.

### 컴포넌트 계층 (위 계층만 아래 계층을 import)

```
L5 Page (app/**/page.tsx) → L4 sections/, forms/ → L3 layout/ · L2 common/ → L1 ui/
```

- `ui/`는 shadcn 원본 — 업무 로직을 넣지 않고 수정을 최소화합니다.
- `page.tsx`는 섹션 조립만 하고 로직은 아래 계층으로 내립니다.

### 설정이 한 곳에 모여 있음

- `src/config/site.ts` — 사이트 이름·설명·URL(`NEXT_PUBLIC_SITE_URL`)·상단/푸터 메뉴. 메타데이터·`sitemap.ts`·`robots.ts`가 참조합니다.
- `src/config/nav.ts` — 사이드바 메뉴(`sidebarNav`)와 브레드크럼 이름(`routeLabels`).
- `src/config/breakpoints.ts` — Tailwind 기본값과 동일한 반응형 기준값.

**새 페이지 추가 시**: 레이아웃 그룹 아래 `page.tsx` 생성 → `metadata.title` 지정 → 메뉴 노출이 필요하면 `nav.ts`/`site.ts`에 항목 추가(대시보드면 `routeLabels`도) → 공개 페이지면 `sitemap.ts`에 경로 추가.

### 데이터·검증

- `src/lib/validations/` — zod 스키마 (폼과 1:1).
- `src/lib/mock/` — 예제 데이터. 실제 API로 교체 대상입니다.
- 인증·저장·로그아웃 등은 화면과 검증까지만 구현되어 있고 `TODO` 주석 위치에 실제 서비스를 연결해야 합니다.
- 날짜만 필요한 값은 `"2026-12-07"` 형태 문자열로 두고 `lib/format.ts`의 `formatDate`로 표시합니다 (서버/브라우저 시간대 차이로 인한 hydration 불일치 방지).

## 라이브러리 선택 규칙 (중복 구현 금지)

훅·유틸을 직접 구현하지 말고 이미 설치된 라이브러리를 용도별로 **하나만** 씁니다.

| 상황 | 사용할 것 |
|---|---|
| 화면 크기·반응형 분기 | react-responsive `useMediaQuery` + `breakpoints` (모바일 여부는 `@/hooks/use-mobile`의 `useIsMobile`) |
| 새로고침 후 유지할 사용자 설정 | use-local-storage-state |
| 디바운스·클립보드·바깥 클릭·토글·타이머·이벤트 | usehooks-ts (`useDebounceValue`, `useCopyToClipboard`, `useOnClickOutside`, `useBoolean`, `useInterval` 등) |
| 클라이언트 전용 값 (hydration 안전) | usehooks-ts `useIsClient` |
| 다크모드 | next-themes `useTheme` |
| 폼 상태 / 토스트 / 날짜 | react-hook-form / sonner `toast` / date-fns (`ko` 로케일) |

usehooks-ts의 `useMediaQuery`·`useLocalStorage`는 위 전용 라이브러리와 겹치므로 사용하지 않습니다. `useIsMobile`은 shadcn `sidebar`가 이 이름으로 import하므로 이름을 바꾸지 않습니다.
