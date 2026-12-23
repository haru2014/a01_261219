# 조현정 자기소개 포트폴리오

동물응용과학 전공 박사 조현정의 강의 경력, 학회 활동, 공저와 반려동물 연구 서비스 **HARU 설립 준비**를 소개하는 웹사이트입니다.

A01 「나를 소개하는 웹페이지 처음부터 만들기」 미션에 따라 순수 HTML, CSS, JavaScript로 제작했습니다. **사용자 이벤트 → 상태 변경 → DOM 업데이트**가 실제 화면으로 이어지는 과정을 구현하고 설명하는 것이 목표입니다.

[배포 사이트](https://haru2014.github.io/a01_261219/) · [GitHub 저장소](https://github.com/haru2014/a01_261219) · [미션 개요](a01_미션_개요.txt) · [수행 계획](PLAN.md)

## 화면 미리보기

이미지를 누르면 원본 크기로 볼 수 있습니다.

| 데스크톱 | 다크 모드 | 모바일 |
| --- | --- | --- |
| <a href="images/screenshots/desktop.png"><img src="images/screenshots/desktop.png" alt="데스크톱에서 본 조현정 포트폴리오" height="220"></a> | <a href="images/screenshots/dark-mode.png"><img src="images/screenshots/dark-mode.png" alt="네이비 배경의 다크 모드" height="220"></a> | <a href="images/screenshots/mobile.png"><img src="images/screenshots/mobile.png" alt="375px 모바일 화면과 햄버거 메뉴" height="220"></a> |

## 목차

- [주요 기능](#주요-기능)
- [사용 기술과 파일 구조](#사용-기술과-파일-구조)
- [실행과 검증](#실행과-검증)
- [미션 요구사항 대응표](#미션-요구사항-대응표)
- [디자인과 모바일 퍼스트](#디자인과-모바일-퍼스트)
- [과제 목표별 구현 설명](#과제-목표별-구현-설명)
- [GitHub API 상태별 화면](#github-api-상태별-화면)
- [시연 방법](#시연-방법)
- [배포 방법](#배포-방법)
- [현재 범위와 추가 학습 과제](#현재-범위와-추가-학습-과제)

## 주요 기능

- **자기소개:** Hero, About, Skills, Projects, Contact, Footer에 소개·강의 경력·학회 활동·공저를 배치했습니다. Skills에는 활동 분야와 포트폴리오 제작 기술을 구분해 표시합니다.
- **반응형 화면:** 모바일 한 열 배치를 기본으로 하고, 태블릿과 데스크톱에서 메뉴·카드·문의 영역을 넓게 배치합니다.
- **화면 상호작용:** 모바일 메뉴, 부드러운 섹션 이동, 헤더 배경 변경, 스크롤 등장 효과와 상단 이동 버튼이 동작합니다.
- **테마 유지:** 라이트·다크 모드를 전환하고 선택을 `localStorage`에 저장합니다.
- **GitHub 프로젝트:** 공개 저장소를 최신 업데이트순으로 불러오며 로딩·성공·빈 목록·오류 및 재시도를 제공합니다. 전체·언어별 필터는 이미 받은 목록에서 동작합니다.
- **문의 입력 확인:** 이름·이메일·메시지를 검사하고 필드 가까이에 오류를 표시합니다. 올바른 입력에는 확인 완료 안내가 나옵니다. 실제 문의는 페이지의 이메일·전화 링크를 사용합니다.
- **실제 소개 자료:** 프로필 사진, 명함 앞·뒷면과 PDF를 반영했습니다. HARU는 설립 준비 중인 프로젝트로 소개합니다.

## 사용 기술과 파일 구조

| 기술·도구 | 사용 목적 |
| --- | --- |
| HTML5 | 시맨틱 구조, 섹션 이동, 이미지 설명과 폼 라벨 |
| CSS3 | Flexbox·Grid, CSS 변수, 미디어 쿼리, 테마와 전환 효과 |
| JavaScript ES6+ | DOM 선택, 이벤트 처리, 상태 관리, 배열 변환과 폼 검증 |
| Fetch API·GitHub REST API | 공개 저장소 요청과 응답별 화면 처리 |
| Web Storage·Intersection Observer | 테마 저장과 스크롤 등장 감지 |
| Git·GitHub Pages | 변경 이력 관리와 정적 사이트 배포 |
| VS Code·Live Server·Chrome | 로컬 실행과 브라우저 확인 |

사이트는 외부 라이브러리 없이 동작합니다. 글꼴은 기기에 설치된 맑은 고딕 등의 시스템 폰트를 사용합니다.

주요 파일은 다음과 같습니다.

```text
a01_261219/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
├── images/
│   ├── profile.jpg
│   ├── business-card-front.png
│   ├── business-card-back.png
│   ├── business-card.pdf
│   └── screenshots/
│       ├── desktop.png
│       ├── mobile.png
│       ├── dark-mode.png
│       ├── projects-loading.png
│       ├── projects-success.png
│       ├── projects-empty.png
│       └── projects-error.png
├── .gitignore
├── .nojekyll
├── a01_미션_개요.txt
├── AI 사전평가 결과.txt
├── PLAN.md
└── README.md
```

| 파일 | 책임 |
| --- | --- |
| [index.html](index.html) | 소개 콘텐츠와 시맨틱 구조, 이미지·폼 라벨, CSS·JavaScript 연결 |
| [css/style.css](css/style.css) | 색·글꼴·간격 변수, 반응형 배치, 테마, 포커스·호버·애니메이션 |
| [js/main.js](js/main.js) | 이벤트 등록, 상태 변경, DOM 렌더링, GitHub 요청과 폼 검증 |
| `images/` | 공개용 프로필·명함과 검증 화면 캡처 |
| [.gitignore](.gitignore) | 자기소개 원본 자료와 로컬 학습 설명서의 Git 제외 규칙 |
| [.nojekyll](.nojekyll) | GitHub Pages에 정적 파일을 게시하기 위한 설정 파일 |
| [PLAN.md](PLAN.md) | 미션 수행 순서, 설계와 검증 기록 |
| [AI 사전평가 결과.txt](AI%20사전평가%20결과.txt) | 보완 전 사전평가 기록 |
| [README.md](README.md) | 프로젝트 안내, 구현 근거, 실행·시연·배포 방법 |

JavaScript는 `js/main.js` 한 파일 안에서 기능별 함수로 구분했습니다. 아래 이름으로 검색하면 해당 구현을 찾을 수 있습니다.

| 기능 | 주요 함수 | 연결한 DOM |
| --- | --- | --- |
| 테마 | `readTheme`, `renderTheme` | `<html>`, `#theme-toggle`, `#theme-label` |
| 모바일 메뉴 | `renderMenu`, `closeMenu` | `#menu-toggle`, `#site-menu` |
| 스크롤 | `updateScroll`, `setupReveals` | `.site-header`, `#scroll-top`, `[data-reveal]` |
| API·언어 필터 | `loadProjects`, `nextPageUrl`, `renderProjects`, `renderProjectFilters` | `#project-list`, `#project-filters`, `#projects-status`, `#projects-retry` |
| 문의 폼 | `fieldError`, `renderForm` | `#contact-form`, 각 필드와 오류 안내, `#contact-status` |

## 실행과 검증

### 로컬 실행

1. VS Code에서 이 저장소 폴더를 엽니다.
2. [Live Server 확장](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)을 설치합니다.
3. `index.html`을 오른쪽 클릭하고 **Open with Live Server**를 선택합니다.
4. Chrome에서 열린 로컬 주소에 접속합니다. 포트 번호는 Live Server 설정에 따라 달라질 수 있습니다.

HTML·CSS·JavaScript와 이미지는 상대 경로로 연결했습니다. 같은 파일을 로컬과 GitHub Pages의 `/a01_261219/` 경로에서 사용합니다.

Node.js가 설치되어 있다면 터미널에서 JavaScript 문법을 추가로 확인할 수 있습니다.

```sh
node --check js/main.js
```

이 명령은 문법 오류를 확인합니다. 화면과 사용자 동작은 브라우저에서 아래 기준으로 확인합니다.

### 기존 구현 단계에서 확인한 내용

| 항목 | 확인 내용 |
| --- | --- |
| 반응형 | Chrome의 `375`, `767`, `768`, `1023`, `1024`, `1440px`에서 배치와 메뉴 확인 |
| 메뉴·테마 | 메뉴 선택 후 닫힘, Escape와 버튼 포커스 복귀, 테마 선택 후 새로고침 유지 |
| 스크롤 | 헤더 `60px`, 상단 이동 버튼 `300px` 경계와 섹션 이동 확인 |
| GitHub API | 실제 공개 저장소, 테스트 응답의 지연·빈 목록·403·연결 실패·재시도·페이지네이션 확인 |
| 언어 필터 | 전체·언어·언어 미지정의 결과 수, `aria-pressed`, 키보드 선택과 포커스 유지, 추가 요청 없는 필터링 확인 |
| 폼 | 빈 값·공백·잘못된 이메일·수정 후 성공, 페이지 이동 방지와 첫 오류 포커스 확인 |
| 공개 자료 | 프로필·명함 이미지, PDF, 이메일·전화 링크 확인 |
| 배포 | 공개 주소의 HTML·CSS·JavaScript와 작업본 일치, 메뉴·테마 저장·폼 동작 확인 |

검증 과정과 수행 순서는 [PLAN.md](PLAN.md)에 기록했습니다. 아래 [시연 방법](#시연-방법)으로 주요 동작을 다시 확인할 수 있습니다.

## 미션 요구사항 대응표

[미션 개요](a01_미션_개요.txt)의 필수 요구사항과 실제 구현 위치를 연결했습니다.

| 요구사항 | 구현 내용 | 확인 위치 |
| --- | --- | --- |
| 여섯 개 기본 영역 | Hero·About·Skills·Projects·Contact·Footer | `index.html`의 `#hero`부터 `#footer` |
| 시맨틱 HTML | `header`, `nav`, `main`, `section`, `article`, `footer` | `index.html` |
| 접근 가능한 이미지·폼 | 이미지 `alt`, `label`의 `for`와 입력 `id` 연결, 필드별 오류 설명 | `index.html`, `renderForm()` |
| HTML·CSS·JS 분리 | 구조·표현·동작을 각각 관리, 스크립트 `defer` | `index.html`, `css/style.css`, `js/main.js` |
| 모바일 퍼스트 | 기본 한 열 → `768px`·`1024px`에서 확장 | `css/style.css`의 미디어 쿼리 |
| Flexbox·Grid | 내비게이션은 Flexbox, 프로젝트는 `auto-fit`·`minmax()` Grid | `.site-nav`, `.project-grid` |
| 공통 스타일 | CSS 변수, 카드 그림자, 호버·포커스와 전환 효과 | `:root`, `[data-theme="dark"]` 등 |
| 햄버거 메뉴·부드러운 이동 | 메뉴 열림·닫힘, 앵커 이동, 헤더 가림 방지 | `renderMenu()`, `closeMenu()`, CSS 스크롤 규칙 |
| 스크롤에 따른 변화 | 헤더 `60px`, 상단 이동 버튼 `300px`, 등장 관찰 `threshold: 0.2` | `updateScroll()`, `setupReveals()` |
| 다크 모드 유지 | 선택 저장과 초기화 시 복원 | `readTheme()`, `renderTheme()`, `portfolio-theme` |
| 폼 유효성 검사 | 필수값·공백·이메일 검사, 기본 제출 방지, 입력 확인 안내 | `fieldError()`, `renderForm()`, `submit` 리스너 |
| ES6+·배열 메서드 | 화살표 함수·구조분해·템플릿 리터럴, `filter`·`map`·`forEach` | `renderProjects()` 등 |
| API와 네 가지 화면 | `fetch`·`async/await`·`try/catch`, 로딩·성공·빈 목록·오류·재시도 | `loadProjects()`, `renderProjects()` |
| 상태 → 렌더링 세 가지 이상 | 테마·메뉴·프로젝트·필터·폼의 상태를 읽어 갱신 | `state`와 기능별 `render...()` |
| 코드 제약 | `const`·`let`, `addEventListener`, CSS 파일로 스타일 관리 | `index.html`, `js/main.js`, `css/style.css` |
| 배포와 제출 문서 | GitHub Pages 주소, 실행 안내, 세 가지 화면 캡처 | README 상단과 [배포 방법](#배포-방법) |
| 선택 과제: 언어별 필터 | 받은 저장소를 `filter → map`으로 표시 | `#project-filters`, `renderProjects()` |

## 디자인과 모바일 퍼스트

### 색상과 화면 폭별 배치

명함의 블루를 바탕으로 네이비와 밝은 회색을 조합했습니다. HARU 소개 패널에는 네이비 `#142E49`를 사용했습니다.

| 역할 | 라이트 모드 | 다크 모드 |
| --- | --- | --- |
| 기본 배경 | `#FFFFFF` | `#111E2D` |
| 섹션 배경 | `#F6F8FB` | `#162536` |
| 본문 | `#192E43` | `#ECF1F7` |
| 강조색 | `#0769AC` | `#88C5F1` |

**모바일 퍼스트**는 작은 화면의 기본 배치를 먼저 만들고 넓은 화면에 필요한 규칙을 덧붙이는 방식입니다. `min-width` 미디어 쿼리로 다음과 같이 확장합니다.

| 화면 폭 | 내비게이션 | Hero·About | 활동 분야·문의 |
| --- | --- | --- | --- |
| `768px` 미만 | 햄버거 버튼으로 여는 메뉴 | Hero 한 열, 프로필과 경력을 세로 배치 | 활동 한 열, 연락처와 폼 세로 배치 |
| `768px` 이상 `1024px` 미만 | 가로 메뉴 | Hero 두 열, About은 프로필 `14rem`과 경력을 나란히 배치 | 활동 두 열, 연락처와 폼 두 열 |
| `1024px` 이상 | 메뉴 간격 확대 | Hero 간격 확대, About 프로필 영역 `18rem` | 활동 네 열, 문의 간격 확대 |

프로젝트 카드의 열 수는 고정된 기기 이름 대신 컨테이너의 실제 여유 공간에 따라 정합니다.

### 모바일 퍼스트와 성능을 고려한 이유

작은 화면에서 읽어야 할 순서를 먼저 정하면 모바일용 배치를 단순하게 유지할 수 있습니다. 자원이 제한된 모바일 환경의 로딩과 실행 부담을 고려해 아래 방식을 함께 적용했습니다.

| 구현 | 성능을 고려한 근거 |
| --- | --- |
| 기본 한 열과 `min-width` 쿼리 | 작은 화면의 기본 배치를 먼저 정하고, 넓은 화면용 배치의 적용 조건을 분명하게 관리합니다. |
| 프로필·명함의 `loading="lazy"` | 첫 화면 아래의 이미지를 필요한 시점에 가깝게 가져오도록 브라우저에 요청합니다. |
| 이미지 `width`·`height` | 이미지가 로드되기 전에 비율과 자리를 확보하여 화면 밀림을 줄이는 데 도움을 줍니다. |
| JavaScript의 `defer` | HTML 분석과 다운로드를 병행하고 문서 분석 후 스크립트를 실행합니다. |
| Intersection Observer·`unobserve()` | 브라우저가 교차 상태를 알려주면 등장 효과를 한 번 적용하고 해당 요소의 관찰을 끝냅니다. |
| 시스템 폰트·순수 JavaScript | 외부 웹폰트나 기능 라이브러리를 위한 추가 다운로드를 줄입니다. |

CSS 파일 전체는 내려받으며 미디어 쿼리는 규칙의 적용 여부를 정합니다. 이미지 지연 로딩은 별도로 전송 시점을 조절하는 기능입니다. [브라우저 이미지 지연 로딩 안내](https://web.dev/articles/browser-level-image-lazy-loading)

### 테마 우선순위와 CSS 변수

`readTheme()`는 `localStorage`의 **`portfolio-theme`** 값을 읽습니다. 저장값이 `dark`면 다크 모드를 적용하고, 저장값이 `light`이거나 첫 방문·저장소 접근 제한 상황이면 라이트 모드로 시작합니다. 버튼을 누르면 현재 테마를 바꾸고 선택값을 저장합니다.

CSS 변수는 `:root`에서 다음 역할별로 묶고 주석을 달았습니다.

| 변수 그룹 | 예시 | 역할 |
| --- | --- | --- |
| 배경·글자 | `--background`, `--surface`, `--text` | 콘텐츠의 바탕과 글자 색 |
| 상호작용 | `--primary`, `--primary-hover`, `--on-primary` | 버튼·링크와 선택 상태 |
| 경계·브랜드 | `--line`, `--nav-background`, `--brand-dark` | 테두리·내비게이션·HARU 패널 |
| 결과·형태 | `--danger`, `--success`, `--shadow`, `--radius` | 오류·성공·그림자·모서리 |
| 글꼴·간격 | `--font-body`, `--space-sm`, `--section-space` | 문서 전체의 읽기와 여백 |

`[data-theme="dark"]`에서는 같은 의미의 색상·그림자 변수를 재정의합니다. 각 컴포넌트는 계속 `var(--primary)`처럼 같은 이름을 사용하고, 글꼴과 간격은 기본값을 상속합니다. 공통 색상을 한 곳에서 바꾸면 해당 변수를 사용하는 요소에도 반영됩니다.

## 과제 목표별 구현 설명

### 1. 시맨틱 태그를 사용하는 이유

시맨틱 태그는 내용의 **역할을 나타내는 HTML 태그**입니다. 브라우저와 보조 기술이 탐색 영역과 본문을 구분하기 쉬워지고, 코드를 읽는 사람도 구조를 파악할 수 있습니다.

| 태그 | 이 페이지에서 선택한 기준 |
| --- | --- |
| `header`·`nav` | 사이트 이름과 주요 섹션 이동 링크를 탐색 영역으로 표시 |
| `main` | 핵심 내용을 하나의 본문으로 묶음 |
| `section` | Hero·소개·활동 분야·프로젝트·문의처럼 제목이 있는 주제별 영역 |
| `article` | 경력·공저·HARU·저장소 카드처럼 제목과 내용이 하나의 독립적인 묶음을 이룸 |
| `footer` | 저작권과 하단 링크를 페이지 마무리로 표시 |

`section`은 주제별 구획, `article`은 그 안에서 하나의 내용으로 이해할 수 있는 묶음을 기준으로 골랐습니다. 본문의 `h1`은 하나이며 하위 제목을 단계적으로 배치했습니다. 이미지에는 `alt`를, 폼에는 연결된 `label`을 제공하고 본문 바로 가기 링크도 넣었습니다.

### 2. Flexbox와 Grid를 선택한 기준

**Flexbox**는 가로나 세로 한 방향의 흐름과 정렬에, **Grid**는 행과 열을 함께 맞추는 배치에 사용했습니다.

| 방식 | 실제 선택자 | 선택 이유 |
| --- | --- | --- |
| Flexbox | `.site-nav`, `.hero-actions`, `.skills-list`, `.project-filters` | 메뉴·버튼·태그를 한 방향으로 정렬하고 필요하면 줄바꿈 |
| Grid | `.hero-layout`, `.about-layout`, `.career-grid` | 소개와 경력 영역의 열 너비를 함께 맞춤 |
| Grid | `.expertise-list`, `.project-grid`, `.contact-layout` | 활동·저장소 카드와 연락처·폼을 행·열로 배치 |

프로젝트 카드의 실제 규칙입니다.

```css
.project-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
}
```

`auto-fit`은 들어갈 수 있는 열 수를 계산합니다. `minmax()`는 카드 너비의 범위를 정하며, `min(100%, 18rem)`은 작은 화면에서 카드의 최소 너비가 컨테이너보다 커지는 것을 막습니다. 남는 너비는 `1fr`로 나눠 사용합니다.

### 3. DOM 선택과 이벤트 연결

**DOM**은 브라우저가 HTML을 읽어 만든 문서 구조입니다. `querySelector()`로 요소 하나를, `querySelectorAll()`로 여러 요소를 찾고 `addEventListener()`로 동작을 연결합니다. 스크립트의 `defer` 덕분에 HTML 분석이 끝난 뒤 요소를 선택합니다.

다음은 `js/main.js`에서 모바일 메뉴에 사용한 코드입니다.

```js
const menuButton = document.querySelector('#menu-toggle');

menuButton.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
```

`addEventListener()`를 사용한 이유는 세 가지입니다.

1. **인라인 이벤트 회피:** HTML은 구조와 레이블을, JavaScript는 동작을 담당하도록 분리했습니다. 이벤트 연결을 `js/main.js`에서 찾을 수 있습니다.
2. **이벤트 위임:** API 응답 뒤 만들어지는 언어 버튼은 부모인 `#project-filters`에 클릭 리스너를 한 번 등록해 처리합니다. 자식의 이벤트가 부모로 전달되는 버블링을 이용합니다.
3. **유지보수성:** 이벤트에서는 상태를 바꾸고 해당 렌더 함수를 호출합니다. 화면을 바꾸는 위치를 기능별로 모아 수정 범위를 찾기 쉽게 했습니다.

실제 필터 이벤트 위임은 다음과 같습니다.

```js
projectFilters.addEventListener('click', event => {
  const button = event.target.closest('button[data-language]');
  if (!button || !projectFilters.contains(button)) return;
  state.projects.selectedLanguage = button.dataset.language;
  renderProjects();
});
```

버튼 안의 요소를 눌러도 `closest()`로 버튼을 찾습니다. 필터를 선택할 때 기존 버튼을 재사용해 키보드 포커스를 유지하고 `aria-pressed`를 갱신합니다. [이벤트 버블링과 위임](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling)

### 4. 화살표 함수·구조분해·배열 메서드

화살표 함수는 이벤트 처리나 배열의 각 항목을 처리하는 짧은 함수를 표현할 때 사용했습니다. 구조분해 할당은 객체에서 필요한 속성을 꺼내며, `stargazers_count: stars`처럼 사용할 이름을 바꿀 수도 있습니다.

```js
const { name, description, language, stargazers_count: stars } = repository;
```

`renderProjects()`에서는 먼저 선택한 언어에 맞는 저장소를 고릅니다.

```js
const visibleItems = items.filter(repository =>
  selectedLanguage === 'all' || projectLanguage(repository) === selectedLanguage
);
```

그다음 `visibleItems.map()`과 템플릿 리터럴로 카드 HTML을 만들고 `join('')`으로 연결합니다. 템플릿 리터럴의 `${...}` 자리에 이름·설명·언어·별 수를 넣습니다. 외부 문자열은 `escapeHtml()`이 `textContent`를 이용해 이스케이프한 뒤 카드에 넣습니다.

| 메서드 | 하는 일 | 실제 사용 |
| --- | --- | --- |
| `filter` | 조건에 맞는 항목으로 새 배열 생성 | 전체·선택 언어의 저장소 선별 |
| `map` | 항목마다 변환한 값으로 새 배열 생성 | 선택된 저장소를 카드 마크업으로 변환, 언어 목록 추출 |
| `forEach` | 각 항목에 필요한 작업 수행 | 메뉴 이벤트 등록, 필터 선택 표시, 폼 오류 갱신 |

예를 들어 HTML·Python·언어 미지정 저장소가 있을 때 Python을 선택하면 `filter`가 Python 저장소를 고르고 `map`이 그 카드만 만듭니다. `projectLanguage()`는 `null`인 언어를 ‘언어 미지정’으로 처리합니다. 원본 목록은 `state.projects.items`에 유지하므로 필터를 바꿀 때 추가 요청이 발생하지 않습니다.

### 5. fetch·async/await와 요청 상태

`loadProjects()`는 다음 주소를 `fetch`로 요청합니다. `await`로 응답과 JSON 변환을 기다리는 동안 브라우저는 다른 사용자 이벤트를 처리할 수 있습니다.

```text
https://api.github.com/users/haru2014/repos?sort=updated&direction=desc&per_page=100
```

[GitHub 사용자 저장소 API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)를 사용하며, 다음 페이지가 있으면 응답의 `Link` 헤더에서 `rel="next"`를 찾아 이어서 요청합니다. 요청 전체의 제한 시간은 12초입니다.

**성공·오류 흐름:** 응답이 정상이고 JSON 배열 형식도 올바르면 목록을 `state.projects.items`에 저장합니다. 자료가 있으면 `success`, 배열이 비면 `empty`로 바꿉니다. 네트워크 실패·HTTP 오류·시간 초과는 `catch`에서 `error`로 바꾸고, `finally`에서 `renderProjects()`를 호출해 현재 상태의 화면을 그립니다.

| 실패 종류 | 처리 |
| --- | --- |
| 네트워크 연결 실패 | `fetch`의 예외를 `catch`에서 처리 |
| HTTP 오류 | `response.ok`를 확인하고 직접 오류를 발생시켜 처리 |
| `403`·`429` | 요청 제한 안내와 재시도 버튼 표시 |
| 12초 초과 | `AbortController`로 중단하고 응답 지연 안내 표시 |
| 예상과 다른 응답 형식 | 배열과 저장소 이름을 확인하고 오류 안내 표시 |

`fetch`는 HTTP 오류 상태에서도 응답을 반환할 수 있으므로 `response.ok` 확인이 필요합니다.

| `state.projects.status` | 화면 |
| --- | --- |
| `loading` | 스피너와 ‘프로젝트를 불러오는 중…’ |
| `success` | 언어 필터와 저장소 이름·설명·언어·별 수·링크 카드 |
| `empty` | ‘표시할 프로젝트가 없습니다.’ |
| `error` | 원인 안내와 ‘다시 시도’ 버튼 |

**중복 요청 방지:** 이미 `loading`이면 `loadProjects()`는 즉시 종료합니다. 재시도는 사용자가 버튼을 눌렀을 때 실행하며 자동 재시도는 하지 않습니다. 페이지를 새로고침하면 목록을 다시 요청합니다.

인증 없는 GitHub API의 기본 한도는 **IP당 시간당 60회**입니다. 여러 페이지를 받으면 페이지마다 요청 횟수를 사용합니다. 사이트 코드에 인증 토큰을 넣지 않았습니다. [GitHub API 요청 한도](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

### 6. 이벤트 → 상태 변경 → 렌더링

**상태(state)**는 현재 화면을 결정하는 값이고, **렌더링(rendering)**은 그 값을 읽어 DOM을 갱신하는 과정입니다. 이 프로젝트의 상태 구조는 다음과 같습니다.

```js
const state = {
  theme: readTheme(),
  menuOpen: false,
  projects: { status: 'idle', items: [], error: '', selectedLanguage: 'all' },
  form: { submitted: false, touched: new Set(), errors: {}, success: false },
};
```

**중앙화:** 테마·메뉴·요청·선택 언어·폼 검증의 판단 값을 한 곳에 모았습니다. 필터 버튼의 선택 표시와 카드 목록이 같은 `selectedLanguage`를 기준으로 바뀝니다. 입력 문자열은 폼 요소에 두고, `state.form`에는 제출 시도·방문한 필드·오류·성공 여부를 저장합니다.

**예측 가능성:** 이벤트가 값을 바꾼 다음 해당 렌더 함수를 호출하는 순서를 지킵니다. 현재 상태를 기준으로 화면을 맞추므로 잘못된 결과가 보이면 이벤트 처리·상태·렌더 함수 중 어느 단계에서 어긋났는지 추적할 수 있습니다. 상태 변경 후 렌더 함수는 코드에서 직접 호출합니다.

아래 흐름은 모두 `js/main.js`에 있습니다.

| 이벤트 | 바뀌는 상태 | 렌더 함수 | DOM 업데이트 |
| --- | --- | --- | --- |
| 테마 버튼 클릭 | `state.theme` | `renderTheme()` | `data-theme`, 버튼 레이블·선택 표시, 브라우저 테마 색 |
| 메뉴 클릭·Escape·화면 폭 변경 | `state.menuOpen` | `renderMenu()` | 메뉴 `active`, `aria-expanded`, 버튼 이름 |
| API 시작·응답·실패 | `state.projects.status`, `items`, `error` | `renderProjects()` | 안내·카드·재시도·`aria-busy` |
| 언어 버튼 클릭 | `state.projects.selectedLanguage` | `renderProjects()`·`renderProjectFilters()` | 카드 목록·결과 수·버튼 `aria-pressed` |
| 폼 입력·포커스 이동·제출 | `state.form` | `renderForm()` | 필드별 오류·`aria-invalid`·입력 확인 안내 |

예를 들어 메뉴의 렌더 함수는 상태 하나로 화면과 접근성 속성을 함께 맞춥니다.

```js
const renderMenu = () => {
  menu.classList.toggle('active', state.menuOpen);
  menuButton.setAttribute('aria-expanded', String(state.menuOpen));
  menuButton.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};
```

문의 폼의 변화 시점은 다음과 같습니다.

| 시점 | 검사와 상태 변경 | 화면 결과 |
| --- | --- | --- |
| 필드에서 포커스가 떠남(`blur`) | `touched`에 기록하고 해당 필드 검사 | 오류가 있으면 필드 가까이에 표시 |
| 입력 수정(`input`) | 성공 상태 해제, 이미 방문했거나 제출한 필드만 재검사 | 해당 오류가 갱신되고 이전 성공 문구는 사라짐 |
| 잘못된 값으로 제출 | `preventDefault()`, 전체 필드 검사, `success: false` | 오류 표시 후 첫 오류 필드로 포커스 이동 |
| 올바른 값으로 제출 | 전체 검사 통과, `success: true` | ‘입력 확인이 완료되었습니다’ 안내, 입력값 유지 |

필수값은 `trim()`으로 공백만 입력한 경우까지 검사하고, 이메일 형식은 `type="email"`의 `validity.typeMismatch`로 확인합니다. 폼은 입력 검증까지 담당하며 실제 연락에는 이메일이나 전화를 안내합니다.

## GitHub API 상태별 화면

성공 화면은 실제 공개 저장소 자료를 사용했습니다. 로딩·빈 목록·403 오류 화면은 개발 검증에서 테스트용 응답으로 재현했습니다.

| 로딩 | 성공 |
| --- | --- |
| ![요청 중 스피너와 안내](images/screenshots/projects-loading.png) | ![공개 저장소와 언어 필터](images/screenshots/projects-success.png) |
| **빈 목록** | **오류와 재시도** |
| ![빈 목록 안내](images/screenshots/projects-empty.png) | ![403 요청 제한 안내와 재시도 버튼](images/screenshots/projects-error.png) |

## 시연 방법

[배포 사이트](https://haru2014.github.io/a01_261219/)나 로컬 페이지를 Chrome으로 열고 확인합니다. 개발자 도구는 `F12`, 기기 도구 모음은 `Ctrl+Shift+M`으로 열 수 있습니다.

| 순서 | 조작 | 확인할 결과 |
| --- | --- | --- |
| 1. 소개 확인 | Hero부터 Footer까지 이동 | 조현정의 소개·경력·활동 분야·HARU·명함 표시 |
| 2. 반응형 | 너비를 `375` → `768` → `1024px`로 변경 | 모바일 메뉴·세로 배치에서 가로 메뉴·다열 배치로 전환 |
| 3. 모바일 메뉴 | 메뉴를 열고 링크 선택, 다시 열어 Escape | 이동 후 닫힘, Escape에서는 메뉴 버튼으로 포커스 복귀 |
| 4. 테마 유지 | 테마 버튼을 누르고 새로고침 | 선택한 테마 유지. Application → Local Storage에서 `portfolio-theme` 확인 |
| 5. 스크롤 | 아래로 스크롤한 뒤 상단 이동 버튼 선택 | `60px`부터 헤더 배경 변경, `300px`부터 버튼 표시, 위로 이동 |
| 6. 언어 필터 | ‘전체’와 표시된 언어 버튼 선택 | 선택 표시·목록·결과 수 변경, Network에 추가 저장소 요청 없음 |
| 7. 폼 검증 | 빈 채로 확인 → 이메일에 `abc` 입력 → 올바른 내용으로 수정 후 확인 | 필드별 오류 → 오류 수정 → 페이지 이동 없이 확인 완료 안내 |
| 8. API 오류·복구 | 개발자 도구의 Network 요청 차단에 `api.github.com`을 추가하고 새로고침, 차단 해제 후 ‘다시 시도’ | 오류 안내와 재시도 표시, 정상 응답이 오면 카드 복구 |
| 9. 공개 자료 | 명함 PDF·이메일·전화 링크 선택 | PDF 열림 또는 기기에 설정된 연락 앱 실행 |

저장소의 언어 구성과 요청 한도는 확인 시점에 따라 달라집니다. 정상 응답에 저장소가 없으면 빈 목록 화면이 표시됩니다.

**스크롤 등장 조건:** `setupReveals()`가 `[data-reveal]` 요소를 `threshold: 0.2`로 관찰합니다. 콜백에서 `isIntersecting`이 참이면 `reveal-pending`을 제거하고 `reveal-visible`을 추가한 뒤 `unobserve()`합니다. `prefers-reduced-motion`이 켜져 있거나 Intersection Observer를 사용할 수 없으면 처음부터 내용을 표시합니다. 모션 감소 설정에서는 부드러운 이동과 CSS 애니메이션도 조정합니다.

## 배포 방법

현재 배포 주소는 **[https://haru2014.github.io/a01_261219/](https://haru2014.github.io/a01_261219/)** 입니다.

1. 변경할 파일을 확인하고 필요한 파일을 커밋한 뒤 `origin/main`에 푸시합니다.
2. GitHub 저장소의 **Settings → Pages → Deploy from a branch**에서 `main`과 `/(root)`를 지정합니다. 현재 저장소는 이 구성을 사용합니다.
3. 게시가 끝나면 배포 주소에서 CSS·JavaScript·사진·명함과 주요 동작을 확인합니다.

루트의 `.nojekyll`은 정적 파일 게시를 위해 유지합니다. [GitHub Pages 게시 소스 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 현재 범위와 추가 학습 과제

- **구현한 선택 과제:** 언어별 프로젝트 필터. 언어가 없는 저장소도 ‘언어 미지정’으로 확인할 수 있습니다.
- **문의 폼:** 입력 검증과 확인 안내까지 구현했습니다. 실제 메시지 전달은 페이지의 이메일·전화 링크를 이용합니다. 실제 폼 전송 연동은 추가 학습 과제입니다.
- **테마:** 저장된 사용자 선택을 우선하며, 기본값은 라이트입니다. 시스템의 `prefers-color-scheme` 감지는 추가 학습 과제입니다.
- **프로젝트 목록:** 공개 저장소를 받아 표시하고 새로고침 시 다시 요청합니다. 목록을 별도로 캐시하지 않으므로 API 요청 한도의 영향을 받습니다.
- **추가 선택 과제:** Hero 타이핑 효과를 검토할 수 있습니다.
- **평가 기록:** `AI 사전평가 결과.txt`는 보완 전 73% 기록입니다. 현재의 구현·설명 보완 내용과 구분하며, 최종 점수는 재평가 결과로 확인합니다.
