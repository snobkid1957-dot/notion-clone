import type { Block, NotionPage } from '@/lib/domain/page'

export type { Block, NotionPage }

/** Template pages cloned into each new user's workspace on sign-up. */
export const templatePages: NotionPage[] = [
  {
    id: 'getting-started',
    title: '시작하기',
    icon: '👋',
    cover: '/covers/getting-started.png',
    favorite: true,
    editedAt: '방금 전',
    blocks: [
      { id: 'b1', type: 'p', text: 'Notion에 오신 것을 환영합니다! 이 페이지에서 기본 사용법을 알아보세요.' },
      { id: 'b2', type: 'h2', text: '기본 사항' },
      { id: 'b3', type: 'todo', text: '아무 곳이나 클릭하고 입력을 시작하세요', checked: true },
      { id: 'b4', type: 'todo', text: '/ 를 입력해 제목, 할 일 목록, 이미지 등 다양한 블록을 추가하세요', checked: false },
      { id: 'b5', type: 'todo', text: '블록 왼쪽의 ⋮⋮ 를 끌어 위치를 옮겨 보세요', checked: false },
      { id: 'b6', type: 'todo', text: '사이드바의 + 를 눌러 새 하위 페이지를 만드세요', checked: false },
      {
        id: 'b7',
        type: 'toggle',
        text: '토글을 클릭하면 내용을 펼칠 수 있어요',
        children: ['토글 안에는 원하는 만큼의 내용을 넣을 수 있습니다.', '긴 문서를 깔끔하게 정리할 때 유용해요.'],
      },
      {
        id: 'b8',
        type: 'callout',
        icon: '💡',
        text: '팁: Ctrl/⌘ + P 를 눌러 워크스페이스 전체에서 페이지를 빠르게 검색할 수 있어요.',
      },
      { id: 'b9', type: 'h2', text: '더 알아보기' },
      { id: 'b10', type: 'page', pageId: 'roadmap' },
      { id: 'b11', type: 'page', pageId: 'meeting-notes' },
      { id: 'b12', type: 'divider' },
      { id: 'b13', type: 'quote', text: '“생각을 정리하는 가장 좋은 방법은 적어 보는 것이다.”' },
    ],
  },
  {
    id: 'weekly-todo',
    title: '주간 할 일',
    icon: '✅',
    favorite: true,
    editedAt: '2시간 전',
    blocks: [
      { id: 'w1', type: 'callout', icon: '📌', text: '이번 주 목표: 디자인 리뷰 완료하고 베타 배포 준비하기' },
      { id: 'w2', type: 'h3', text: '월요일' },
      { id: 'w3', type: 'todo', text: '주간 회의 안건 정리', checked: true },
      { id: 'w4', type: 'todo', text: '디자인 시안 피드백 전달', checked: true },
      { id: 'w5', type: 'h3', text: '화요일' },
      { id: 'w6', type: 'todo', text: 'API 문서 업데이트', checked: false },
      { id: 'w7', type: 'todo', text: '온보딩 플로우 QA', checked: false },
      { id: 'w8', type: 'h3', text: '수요일' },
      { id: 'w9', type: 'todo', text: '베타 테스터 모집 공지 작성', checked: false },
    ],
  },
  {
    id: 'roadmap',
    title: '프로젝트 로드맵',
    icon: '🗺️',
    cover: '/covers/roadmap.png',
    editedAt: '어제',
    blocks: [
      { id: 'r1', type: 'p', text: '2027년 상반기 제품 로드맵입니다. 분기별 주요 목표와 담당자를 확인하세요.' },
      {
        id: 'r2',
        type: 'table',
        columns: ['이름', '상태', '담당자', '마감일'],
        rows: [
          ['검색 기능 개선', '진행 중', '김민준', '2027년 1월 15일'],
          ['모바일 앱 리디자인', '시작 전', '이서연', '2027년 2월 3일'],
          ['팀 권한 관리', '완료', '박지호', '2026년 12월 20일'],
          ['다크 모드', '진행 중', '최유나', '2027년 1월 28일'],
        ],
      },
      { id: 'r3', type: 'h2', text: '하위 페이지' },
      { id: 'r4', type: 'page', pageId: 'design-system' },
      { id: 'r5', type: 'page', pageId: 'launch-checklist' },
    ],
  },
  {
    id: 'design-system',
    title: '디자인 시스템',
    icon: '🎨',
    parentId: 'roadmap',
    editedAt: '3일 전',
    blocks: [
      { id: 'd1', type: 'h1', text: '원칙' },
      { id: 'd2', type: 'bullet', text: '명확함: 모든 요소는 한 가지 역할만 합니다.' },
      { id: 'd3', type: 'bullet', text: '일관성: 같은 패턴은 같은 방식으로 동작합니다.' },
      { id: 'd4', type: 'bullet', text: '여백: 콘텐츠가 숨 쉴 공간을 줍니다.' },
      { id: 'd5', type: 'h1', text: '색상 토큰' },
      {
        id: 'd6',
        type: 'code',
        lang: 'CSS',
        text: ':root {\n  --text-default: #37352f;\n  --bg-sidebar: #f8f8f7;\n  --accent-blue: #2383e2;\n}',
      },
    ],
  },
  {
    id: 'launch-checklist',
    title: '출시 체크리스트',
    icon: '🚀',
    parentId: 'roadmap',
    editedAt: '1주 전',
    blocks: [
      { id: 'l1', type: 'number', text: '최종 QA 및 버그 수정' },
      { id: 'l2', type: 'number', text: '릴리스 노트 작성' },
      { id: 'l3', type: 'number', text: '마케팅 페이지 업데이트' },
      { id: 'l4', type: 'number', text: '공지 메일 발송' },
    ],
  },
  {
    id: 'meeting-notes',
    title: '회의록',
    icon: '📝',
    editedAt: '12월 22일',
    blocks: [
      { id: 'm1', type: 'h2', text: '12월 22일 주간 싱크' },
      { id: 'm2', type: 'p', text: '참석자: 김민준, 이서연, 박지호, 최유나' },
      { id: 'm3', type: 'h3', text: '논의 사항' },
      { id: 'm4', type: 'bullet', text: '연말 배포 일정은 1월 둘째 주로 확정' },
      { id: 'm5', type: 'bullet', text: '검색 성능 개선 결과 공유 — 평균 응답 시간 40% 단축' },
      { id: 'm6', type: 'h3', text: '액션 아이템' },
      { id: 'm7', type: 'todo', text: '배포 공지 초안 작성 (이서연)', checked: false },
      { id: 'm8', type: 'todo', text: '성능 대시보드 공유 (박지호)', checked: true },
    ],
  },
  {
    id: 'reading-list',
    title: '독서 목록',
    icon: '📚',
    editedAt: '12월 10일',
    blocks: [
      { id: 'rl1', type: 'quote', text: '올해 읽고 싶은 책들을 모아 두는 곳' },
      { id: 'rl2', type: 'todo', text: '사피엔스 — 유발 하라리', checked: true },
      { id: 'rl3', type: 'todo', text: '아주 작은 습관의 힘 — 제임스 클리어', checked: false },
      { id: 'rl4', type: 'todo', text: '디자인의 디자인 — 하라 켄야', checked: false },
    ],
  },
]

/** @deprecated Runtime data lives in the database; kept for backward compatibility in dev tools only. */
export const pages = templatePages
