# A01 자기소개 포트폴리오

HTML, CSS, JavaScript로 반응형 자기소개 사이트를 만드는 미션입니다. 메뉴 클릭, 테마 전환, API 응답, 폼 입력을 통해 이벤트가 상태를 바꾸고 화면에 반영되는 과정을 구현합니다. [GitHub 저장소](https://github.com/haru2014/a01_261219)

**진행 상태**는 Hero부터 Footer까지 HTML 골격을 구성한 단계입니다. 아래 기능과 기준값은 구현 계획을 따릅니다. [미션 개요](a01_미션_개요.txt) · [구현 계획](PLAN.md)

## 사용 기술

- **HTML**로 Hero, About, Skills, Projects, Contact, Footer의 구조와 섹션 링크를 구성합니다.
- **CSS**는 모바일 우선으로 작성합니다. 네비게이션에 Flexbox, 프로젝트 카드에 Grid를 사용합니다.
- **JavaScript**는 메뉴, 스크롤, 테마 전환과 폼 검증을 처리합니다. `localStorage`에 테마를 저장하고 `fetch`와 `async/await`로 GitHub 공개 저장소를 불러옵니다.

## 주요 기능

- 모바일 메뉴, 부드러운 섹션 이동, 상단 이동 버튼, 스크롤 등장 효과를 제공합니다.
- 다크 모드를 켜거나 끌 수 있고 새로고침 후에도 선택한 테마를 유지합니다.
- Projects에 GitHub 공개 저장소를 표시합니다. 로딩, 성공, 빈 목록, 오류를 구분하고 오류 시 다시 시도할 수 있습니다.
- 문의 폼은 이름·이메일·메시지의 필수값과 이메일 형식을 검사합니다. 오류는 해당 입력란 근처에, 검증을 통과하면 성공 안내를 표시합니다.

## 파일 구성

| 경로 | 용도 |
| --- | --- |
| `index.html` | 메인 페이지 |
| `css/style.css` | 레이아웃, 반응형 스타일, 테마 |
| `js/main.js` | 사용자 상호작용, API 요청, 폼 검증 |
| `images/` | 프로필 이미지와 사이트에 쓰는 이미지 |
| `images/screenshots/` | 제출용 화면 캡처 |

## 로컬 실행

1. VS Code에서 프로젝트 폴더를 엽니다.
2. 확장 탭에서 Live Server(`ritwickdey.LiveServer`)를 설치합니다. [Live Server 확장](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
3. `index.html`을 오른쪽 클릭해 **Open with Live Server**를 선택합니다. Chrome에서 Live Server가 연 로컬 주소로 접속합니다.

## 반응형 및 스크롤 기준

| 항목 | 기준 |
| --- | --- |
| 화면 배치 | `768px`부터 태블릿, `1024px`부터 데스크톱 |
| 헤더 배경 변경 | 스크롤 `60px` 이상 |
| 상단 이동 버튼 표시 | 스크롤 `300px` 이상 |
| 스크롤 등장 효과 | `IntersectionObserver`의 `threshold` 값 `0.2` |

## 배포 및 스크린샷

GitHub Pages 배포는 `main` 브랜치의 루트(`/(root)`)를 기준으로 진행합니다. 배포 후 실제 접속 주소를 이곳에 추가합니다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

배포된 사이트의 화면을 아래 경로에 저장합니다.

| 화면 | 저장 경로 |
| --- | --- |
| 데스크톱 | `images/screenshots/desktop.png` |
| 모바일 | `images/screenshots/mobile.png` |
| 다크 모드 | `images/screenshots/dark-mode.png` |
