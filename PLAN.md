# A01 포트폴리오 미션 수행 계획

[미션 개요](a01_미션_개요.txt)를 기준으로 순수 HTML, CSS, JavaScript로 반응형 자기소개 사이트를 만들고 GitHub Pages에 배포한다. 각 기능은 **이벤트 → 상태 변경 → 화면 업데이트**가 코드에서 드러나도록 작성한다. 현재 폴더 `a01_261219`를 로컬 Git 저장소 루트로 사용한다.

## 수행 결과

- [x] 조현정의 강의 경력, 학회 활동, 공저, 사진과 명함을 반영한 시맨틱 페이지
- [x] 네이비·블루·밝은 회색을 사용한 모바일 우선 레이아웃과 다크 모드
- [x] 모바일 메뉴, 부드러운 이동, 스크롤 효과, 상단 이동과 테마 저장
- [x] GitHub 공개 저장소의 로딩·성공·빈 목록·오류 및 재시도
- [x] `filter → map`으로 구현한 전체·언어별·언어 미지정 프로젝트 필터
- [x] 이름·이메일·메시지의 필드별 검증과 입력 확인 안내
- [x] GitHub Pages 배포, 공개 주소 검증, README와 화면 캡처 3장
- [x] 이벤트 위임·상태 중앙화·모바일 퍼스트 성능 근거와 API 상태별 캡처 보강

Chrome에서 `375`, `767`, `768`, `1023`, `1024`, `1440px` 레이아웃과 주요 동작을 확인했다. 실제 API에서 공개 저장소 17개를 불러왔고, 테스트 응답으로 지연·빈 목록·403·네트워크 오류·재시도·페이지네이션을 확인했다. 배포된 HTML·CSS·JavaScript가 작업본과 일치하며, 공개 주소에서도 메뉴·테마 저장·폼 검증·이미지 로드를 확인했다. [완성된 포트폴리오](https://haru2014.github.io/a01_261219/)

추가 검증에서는 언어 필터의 결과 수와 `aria-pressed`, Enter 선택, 포커스 유지, 추가 API 요청 없이 재렌더링되는 것을 확인했다. 공개 API가 공유 IP의 요청 한도에 도달한 동안에는 실제 403 오류 화면을 확인하고, 정상 목록 검증에는 GitHub에서 읽은 실제 공개 저장소 자료를 사용했다. README의 로딩·빈 목록·오류 화면은 개발 검증 응답으로 재현한 캡처다.

## 구현 전 준비

| 항목 | 확인한 상태와 필요한 작업 |
| --- | --- |
| Git과 GitHub | 로컬 `main`이 `origin/main`을 추적하고 원격 주소는 `haru2014/a01_261219`로 설정되어 있다. |
| 개발 도구 | VS Code와 Chrome 설치를 확인하고 Live Server(`ritwickdey.LiveServer`)를 설치했다. `index.html`을 Live Server로 열어 로컬에서 실행한다. [Live Server 확장](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) |
| GitHub 프로젝트 | `haru2014`를 Projects API 요청과 Footer 프로필 링크에 사용한다. 실제 공개 저장소 목록으로 동작을 확인했다. [GitHub 사용자 저장소 API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) |
| 배포 권한 | 공개 저장소의 Pages 관리 권한을 확인하고 `main` 브랜치의 루트로 배포했다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) |

화면에 넣을 자료는 아래 항목을 준비한다. 화면 골격은 임시 문구와 이미지로 시작하고 공개 전에 실제 자료로 교체할 수 있다.

- **이름과 소개**에 표시 이름 또는 닉네임, Hero 한 줄 소개, About에 넣을 관심 분야나 작업 경험을 준비한다. 소개는 키워드로 시작해도 된다.
- **기술 목록**에는 실제 사용하거나 학습한 기술을 적는다.
- **프로필 이미지**는 공개할 수 있는 사진이나 아바타 한 장을 고른다.
- **소셜 링크**는 GitHub 프로필을 기본으로 쓰고, 블로그나 LinkedIn은 공개할 링크가 있으면 추가한다.

## 화면 구성

