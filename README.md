# 조현정 자기소개 포트폴리오

동물응용과학 전공 박사 조현정의 강의 경력, 학회 활동, 공저와 반려동물 연구 서비스 HARU 설립 준비를 소개합니다. 순수 HTML, CSS, JavaScript로 반응형 포트폴리오를 완성하는 A01 미션입니다.

[배포 사이트](https://haru2014.github.io/a01_261219/) · [GitHub 저장소](https://github.com/haru2014/a01_261219) · [미션 개요](a01_미션_개요.txt) · [수행 계획](PLAN.md)

## 주요 기능

- Hero, About, Skills, Projects, Contact, Footer를 시맨틱 태그로 구성했습니다.
- 모바일 메뉴, 부드러운 섹션 이동, 스크롤 등장 효과와 상단 이동 버튼을 제공합니다.
- 다크 모드 선택을 `localStorage`에 저장해 새로고침 후에도 유지합니다.
- GitHub 공개 저장소를 최신 업데이트순으로 불러옵니다. 로딩·성공·빈 목록·오류와 재시도 화면을 제공합니다.
- 전체·언어별 필터로 이미 받은 저장소를 선택합니다. 언어가 없는 저장소도 ‘언어 미지정’으로 볼 수 있습니다.
- 문의 폼은 필수값, 공백만 있는 입력, 이메일 형식을 검사하고 각 필드 옆에 오류를 표시합니다.
- 실제 프로필 사진과 명함 앞·뒷면, 전화·이메일 링크를 반영했습니다. HARU는 설립 준비 중인 프로젝트로 소개합니다.

문의 폼의 제출 결과는 입력 확인 안내입니다. 실제 문의는 페이지의 이메일이나 전화 링크를 사용합니다.

## 디자인과 반응형

명함의 블루에 네이비, 밝은 회색을 조합했습니다. 첫 방문의 기본 테마는 라이트이며, 저장한 테마를 우선 적용합니다.

| 역할 | 라이트 | 다크 |
| --- | --- | --- |
| 기본 배경 | `#FFFFFF` | `#111E2D` |
| 섹션 배경 | `#F6F8FB` | `#162536` |
| 본문 | `#192E43` | `#ECF1F7` |
| 포인트 | `#0769AC` | `#88C5F1` |

모바일을 기본으로 CSS를 작성했습니다. `768px`부터 태블릿, `1024px`부터 데스크톱 배치를 사용합니다. 내비게이션은 Flexbox, 프로젝트 카드는 `auto-fit`과 `minmax()`를 적용한 Grid로 구성했습니다. 색상, 폰트, 간격은 CSS 변수로 관리합니다.

| 화면 폭 | 내비게이션 | Hero와 소개 | 활동 분야와 문의 |
| --- | --- | --- | --- |
| `768px` 미만 | 햄버거 버튼으로 펼치는 메뉴 | Hero 한 열, 프로필과 경력을 세로 배치 | 활동 한 열, 문의도 세로 배치 |
| `768px` 이상 `1024px` 미만 | 메뉴를 가로로 표시 | Hero 두 열, 소개는 프로필과 경력을 나란히 배치 | 활동 두 열, 연락처와 폼 두 열 |
| `1024px` 이상 | 메뉴 간격 확대 | Hero 간격과 프로필 폭 확대 | 활동 네 열, 문의 영역 간격 확대 |

프로젝트 카드는 각 구간에서 Grid의 `auto-fit`과 `minmax()`로 컨테이너 폭에 맞게 열 수를 정합니다. 내비게이션과 기술 목록은 한 방향의 정렬이 중심이어서 Flexbox를, 경력·활동·프로젝트·문의는 행과 열을 함께 맞추므로 Grid를 사용했습니다.

### 모바일 퍼스트와 성능을 고려한 이유

작은 화면과 자원이 제한된 모바일 환경을 기준으로 단일 열의 기본 배치를 먼저 만들고, 넓은 화면에서 필요한 다열 배치를 단계적으로 적용했습니다. 성능 측면에서는 이 기본 구조와 함께 아래 로딩·실행 방식을 선택했습니다.

| 구현 | 성능을 고려한 근거 |
| --- | --- |
| 기본 단일 열과 `min-width` 미디어 쿼리 | 작은 화면의 배치를 기본으로 계산하고, 넓은 화면용 배치의 적용 범위를 조건으로 제어합니다. |
| 프로필·명함의 `loading="lazy"` | 첫 화면 아래의 이미지를 필요한 시점에 가깝게 가져오도록 브라우저에 요청합니다. |
| 이미지의 `width`·`height`와 비율 유지 | 이미지가 오기 전에 자리와 비율을 정해, 로드 후 화면이 밀리는 현상을 줄이는 데 도움을 줍니다. |
| 스크립트의 `defer` | HTML 분석과 스크립트 다운로드를 병행하고, 문서 분석 후 실행합니다. |
| Intersection Observer와 관찰 해제 | 브라우저가 교차 여부를 알려주면 한 번 등장시키고 `unobserve()`하여 관찰을 마칩니다. |
| 순수 HTML·CSS·JavaScript와 시스템 폰트 | 이 페이지의 동작과 글꼴을 위해 추가 라이브러리나 외부 웹폰트 요청을 만들 필요가 없습니다. |

CSS 파일 전체를 내려받은 뒤 화면 조건에 맞는 규칙을 적용합니다. 이미지 지연 로딩은 별도의 전송 시점 최적화입니다. 성능 근거를 실제로 적용한 기능과 연결했습니다. [브라우저 이미지 지연 로딩 안내](https://web.dev/articles/browser-level-image-lazy-loading)

### 초기 테마와 CSS 변수

`readTheme()`가 `portfolio-theme`에 저장된 `dark`를 읽으면 다크 모드를 적용합니다. 저장된 `light`, 첫 방문 또는 저장소 접근이 제한된 환경에서는 라이트 모드로 시작합니다. 사용자 클릭으로 바꾼 값을 저장하고 다음 방문에 다시 읽습니다.

`:root`의 변수는 콘텐츠·표면 색상, 버튼·링크 강조색, 테두리·브랜드 영역, 오류·성공 색상, 폰트·간격으로 묶었습니다. `[data-theme="dark"]`는 같은 의미를 가진 색상 변수를 재정의합니다. 컴포넌트는 `var(--primary)` 같은 이름을 계속 사용하고, 폰트와 간격은 기본 정의를 상속합니다. 각 그룹은 `css/style.css`의 주석으로도 표시했습니다.

## 로컬 실행

1. VS Code에서 이 저장소 폴더를 엽니다.
2. Live Server 확장(`ritwickdey.LiveServer`)을 준비합니다. [확장 안내](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
3. `index.html`을 오른쪽 클릭해 **Open with Live Server**를 선택합니다.
4. Chrome에서 열린 로컬 주소에 접속합니다.

페이지와 에셋은 상대 경로로 연결하여 GitHub Pages의 저장소 하위 경로에서도 실행합니다.

## 파일 구성

```text
index.html
css/style.css
js/main.js
images/
  profile.jpg
  business-card-front.png
  business-card-back.png
  business-card.pdf
  screenshots/
    desktop.png
    mobile.png
    dark-mode.png
    projects-loading.png
    projects-success.png
    projects-empty.png
    projects-error.png
README.md
PLAN.md
```

| 파일 | 책임 |
| --- | --- |
| `index.html` | 시맨틱 영역, 소개 콘텐츠, 이미지와 폼 라벨, CSS·스크립트 연결 |
| `css/style.css` | 색상 변수, 테마, 반응형 배치, 포커스·호버·애니메이션 |
| `js/main.js` | 이벤트 등록, 상태 변경, DOM 렌더링, GitHub 요청과 폼 검증 |
| `images/` | 사이트에 공개하는 사진, 명함과 화면 캡처 |
| `README.md` | 실행·배포 방법, 구현 이유와 검증 근거 |
| `PLAN.md` | 미션 요구사항, 작업 순서와 수행 기록 |

## 이벤트와 상태

아래 함수와 이벤트 연결은 모두 `js/main.js`에서 확인할 수 있습니다.

| 기능 | 이벤트와 상태 변경 | 화면 업데이트와 코드 위치 |
| --- | --- | --- |
| 테마 | 버튼 클릭으로 `state.theme` 변경 | `renderTheme()`이 `data-theme`과 버튼 이름 갱신, 클릭 처리에서 선택 저장 |
| 모바일 메뉴 | 클릭·Escape·화면 크기 변경으로 `state.menuOpen` 변경 | `renderMenu()`가 `active`와 `aria-expanded` 갱신 |
| GitHub 목록 | `loadProjects()`가 `state.projects.status`와 자료 변경 | `renderProjects()`가 안내·카드·재시도 갱신 |
| 언어 필터 | 부모 컨테이너의 클릭 처리에서 `selectedLanguage` 변경 | `renderProjects()`의 `filter → map`, `renderProjectFilters()`의 `aria-pressed` 갱신 |
| 문의 폼 | 입력·포커스 이동·제출로 `state.form` 변경 | `fieldError()`가 검사하고 `renderForm()`이 오류·성공 안내 갱신 |

`querySelector`와 `querySelectorAll`로 요소를 찾고 `addEventListener`로 이벤트를 등록합니다. 저장소 객체는 구조분해 할당으로 읽고, `map`과 템플릿 리터럴로 카드 마크업을 생성합니다. 외부 문자열은 `textContent`로 이스케이프한 뒤 `innerHTML`에 넣습니다. `forEach`는 이벤트 등록과 필드 오류 갱신에 사용합니다.

### addEventListener를 사용한 이유

1. **인라인 이벤트 회피와 역할 구분**을 위해 HTML에는 구조와 레이블을 두고, 동작은 `js/main.js`의 `addEventListener()`에서 연결했습니다. 마크업과 이벤트 코드를 각각 찾아 수정할 수 있습니다.
2. **이벤트 위임**을 위해 `#project-filters` 부모에 클릭 리스너를 한 번 등록했습니다. 자식 버튼의 클릭이 부모로 전달되는 버블링을 이용하고 `event.target.closest('button[data-language]')`로 선택을 찾습니다. API 응답 뒤 새로 만들어지는 버튼도 이 리스너가 처리합니다. [이벤트 버블링과 위임](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling)
3. **유지보수성**을 위해 이벤트에서는 상태를 바꾸고, `renderTheme()`나 `renderProjects()`가 DOM을 갱신하도록 했습니다. 기능별 처리 위치가 명확하며, 필터 선택 시 기존 버튼을 재사용하여 키보드 포커스도 유지합니다.

### state에 상태를 모아 둔 이유

**중앙화**를 위해 테마·메뉴·프로젝트 요청·선택한 언어·폼 검증의 현재 판단 값을 하나의 `state` 객체에서 관리합니다. 버튼과 목록이 같은 값을 기준으로 렌더링되므로 필터의 선택 표시와 실제 카드 목록을 함께 맞출 수 있습니다. 입력한 문자열은 폼 요소에 있고, `state.form`은 검사 이력과 오류·성공 여부를 관리합니다.

**예측 가능성**을 위해 ‘이벤트가 상태를 변경 → 해당 렌더링 함수가 상태를 읽어 DOM 갱신’ 순서를 따릅니다. 요청은 `loading → success/empty/error`, 언어 선택은 `selectedLanguage 변경 → filter → map`으로 추적할 수 있습니다. 잘못된 화면이 보이면 이벤트 처리, 현재 값, 렌더링 함수 중 어느 단계가 어긋났는지 살펴볼 수 있습니다.

### 시맨틱 태그 선택 기준

| 태그 | 이 페이지에서 고른 이유 |
| --- | --- |
| `header`·`nav` | 사이트 이름과 주요 섹션 이동을 문서의 탐색 영역으로 표현 |
| `main` | 페이지의 중심 내용을 하나의 본문으로 표시 |
| `section` | 소개·활동 분야·프로젝트·문의처럼 제목을 가진 주제별 영역 |
| `article` | 카드 자체의 제목과 내용으로 이해할 수 있는 경력·공저·프로젝트 묶음 |
| `footer` | 페이지의 마무리인 저작권과 소셜 링크 표시 |

### 스크롤 등장과 폼의 상태 전환

`setupReveals()`는 모션 감소 설정을 먼저 확인합니다. 등장 효과를 사용하는 경우 대상에 `reveal-pending`을 붙이고 Intersection Observer로 관찰합니다. 대상 면적의 약 20%가 관찰 영역과 겹쳐 `isIntersecting`이 참이면 대기 클래스를 제거하고 `reveal-visible`을 추가한 뒤 관찰을 해제합니다. 모션 감소 설정에서는 처음부터 내용을 표시합니다.

폼은 `blur` 때 해당 필드를 검사하며, `input` 때는 이미 포커스를 떠났거나 제출을 시도한 필드의 오류를 갱신합니다. 제출에서는 `preventDefault()` 후 모든 필드를 검사하여 첫 오류 필드로 포커스를 이동합니다. 오류가 모두 없으면 입력 확인 성공 안내를 표시하고, 이후 값을 편집하면 성공 상태를 해제합니다.

## GitHub API

`GET /users/haru2014/repos?sort=updated&direction=desc&per_page=100`을 인증 없이 호출합니다. 추가 페이지가 있으면 응답의 `Link` 헤더를 따라 불러옵니다. 요청 시간은 12초로 제한하며 네트워크 실패와 HTTP 오류는 `try/catch`로 처리합니다. [GitHub 사용자 저장소 API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)

성공 응답은 JSON 배열로 읽어 `state.projects.items`에 보관하고, 배열이 비면 `empty`, 자료가 있으면 `success`로 바꿉니다. 네트워크 실패, HTTP 실패, 시간 초과는 `error`로 바꿉니다. 각 경로가 끝나면 `renderProjects()`가 현재 상태에 맞는 화면을 그립니다.

### filter, map, forEach의 실제 사용

`renderProjects()`에서 `items.filter()`가 선택한 언어에 맞는 저장소만 고르고, 그 결과인 `visibleItems.map()`이 카드 HTML을 만듭니다. `전체`를 선택하면 모든 항목이 조건을 통과합니다. 언어가 `null`인 저장소는 `projectLanguage()`가 ‘언어 미지정’으로 분류합니다. 필터는 원본 배열을 유지하고 새 배열을 반환합니다. [Array.filter 설명](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter)

`forEach()`는 필터 버튼의 선택 표시, 정적인 메뉴 이벤트 등록, 폼의 오류 갱신에 사용합니다. 언어 선택은 이미 받은 목록을 대상으로 하므로 추가 API 요청 없이 화면만 다시 계산합니다.

| 상태 | 화면 |
| --- | --- |
| 로딩 | 스피너와 ‘프로젝트를 불러오는 중…’ |
| 성공 | 저장소명, 설명, 언어, 별 수와 GitHub 링크 |
| 빈 목록 | ‘표시할 프로젝트가 없습니다.’ |
| 오류 | 원인 안내와 ‘다시 시도’ 버튼 |

### 상태별 화면 예시

성공 화면은 실제 공개 저장소로 확인했습니다. 로딩·빈 목록·403 오류 예시는 개발 검증에서 테스트용 응답으로 재현한 화면입니다.

![GitHub 로딩 상태](images/screenshots/projects-loading.png)

![GitHub 성공 상태와 언어 필터](images/screenshots/projects-success.png)

![GitHub 빈 목록 상태](images/screenshots/projects-empty.png)

![GitHub 403 오류와 재시도](images/screenshots/projects-error.png)

인증 없는 GitHub API는 IP당 시간당 60회가 기본 한도입니다. `403`과 `429`도 오류 화면으로 처리합니다. [GitHub 요청 한도](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## 동작 기준과 검증

| 항목 | 기준 또는 확인 내용 |
| --- | --- |
| 헤더 배경 변경 | 스크롤 `60px` 이상 |
| 상단 이동 버튼 | 스크롤 `300px` 이상 |
| 스크롤 등장 | `IntersectionObserver`의 `threshold` 값 `0.2` |
| 모션 접근성 | `prefers-reduced-motion`에 따라 애니메이션과 부드러운 이동 조정 |
| 반응형 | Chrome에서 `375`, `767`, `768`, `1023`, `1024`, `1440px` 확인 |
| 메뉴와 테마 | 메뉴 선택 후 닫힘, Escape와 포커스 복귀, 테마 새로고침 유지 |
| API | 실제 공개 저장소, 지연·빈 응답·403·연결 실패·재시도·페이지네이션 확인 |
| 언어 필터 | 전체·언어 선택·언어 미지정, 선택 표시와 결과 수, 키보드 포커스 유지, 추가 요청 없이 재렌더링 |
| 폼 | 빈 값·공백·잘못된 이메일·수정 후 성공·기본 제출 방지 확인 |
| 에셋 | 프로필과 명함 이미지, PDF, 전화·이메일 링크 확인 |
| 배포 주소 | 작업본과 HTML·CSS·JavaScript 일치, 실제 GitHub 목록과 테마 저장·메뉴·폼 동작 확인 |

## 배포

GitHub Pages는 `main` 브랜치의 루트(`/(root)`)를 게시합니다. `.nojekyll`을 두어 정적 파일을 게시하며, 배포된 주소에서 상대 경로와 주요 기능을 확인합니다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 스크린샷

### 데스크톱

![데스크톱 포트폴리오](images/screenshots/desktop.png)

### 모바일

<img src="images/screenshots/mobile.png" alt="모바일 포트폴리오" width="375">

### 다크 모드

![다크 모드 포트폴리오](images/screenshots/dark-mode.png)
