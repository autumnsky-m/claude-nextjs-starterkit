# Next.js 모던 웹 스타터킷

어떤 웹 서비스든 **바로 기능 개발을 시작할 수 있도록** 레이아웃 · 다크모드 · 폼 검증 · 데이터 테이블 · SEO를 미리 갖춰 둔 스타터킷입니다.

## 기술 스택

| 분류 | 사용 기술 |
|---|---|
| 프레임워크 | Next.js 16 (App Router, Turbopack) · React 19 · TypeScript |
| 스타일 · UI | Tailwind CSS 4 · shadcn/ui (`base-nova` 스타일, Base UI 기반) · lucide-react |

### 유틸리티 라이브러리 — "바퀴를 재발명하지 않는다"

| 용도 | 라이브러리 |
|---|---|
| 다크모드 | [next-themes](https://github.com/pacocoursey/next-themes) |
| 폼 상태 | [react-hook-form](https://react-hook-form.com) |
| 입력 검증 | [zod](https://zod.dev) + @hookform/resolvers |
| 토스트 알림 | [sonner](https://sonner.emilkowal.ski) (shadcn `sonner`) |
| 데이터 테이블 | [@tanstack/react-table](https://tanstack.com/table) v9 |
| 날짜 포맷 | [date-fns](https://date-fns.org) (`ko` 로케일) |
| 반응형 감지 | [react-responsive](https://github.com/yocontra/react-responsive) |
| 브라우저 저장 | [use-local-storage-state](https://github.com/astoilkov/use-local-storage-state) |
| 범용 훅 | [usehooks-ts](https://usehooks-ts.com) |

## 시작하기

```bash
npm install
npm run dev        # http://localhost:3000
```

| 명령어 | 설명 |
|---|---|
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 |
| `npm run start` | 빌드 결과 실행 |
| `npm run lint` | ESLint 검사 |
| `npx tsc --noEmit` | 타입 검사 |

배포 시 환경 변수 `NEXT_PUBLIC_SITE_URL`에 실제 주소를 넣으면 메타데이터·sitemap·robots에 반영됩니다.

## 포함된 페이지

| 경로 | 레이아웃 | 내용 |
|---|---|---|
| `/` | 마케팅 | 랜딩 (히어로 · 기능 · 기술 스택 · FAQ · CTA) |
| `/components` | 마케팅 | UI 컴포넌트 쇼케이스 + 코드 복사 |
| `/dashboard` | 대시보드 | 지표 카드 + 주문 데이터 테이블 (정렬 · 검색 · 페이지 나누기) |
| `/settings` | 대시보드 | 설정 폼 (입력 · 선택 · 라디오 · 스위치 · 삭제 확인창) |
| `/login`, `/signup` | 인증 | 로그인 · 회원가입 폼 (zod 검증) |
| 그 외 | — | `loading` · `error` · `not-found`, `robots.txt`, `sitemap.xml` |

> 로그인·회원가입은 화면과 검증까지만 구현되어 있습니다. 코드의 `TODO` 위치에 실제 인증 서비스(Auth.js, Supabase Auth, Clerk 등)를 연결하세요.

## 폴더 구조

```
src/
├─ app/
│  ├─ layout.tsx               # 루트: 폰트 · SEO 메타데이터 · Providers
│  ├─ globals.css              # 테마 색상 변수 (:root = 라이트, .dark = 다크)
│  ├─ loading.tsx / error.tsx / not-found.tsx
│  ├─ robots.ts / sitemap.ts
│  ├─ (marketing)/             # 헤더 + 푸터 레이아웃
│  ├─ (dashboard)/             # 사이드바 + 상단 바 레이아웃
│  └─ (auth)/                  # 화면 중앙 카드 레이아웃
├─ components/
│  ├─ ui/                      # L1 shadcn 원본 컴포넌트
│  ├─ common/                  # L2 공통 블록
│  ├─ layout/                  # L3 레이아웃 뼈대
│  ├─ sections/                # L4 페이지 섹션 (marketing/, dashboard/)
│  ├─ forms/                   # L4 폼 (login, signup, settings)
│  └─ providers/               # 전역 프로바이더 (테마, 툴팁, 토스트)
├─ config/
│  ├─ site.ts                  # 사이트 이름 · 설명 · URL · 상단/푸터 메뉴
│  ├─ nav.ts                   # 사이드바 메뉴 · 브레드크럼 이름
│  └─ breakpoints.ts           # 반응형 기준값
├─ hooks/use-mobile.ts         # 모바일 여부 (react-responsive 기반)
└─ lib/
   ├─ utils.ts                 # cn() 클래스 병합
   ├─ format.ts                # 날짜 · 통화 · 숫자 포맷
   ├─ validations/             # zod 스키마
   └─ mock/                    # 예제 데이터 (실제 API로 교체)
```

> `(marketing)`처럼 괄호로 감싼 폴더는 **라우트 그룹**입니다. 주소(URL)에는 나타나지 않고 레이아웃만 나눕니다.

## 컴포넌트 계층 규칙

작은 부품을 조합해 큰 덩어리를 만듭니다. **위 계층만 아래 계층을 가져다 씁니다.**

```
L5 Page (app/)  →  L4 Section (sections/, forms/)  →  L3 Layout / L2 Common  →  L1 UI (ui/)
```

| 계층 | 폴더 | 규칙 |
|---|---|---|
| L1 UI | `components/ui/` | shadcn 원본. 직접 수정은 최소화하고 업무 로직을 넣지 않습니다. |
| L2 Common | `components/common/` | 여러 곳에서 재사용하는 블록 (Logo, ThemeToggle, PageHeader, EmptyState, CopyButton …) |
| L3 Layout | `components/layout/` | 헤더 · 푸터 · 사이드바 등 화면 뼈대 |
| L4 Section | `components/sections/`, `components/forms/` | 페이지를 구성하는 큰 영역 |
| L5 Page | `app/**/page.tsx` | 섹션을 조립만 합니다. 로직은 아래 계층으로 내립니다. |

## 훅 선택 기준표

같은 기능을 여러 라이브러리로 중복 구현하지 않도록, 상황별로 하나만 사용합니다.

| 상황 | 사용할 것 |
|---|---|
| 화면 크기 · 반응형 분기 | react-responsive `useMediaQuery` (+ `breakpoints`) |
| 새로고침 후에도 유지할 사용자 설정 | use-local-storage-state |
| 검색 입력 지연 (디바운스) | usehooks-ts `useDebounceValue` / `useDebounceCallback` |
| 클립보드 복사 | usehooks-ts `useCopyToClipboard` |
| 바깥 클릭 감지 | usehooks-ts `useOnClickOutside` (shadcn 컴포넌트가 이미 처리하면 사용 안 함) |
| 토글 · 타이머 · 이벤트 | usehooks-ts `useBoolean`, `useTimeout`, `useInterval`, `useEventListener` |
| 클라이언트에서만 다른 값 (hydration 안전) | usehooks-ts `useIsClient` |
| 다크모드 | next-themes `useTheme` |
| 폼 상태 | react-hook-form |

> usehooks-ts에도 `useMediaQuery` · `useLocalStorage`가 있지만, 이 두 용도는 위의 전용 라이브러리만 사용합니다.

**사용 예시**

```tsx
"use client"
import { useMediaQuery } from "react-responsive"
import useLocalStorageState from "use-local-storage-state"
import { breakpoints } from "@/config/breakpoints"

const isDesktop = useMediaQuery({ minWidth: breakpoints.lg })
const [pageSize, setPageSize] = useLocalStorageState("my-table:page-size", { defaultValue: 10 })
```

## 자주 하는 작업

### 새 페이지 추가

원하는 레이아웃 그룹 아래에 폴더와 `page.tsx`를 만듭니다.

```tsx
// src/app/(dashboard)/reports/page.tsx  →  주소: /reports
import type { Metadata } from "next"
import { PageHeader } from "@/components/common/page-header"

export const metadata: Metadata = { title: "리포트" }  // 탭 제목: "리포트 | Starter Kit"

export default function ReportsPage() {
  return <PageHeader title="리포트" description="월간 리포트를 확인합니다." />
}
```

그다음 메뉴에 노출하려면 `src/config/nav.ts`(사이드바) 또는 `src/config/site.ts`(상단 메뉴)에 항목을 추가합니다. 공개 페이지라면 `src/app/sitemap.ts`에도 경로를 추가하세요.

### shadcn 컴포넌트 추가

```bash
npx shadcn@latest add calendar
```

`src/components/ui/`에 파일이 생성됩니다.

### 버튼 모양의 링크 만들기

Base UI는 **링크(`<a>`)를 Button으로 감싸지 말고, 링크에 버튼 스타일을 직접 입히도록** 권장합니다.

```tsx
import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

<Link href="/dashboard" className={buttonVariants({ variant: "outline" })}>대시보드</Link>
```

### 트리거에 버튼 연결하기 (`render` prop)

shadcn base 스타일은 예전의 `asChild` 대신 `render` prop을 사용합니다.

```tsx
<DialogTrigger render={<Button variant="outline" />}>열기</DialogTrigger>
```

### 검증 폼 만들기

1. `src/lib/validations/`에 zod 스키마를 정의합니다.
2. `useForm({ resolver: zodResolver(schema) })`로 폼을 만듭니다.
3. 각 입력을 `Controller` + `Field`로 감쌉니다. 예제: `src/components/forms/login-form.tsx`

```tsx
<Controller
  name="email"
  control={form.control}
  render={({ field, fieldState }) => (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor="email">이메일</FieldLabel>
      <Input {...field} id="email" aria-invalid={fieldState.invalid} />
      {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
    </Field>
  )}
/>
```

### 토스트 알림

```tsx
import { toast } from "sonner"
toast.success("저장했습니다.")
```

### 테마 색상 변경

`src/app/globals.css`의 `:root`(라이트)와 `.dark`(다크) 변수를 수정합니다. 예: `--primary`.

## 참고 사항

- **Next.js 16 변경점:** `error.tsx`의 props는 `{ error, retry }`입니다. `LayoutProps<"/">`, `PageProps<"/x">`는 import 없이 쓰는 전역 타입입니다.
- **TanStack Table v9:** 사용할 기능을 `tableFeatures({...})`로 명시적으로 등록합니다. 예제: `src/components/sections/dashboard/data-table-columns.tsx`
- **날짜와 hydration:** 날짜만 필요한 값은 `"2026-12-07"` 형태 문자열로 두고 `lib/format.ts`의 `formatDate`로 표시하세요. 서버와 브라우저의 시간대가 달라도 같은 날짜가 나옵니다.
- **대시보드 레이아웃**은 사이드바 열림 상태를 쿠키에서 읽기 때문에 요청 시 렌더링(동적)됩니다.
