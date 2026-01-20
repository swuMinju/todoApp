// 파스텔 톤 색상
export const FOLDER_COLORS = {
  work: '#FFD6D6',      // 연한 핑크 - 업무
  personal: '#D6E5FF',  // 연한 블루 - 개인
  study: '#D6FFD9',     // 연한 그린 - 공부
  hobby: '#FFE5D6',     // 연한 오렌지
  other: '#F0D6FF'      // 연한 보라
};

// 기본 폴더 목록
export const DEFAULT_FOLDERS = [
  { id: 'work', name: '업무', color: FOLDER_COLORS.work },
  { id: 'personal', name: '개인', color: FOLDER_COLORS.personal },
  { id: 'study', name: '공부', color: FOLDER_COLORS.study }
];

// 카테고리
export const CATEGORIES = {
  TODAY: 'today',
  THIS_WEEK: 'thisWeek',
  LATER: 'later'
};

export const CATEGORY_LABELS = {
  [CATEGORIES.TODAY]: '오늘',
  [CATEGORIES.THIS_WEEK]: '이번주',
  [CATEGORIES.LATER]: '나중에'
};
