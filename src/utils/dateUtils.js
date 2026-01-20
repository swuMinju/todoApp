// 로컬 날짜를 YYYY-MM-DD 형식으로 반환
const formatLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// 오늘 날짜를 YYYY-MM-DD 형식으로 반환
export const getTodayDate = () => {
  const today = new Date();
  return formatLocalDate(today);
};

// 이번 주의 시작일(월요일)과 끝일(일요일) 반환
export const getThisWeekRange = () => {
  const today = new Date();
  const dayOfWeek = today.getDay();
  
  // 0 = 일요일, 1 = 월요일
  const diff = today.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
  const monday = new Date(today);
  monday.setDate(diff);
  
  const sunday = new Date(monday);
  sunday.setDate(monday.getDate() + 6);
  
  return {
    start: formatLocalDate(monday),
    end: formatLocalDate(sunday)
  };
};

// 날짜 문자열을 Date 객체로 변환
export const parseDate = (dateStr) => {
  return new Date(dateStr + 'T00:00:00');
};

// 날짜가 오늘인지 확인
export const isToday = (dateStr) => {
  if (!dateStr) return false;
  return dateStr === getTodayDate();
};

// 날짜가 이번주인지 확인
export const isThisWeek = (dateStr) => {
  if (!dateStr) return false;
  const range = getThisWeekRange();
  return dateStr >= range.start && dateStr <= range.end;
};

// 날짜 비교 (dateStr < today)
export const isPast = (dateStr) => {
  if (!dateStr) return false;
  return dateStr < getTodayDate();
};

// 할일의 카테고리를 반환
export const getTodoCategory = (dateStr) => {
  if (!dateStr) return 'later'; // 날짜 미지정
  
  const today = getTodayDate();
  
  if (dateStr === today) {
    return 'today';
  }
  
  const range = getThisWeekRange();
  if (dateStr >= range.start && dateStr <= range.end) {
    return 'thisWeek';
  }
  
  return 'later';
};

// 시간 문자열이 임박했는지 확인 (1시간 이내)
export const isUrgent = (dateStr, timeStr) => {
  if (!dateStr || !timeStr) return false;
  
  const now = new Date();
  const todoDateTime = new Date(`${dateStr}T${timeStr}:00`);
  const diff = todoDateTime.getTime() - now.getTime();
  
  // 1시간 이내 또는 이미 지난 경우
  return diff <= 60 * 60 * 1000 && diff >= 0;
};

// 날짜와 시간을 읽기 좋은 형식으로 포맷
export const formatDateTime = (dateStr, timeStr) => {
  if (!dateStr) return '날짜 미지정';
  
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayOfWeek = ['일', '월', '화', '수', '목', '금', '토'][date.getDay()];
  
  let result = `${month}월 ${day}일(${dayOfWeek})`;
  if (timeStr) {
    result += ` ${timeStr}`;
  }
  
  return result;
};

// 내일 날짜를 YYYY-MM-DD 형식으로 반환
export const getTomorrowDate = () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return formatLocalDate(tomorrow);
};
