'use strict';

const githubUsername = 'haru2014';
const themeStorageKey = 'portfolio-theme';
const root = document.documentElement;
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('#menu-toggle');
const menu = document.querySelector('#site-menu');
const themeButton = document.querySelector('#theme-toggle');
const themeLabel = document.querySelector('#theme-label');
const topButton = document.querySelector('#scroll-top');
const projectList = document.querySelector('#project-list');
const projectFilters = document.querySelector('#project-filters');
const projectStatus = document.querySelector('#projects-status');
const retryButton = document.querySelector('#projects-retry');
const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#contact-status');
const formFields = Array.from(form.querySelectorAll('input, textarea'));
const desktopNavigation = window.matchMedia('(min-width: 768px)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const readTheme = () => {
  try {
    return localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
};

// 이벤트가 현재 값을 갱신하고, 렌더링 함수는 이 상태를 읽어 화면을 맞춘다.
// 입력한 문자열은 폼 요소에 두고, 검증에 필요한 판단 값은 state.form에 모은다.
const state = {
  theme: readTheme(),
  menuOpen: false,
  projects: { status: 'idle', items: [], error: '', selectedLanguage: 'all' },
  form: { submitted: false, touched: new Set(), errors: {}, success: false },
};

const renderTheme = () => {
  const isDark = state.theme === 'dark';
  root.dataset.theme = state.theme;
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeButton.setAttribute('aria-label', isDark ? '라이트 모드 켜기' : '다크 모드 켜기');
  themeLabel.textContent = isDark ? '라이트 모드' : '다크 모드';
  document.querySelector('#theme-color').content = isDark ? '#162536' : '#f6f8fb';
};

const renderMenu = () => {
  menu.classList.toggle('active', state.menuOpen);
  menuButton.setAttribute('aria-expanded', String(state.menuOpen));
  menuButton.setAttribute('aria-label', state.menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  state.menuOpen = false;
  renderMenu();
};

const updateScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY >= 60);
  topButton.hidden = window.scrollY < 300;
};

const setupReveals = () => {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.remove('reveal-pending');
      target.classList.add('reveal-visible');
      observer.unobserve(target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-reveal]').forEach(element => {
    element.classList.add('reveal-pending');
    observer.observe(element);
  });
};

// 외부 문자열은 텍스트로 이스케이프한 뒤 카드 마크업에 넣는다.
const escapedText = document.createElement('span');
const escapeHtml = value => {
  escapedText.textContent = String(value);
  return escapedText.innerHTML;
};

const projectLanguage = repository => repository.language || '언어 미지정';

const renderProjectFilters = () => {
  const { status, items, selectedLanguage } = state.projects;
  projectFilters.hidden = status !== 'success' || items.length === 0;
  if (projectFilters.hidden) {
    projectFilters.replaceChildren();
    return;
  }

  // 목록을 새로 받았을 때 버튼을 만들고, 선택 시에는 기존 버튼과 포커스를 유지한다.
  if (projectFilters.childElementCount === 0) {
    const languages = Array.from(new Set(items.map(projectLanguage)));
    languages.sort((first, second) => first.localeCompare(second, 'ko'));
    languages.unshift('all');
    const buttons = document.createDocumentFragment();
    languages.forEach(language => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'project-filter';
      button.dataset.language = language;
      button.textContent = language === 'all' ? '전체' : language;
      buttons.append(button);
    });
    projectFilters.append(buttons);
  }

  projectFilters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.language === selectedLanguage));
  });
};

const renderProjects = () => {
  const { status, items, error, selectedLanguage } = state.projects;
  const visibleItems = items.filter(repository =>
    selectedLanguage === 'all' || projectLanguage(repository) === selectedLanguage
  );
  const isLoading = status === 'loading';
  renderProjectFilters();
  projectStatus.classList.toggle('is-loading', isLoading);
  projectList.setAttribute('aria-busy', String(isLoading));
  projectList.hidden = status !== 'success';
  retryButton.hidden = status !== 'error';
  retryButton.disabled = isLoading;

  if (status === 'loading') {
    projectStatus.textContent = '프로젝트를 불러오는 중…';
  } else if (status === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
  } else if (status === 'error') {
    projectStatus.textContent = error;
  } else if (status === 'success') {
    projectStatus.textContent = selectedLanguage === 'all'
      ? `공개 저장소 ${items.length}개`
      : `전체 ${items.length}개 중 ${selectedLanguage} 저장소 ${visibleItems.length}개`;
    if (visibleItems.length === 0) projectStatus.textContent = '선택한 언어의 프로젝트가 없습니다.';
  }

  if (status !== 'success') {
    projectList.innerHTML = '';
    return;
  }

  projectList.innerHTML = visibleItems.map(repository => {
    const { name, description, language, stargazers_count: stars } = repository;
    const link = `https://github.com/${githubUsername}/${encodeURIComponent(name)}`;
    const starCount = Number.isFinite(stars) ? stars : 0;
    return `
      <article class="project-card">
        <h4>${escapeHtml(name)}</h4>
        <p class="project-card-description">${escapeHtml(description || '저장소 설명이 아직 등록되지 않았습니다.')}</p>
        <div class="project-meta">
          <span class="project-language">${escapeHtml(language || '언어 미지정')}</span>
          <span><span aria-hidden="true">☆</span> 별 ${starCount.toLocaleString('ko-KR')}개</span>
        </div>
        <a class="text-link" href="${link}" target="_blank" rel="noopener noreferrer">저장소 보기 <span aria-hidden="true">↗</span><span class="sr-only"> · ${escapeHtml(name)} (새 창)</span></a>
      </article>`;
  }).join('');
};