| 영역 | 내용과 동작 |
| --- | --- |
| Header | 스크롤 중에도 상단에 유지한다. 왼쪽에 이름 또는 로고, 오른쪽에 섹션 링크와 테마 버튼을 배치한다. 모바일에서는 링크를 햄버거 메뉴로 연다. |
| Hero | 이름과 한 줄 소개를 표시한다. 두 CTA는 Projects와 Contact로 이동한다. |
| About | 프로필 이미지와 소개를 배치한다. 이미지에는 내용을 설명하는 `alt`를 작성한다. |
| Skills | 실제 사용하는 기술을 목록으로 보여준다. |
| Projects | GitHub 공개 저장소를 카드로 표시한다. 카드에 저장소 이름, 설명, 언어, 별 수, 저장소 링크를 담는다. |
| Contact | 이름, 이메일, 메시지를 입력받고 각 필드 근처에 검증 결과를 표시한다. |
| Footer | 저작권과 공개할 소셜 링크를 표시한다. |

## 목표 파일 구조

```text
a01_261219/
├── a01_미션_개요.txt
├── PLAN.md
├── README.md
├── index.html
├── css/
│   └── style.css
├── js/
│   └── main.js
└── images/
    ├── 프로필 이미지
    └── screenshots/
        ├── desktop.png
        ├── mobile.png
        └── dark-mode.png
```

`index.html`에 스타일시트, `defer` 스크립트, 이미지 경로를 `./css/`, `./js/`, `./images/` 형태로 연결한다. 이렇게 하면 Live Server의 로컬 주소와 GitHub Pages의 저장소 하위 경로에서 같은 파일을 사용할 수 있다.

## 작업 순서와 커밋 단위

| 순서 | 작업과 완료 기준 | 커밋 메시지 예시 |
| --- | --- | --- |
| 1. 시작 | 로컬 Git과 GitHub 연결을 확인했다. VS Code에 Live Server 개발 환경을 준비한다. | `docs: add mission brief and plan` |
| 2. HTML 골격 | `header`, `nav`, `main`, `section`, `article`, `footer`로 구조를 잡는다. 섹션 앵커, 이미지 `alt`, 폼 `label`의 `for`와 입력 `id` 연결을 확인한다. | `feat: build semantic portfolio markup` |
| 3. 반응형 CSS | `:root`에 색상·폰트·간격 변수를 두고 `[data-theme="dark"]`에서 테마 색을 재정의한다. 모바일을 기본으로 `768px`, `1024px`에서 배치를 조정한다. 네비게이션에는 Flexbox, Projects에는 `auto-fit`과 `minmax()`를 적용한 Grid를 사용한다. 버튼·카드의 호버 전환 효과와 카드 그림자를 적용한다. | `feat: style responsive portfolio layout` |
| 4. 화면 상호작용 | 햄버거, 앵커 이동, 헤더 스타일 변경, 상단 이동, 테마 저장, 스크롤 애니메이션을 동작시킨다. | `feat: add theme, menu and scroll interactions` |
| 5. API 연동 | 공개 저장소 요청을 연결하고 로딩·성공·빈 목록·오류 상태와 재시도를 확인한다. | `feat: render GitHub repositories and request states` |
| 6. 폼 검증 | 입력 중 오류가 갱신되고 유효한 제출에 성공 메시지가 표시되게 한다. | `feat: validate contact form` |
| 7. 배포와 제출 | GitHub Pages에서 동작을 검증하고 README와 화면 캡처를 마무리한다. | `docs: add deployment URL and screenshots` |

## JavaScript 동작 설계

`querySelector`와 `querySelectorAll`로 요소를 찾고 `addEventListener`로 `click`, `scroll`, `input`, `submit`을 연결한다. 변수는 `const`와 `let`을 사용한다. 링크 이벤트 등록에는 `forEach`, 카드 생성에는 화살표 함수와 구조분해 할당을 사용한다. 스타일은 CSS와 `classList`로 제어한다.

