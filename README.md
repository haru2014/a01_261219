# 조현정 자기소개 포트폴리오

동물응용과학 전공 박사 조현정의 강의 경력, 학회 활동, 공저와 반려동물 연구 서비스 HARU 설립 준비를 소개합니다. 순수 HTML, CSS, JavaScript로 반응형 포트폴리오를 완성하는 A01 미션입니다.

[배포 사이트](https://haru2014.github.io/a01_261219/) · [GitHub 저장소](https://github.com/haru2014/a01_261219) · [미션 개요](a01_미션_개요.txt) · [수행 계획](PLAN.md)

## 주요 기능

- Hero, About, Skills, Projects, Contact, Footer를 시맨틱 태그로 구성했습니다.
- 모바일 메뉴, 부드러운 섹션 이동, 스크롤 등장 효과와 상단 이동 버튼을 제공합니다.
- 다크 모드 선택을 `localStorage`에 저장해 새로고침 후에도 유지합니다.
- GitHub 공개 저장소를 최신 업데이트순으로 불러옵니다. 로딩·성공·빈 목록·오류와 재시도 화면을 제공합니다.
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
README.md
PLAN.md
```

## 이벤트와 상태

| 기능 | 이벤트와 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 테마 | 버튼 클릭으로 `state.theme` 변경 | `data-theme`, 버튼 이름과 저장된 테마 갱신 |
| 모바일 메뉴 | 클릭·Escape·화면 크기 변경으로 `state.menuOpen` 변경 | `active` 클래스와 `aria-expanded` 갱신 |
| GitHub 목록 | 비동기 요청으로 `state.projects` 변경 | 상태 안내, 프로젝트 카드, 재시도 버튼 갱신 |
| 문의 폼 | 입력·포커스 이동·제출로 `state.form` 변경 | 필드 오류, `aria-invalid`, 성공 안내 갱신 |

`querySelector`와 `querySelectorAll`로 요소를 찾고 `addEventListener`로 이벤트를 등록합니다. 저장소 객체는 구조분해 할당으로 읽고, `map`과 템플릿 리터럴로 카드 마크업을 생성합니다. 외부 문자열은 `textContent`로 이스케이프한 뒤 `innerHTML`에 넣습니다. `forEach`는 이벤트 등록과 필드 오류 갱신에 사용합니다.

`header`와 `nav`는 사이트 탐색, `main`과 `section`은 주제별 콘텐츠, `article`은 독립적인 경력 및 프로젝트 카드, `footer`는 저작권과 소셜 링크를 표현합니다. Flexbox는 한 방향의 정렬에, Grid는 행과 열이 함께 있는 카드 배치에 사용했습니다.

## GitHub API

`GET /users/haru2014/repos?sort=updated&direction=desc&per_page=100`을 인증 없이 호출합니다. 추가 페이지가 있으면 응답의 `Link` 헤더를 따라 불러옵니다. 요청 시간은 12초로 제한하며 네트워크 실패와 HTTP 오류는 `try/catch`로 처리합니다. [GitHub 사용자 저장소 API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)

| 상태 | 화면 |
| --- | --- |
| 로딩 | 스피너와 ‘프로젝트를 불러오는 중…’ |
| 성공 | 저장소명, 설명, 언어, 별 수와 GitHub 링크 |
| 빈 목록 | ‘표시할 프로젝트가 없습니다.’ |
| 오류 | 원인 안내와 ‘다시 시도’ 버튼 |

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