const nextPageUrl = linkHeader => {
  if (!linkHeader) return null;
  const next = linkHeader.split(',').find(link => link.includes('rel="next"'));
  return next ? next.match(/<([^>]+)>/)[1] : null;
};

const loadProjects = async () => {
  if (state.projects.status === 'loading') return;
  state.projects = { status: 'loading', items: [], error: '', selectedLanguage: 'all' };
  renderProjects();
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);

  try {
    let url = `https://api.github.com/users/${githubUsername}/repos?sort=updated&direction=desc&per_page=100`;
    const items = [];
    while (url) {
      const response = await fetch(url, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller.signal,
      });
      if (response.status === 403 || response.status === 429) {
        throw new Error('프로젝트를 불러올 수 없습니다. GitHub 요청이 제한되어 잠시 후 다시 시도해 주세요.');
      }
      if (!response.ok) throw new Error('프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.');
      const page = await response.json();
      if (!Array.isArray(page) || page.some(item => !item || typeof item.name !== 'string')) {
        throw new Error('프로젝트를 불러올 수 없습니다. 응답 형식을 확인해 주세요.');
      }
      items.push(...page);
      url = nextPageUrl(response.headers.get('link'));
    }
    state.projects = {
      status: items.length ? 'success' : 'empty', items, error: '', selectedLanguage: 'all',
    };
  } catch (error) {
    const message = error.name === 'AbortError'
      ? '프로젝트를 불러올 수 없습니다. 응답이 지연되어 다시 시도해 주세요.'
      : '프로젝트를 불러올 수 없습니다. 연결을 확인한 후 다시 시도해 주세요.';
    state.projects = {
      status: 'error', items: [], selectedLanguage: 'all',
      error: error.message.startsWith('프로젝트를') ? error.message : message,
    };
  } finally {
    window.clearTimeout(timeout);
    renderProjects();
  }
};

const fieldError = field => {
  if (!field.value.trim()) {
    const messages = { name: '이름을 입력해 주세요.', email: '이메일을 입력해 주세요.', message: '메시지를 입력해 주세요.' };
    return messages[field.name];
  }
  if (field.name === 'email' && field.validity.typeMismatch) return '올바른 이메일 주소를 입력해 주세요.';
  return '';
};

const renderForm = () => {
  formFields.forEach(field => {
    const error = state.form.errors[field.name] || '';
    const message = document.querySelector(`#${field.id}-error`);
    field.setAttribute('aria-invalid', String(Boolean(error)));
    message.textContent = error;
    message.hidden = !error;
  });
  formStatus.textContent = state.form.success
    ? '입력 확인이 완료되었습니다. 실제 문의는 이메일 또는 전화로 보내주세요.'
    : '';
};

formFields.forEach(field => {
  field.addEventListener('blur', () => {
    state.form.touched.add(field.name);
    state.form.errors[field.name] = fieldError(field);
    renderForm();
  });
  field.addEventListener('input', () => {
    state.form.success = false;
    if (state.form.submitted || state.form.touched.has(field.name)) {
      state.form.errors[field.name] = fieldError(field);
    }
    renderForm();
  });
});

form.addEventListener('submit', event => {
  event.preventDefault();
  state.form.submitted = true;
  formFields.forEach(field => {
    state.form.errors[field.name] = fieldError(field);
  });
  const firstInvalid = formFields.find(field => state.form.errors[field.name]);
  state.form.success = !firstInvalid;
  renderForm();
  if (firstInvalid) firstInvalid.focus();
});

themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'light' ? 'dark' : 'light';
  renderTheme();
  try {
    localStorage.setItem(themeStorageKey, state.theme);
  } catch {
    // 저장소 접근이 제한된 환경에서도 현재 페이지의 테마 전환은 동작한다.
  }
});

menuButton.addEventListener('click', () => {
  state.menuOpen = !state.menuOpen;
  renderMenu();
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.querySelector('.site-brand').addEventListener('click', closeMenu);
document.addEventListener('click', event => {
  if (state.menuOpen && !event.target.closest('.site-nav')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && state.menuOpen) {
    closeMenu();
    menuButton.focus();
  }
});
desktopNavigation.addEventListener('change', closeMenu);
window.addEventListener('scroll', updateScroll, { passive: true });
topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
});
retryButton.addEventListener('click', loadProjects);
// 부모에 한 번 등록하는 이벤트 위임으로 나중에 생성한 필터 버튼도 처리한다.
projectFilters.addEventListener('click', event => {
  const button = event.target.closest('button[data-language]');
  if (!button || !projectFilters.contains(button)) return;
  state.projects.selectedLanguage = button.dataset.language;
  renderProjects();
});

renderTheme();
renderMenu();
renderForm();
updateScroll();
root.classList.add('js-ready');
themeButton.hidden = false;
menuButton.hidden = false;
form.noValidate = true;
form.querySelector('button[type="submit"]').disabled = false;
document.querySelector('#copyright-year').textContent = new Date().getFullYear();
setupReveals();
loadProjects();