| 동작 | 상태와 화면 반영 |
| --- | --- |
| 모바일 메뉴 | 버튼 클릭 시 `classList.toggle('active')`로 메뉴를 열고 닫으며 `aria-expanded`를 맞춘다. 섹션 링크를 선택하면 메뉴를 닫고 해당 앵커로 부드럽게 이동한다. `scroll-margin-top`으로 헤더 높이만큼 여백을 둔다. |
| 스크롤 | `scrollY`가 `60px` 이상이면 헤더 배경을 바꾸고, `300px` 이상이면 상단 이동 버튼을 표시한다. 버튼을 누르면 맨 위로 이동한다. |
| 스크롤 등장 | 섹션 제목이나 짧은 콘텐츠 블록에 `IntersectionObserver`를 적용한다. 관찰 대상이 `threshold: 0.2`에 도달하면 등장 클래스를 추가한다. |
| 테마 | 토글 클릭 → `light` 또는 `dark` 상태 전환 → `data-theme` 변경 및 `localStorage` 저장. 페이지 초기화 때 저장된 테마를 적용한다. 첫 방문의 기본은 라이트 모드로 잡는다. |
| Projects | 초기화 또는 재시도 → 요청 상태 변경 → 상태에 맞는 안내 문구나 카드 목록 렌더링. |
| 문의 폼 | `input`과 `submit`에서 필수값과 이메일 형식을 검사한다. 공백만 입력한 필드는 빈 값으로 처리하고 오류를 해당 필드 옆에 표시한다. 제출은 `event.preventDefault()`로 처리하며 검증을 통과하면 ‘입력 확인이 완료되었습니다’를 표시한다. |

### Projects 요청과 상태

`GET https://api.github.com/users/{github-id}/repos`를 인증 없이 `fetch`와 `async/await`로 호출한다. `response.ok`를 검사하고 `try/catch`로 네트워크 오류와 HTTP 실패를 처리한다. `map`과 템플릿 리터럴로 카드 마크업을 구성하고 `innerHTML`로 삽입한다. API가 반환한 이름·설명 등의 문자열은 `textContent`로 넣고, 링크는 확인한 GitHub URL을 `href`에 연결한다. [GitHub 사용자 저장소 API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user)

| 상태 | 화면 |
| --- | --- |
| 로딩 | 요청이 끝날 때까지 ‘프로젝트를 불러오는 중…’ 표시 |
| 성공 | 반환된 저장소를 카드 목록으로 표시 |
| 빈 목록 | 성공 응답이 `[]`이면 ‘표시할 프로젝트가 없습니다’ 표시 |
| 오류 | 네트워크 오류나 실패 응답이면 ‘프로젝트를 불러올 수 없습니다’와 ‘다시 시도’ 버튼 표시 |

인증 없는 요청은 IP당 시간당 60회가 기본 한도다. `403`과 `429`도 오류 화면으로 연결하고, 재시도는 사용자가 버튼을 눌렀을 때 실행한다. [GitHub REST API 요청 한도](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)

## 검증과 제출

1. **화면과 상호작용**을 최신 Chrome에서 확인한다. `375px`, `768px`, `1024px`, `1440px`와 각 브레이크포인트 직전에서 메뉴와 카드 폭을 확인한다. 모바일 메뉴 선택 후 닫힘, 테마 전환 후 새로고침, `59/60px`과 `299/300px`에서 상태 변화, 앵커와 상단 이동을 확인한다.
2. **API**는 본인 계정의 성공 응답과 테스트 응답으로 검증한다. 요청 지연 중 로딩 안내, `[]`일 때 빈 목록, `403` 또는 오프라인 상태에서 오류 안내, 정상 연결로 복구한 뒤 재시도를 확인한다.
3. **폼**은 전체 빈 값, 공백만 입력, 잘못된 이메일, 수정 후 정상 제출 순으로 확인한다. 오류는 해당 필드에 표시되고, 정상 제출 시 페이지 이동 없이 성공 문구가 나타나야 한다.
4. **배포**는 구현 내용을 커밋하여 연결된 `origin/main`으로 `git push`한 뒤 진행한다. GitHub의 **Settings → Pages → Deploy from a branch**에서 `main`과 `/(root)`를 선택한다. 배포 주소에서 이미지, CSS, JS가 로드되는지와 주요 기능을 다시 확인한다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
5. **제출**은 GitHub 저장소 URL, 실제 Pages URL, 데스크톱·모바일·다크 모드 캡처 3장으로 마무리한다. `README.md`에 프로젝트 설명, 사용 기술, 로컬 실행 방법, 배포 링크, 스크린샷, 스크롤 기준값 `60px`·`300px`와 `threshold: 0.2`를 기록한다. 시맨틱 태그와 Flexbox·Grid 선택 이유, 테마·API·폼에서 이벤트가 화면까지 이어지는 흐름을 짧게 설명한다.

선택 보너스 중 언어별 프로젝트 필터(`filter`)를 구현했다. Hero 타이핑 효과, 시스템 테마 감지, 실제 폼 전송은 추가 학습 후보로 둔다.
