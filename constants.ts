
import { Category, Task, ShopItem } from './types';

export const INITIAL_TASKS: Task[] = [];

// 연령별/과목별 고정 추천 데이터 (10세 ~ 19세)
export const AGE_SPECIFIC_RECOMMENDATIONS: Record<number, Record<string, string[]>> = {
  // 10~12세 (초등 고학년)
  10: {
    '국어': ['초등 필수 어휘 20개 받아쓰기', '동화책 읽고 줄거리 3줄 요약', '오늘의 일기 창의적으로 쓰기'],
    '수학': ['세 자리 수 곱셈 20문제 풀기', '도형의 넓이 공식 복습하기', '연산 게임 10분 플레이'],
    '영어': ['기초 영단어 10개 암기', '영어 동요 한 곡 따라 부르기', '알파벳 파닉스 복습'],
    '과학': ['우리 주변의 식물 관찰기 작성', '자석의 성질 실험 보고서', '별자리 지도 그려보기'],
    '사회': ['우리 동네 지도 그리기', '전통 시장 조사하기', '공공기관의 역할 알아보기']
  },
  11: {
    '국어': ['맞춤법 퀴즈 10문제', '짧은 시 한 편 외우기', '기사 읽고 생각 기록하기'],
    '수학': ['분수의 덧셈과 뺄셈 15문제', '입체 도형 전개도 그려보기', '약수와 배수 개념 정리'],
    '영어': ['교과서 핵심 문장 5개 외우기', '영어 동화 한 페이지 낭독', '그림 보고 영어로 설명하기'],
    '과학': ['물질의 상태 변화 실험', '태양계 행성 특징 정리', '온도계 사용법 익히기'],
    '사회': ['우리나라의 지형 특징 공부', '독도에 대해 알아보기', '인권의 중요성 토론 준비']
  },
  12: {
    '국어': ['설명문 쓰는 법 익히기', '사자성어 5개 유래 공부', '독서 감상문 작성'],
    '수학': ['비와 비율 기초 문제 풀기', '원주의 길이 계산 연습', '비례식의 성질 정리'],
    '영어': ['기초 영문법(명사/동사) 정리', '짧은 영어 일기 쓰기', '영단어 끝말잇기 10회'],
    '과학': ['전기의 작용 원리 이해', '계절이 변하는 이유 공부', '우리 몸의 구조와 기능'],
    '사회': ['우리나라 역사 인물 조사', '민주주의의 기본 원리', '세계 여러 나라의 문화 체험']
  },
  // 13~15세 (중등)
  13: {
    '국어': ['시의 운율과 심상 분석', '교과서 소설 줄거리 정리', '비문학 독해 지문 1개'],
    '수학': ['소인수분해 기초 문제', '정수와 유리수의 계산', '문자와 식 개념 정리'],
    '영어': ['중등 필수 영단어 30개', '5형식 문장 구조 익히기', '짧은 영어 뉴스 듣기'],
    '과학': ['지권의 변화와 판 구조론', '생물의 구성 단계 정리', '빛과 파동의 성질'],
    '사회': ['지리 정보와 위치 파악', '기후 지역별 생활 양식', '자원의 종류와 특징']
  },
  14: {
    '국어': ['설명문의 짜임 분석하기', '객관적/주관적 서술 구분', '토론의 절차와 규칙 익히기'],
    '수학': ['유리수와 순환소수 풀이', '일차부등식 활용 문제', '연립방정식 10문제'],
    '영어': ['현재완료 시제 마스터', '관계대명사 기초 문법', '영어 오디오북 10분 청취'],
    '과학': ['물질의 구성(원소와 원자)', '전기 에너지와 자기력', '식물의 광합성 과정'],
    '사회': ['세계 도시화의 특징', '인권 보장과 헌법', '경제 활동의 의미와 주체']
  },
  15: {
    '국어': ['고전 소설의 특징 이해', '논설문의 논증 방법 분석', '중등 국어 핵심 개념어 정리'],
    '수학': ['제곱근과 실수 개념 정리', '다항식의 곱셈과 인수분해', '이차함수의 그래프 분석'],
    '영어': ['가정법 과거 문장 연습', '수능 입문용 독해 2지문', '중학 영단어 50개 테스트'],
    '과학': ['화학 반응의 법칙 실험', '유전의 기본 원리(멘델)', '운동과 에너지 전환'],
    '사회': ['글로벌 경제의 변화', '정치 과정과 시민 참여', '사회 정의와 불평등 해결']
  },
  // 16~19세 (고등)
  16: {
    '국어': ['현대시 분석 기법 연습', '고전 문법 기초 정리', '모의고사 독해 지문 2개'],
    '수학': ['집합과 명제 논리 문제', '이차방정식과 이차함수 심화', '평면좌표와 직선의 방정식'],
    '영어': ['수능 필수 어휘 50개', '구문 독해(끊어 읽기) 연습', '수능 기출 어휘 예문 정리'],
    '과학': ['통합과학 핵심 개념 정리', '화학 결합의 원리 이해', '생태계와 환경 변화'],
    '사회': ['사회·문화 현상의 탐구', '지속 가능한 발전 목표', '세계의 문화권 구분']
  },
  17: {
    '국어': ['문학 작품 속 상징적 의미', '비문학 인문/사회 지문 분석', '화법과 작문 실전 연습'],
    '수학': ['지수함수와 로그함수 문제', '삼각함수의 그래프와 활용', '수열의 합과 일반항'],
    '영어': ['수능 실전 모의고사 1회', '복합 관계사 절 분석', 'EBS 연계 교재 독해 연습'],
    '과학': ['역학적 시스템과 안전', '유전 물질과 단백질 합성', '지질 시대와 생물 변천'],
    '사회': ['민주 정치의 원리와 발전', '시장 경제와 경제 주체', '국제 관계와 국제 기구']
  },
  18: {
    '국어': ['비문학 과학/기술 고난도 지문', '고전 시가 현대어 풀이', '언어와 매체 핵심 요약'],
    '수학': ['함수의 극한과 연속 심화', '다항함수의 미분법 실전', '도함수의 활용(그래프)'],
    '영어': ['빈칸 추론 고난도 5문제', '글의 순서 및 문장 삽입', '영어 듣기 만점 프로젝트'],
    '과학': ['화학 반응식과 양적 관계', '사람의 유전과 가계도 분석', '지구의 역사와 지질 구조'],
    '사회': ['법치주의와 기본권 보장', '국가와 지방 자치', '평화와 윤리 실천 과제']
  },
  19: {
    '국어': ['수능 국어 전체 모의 테스트', '오답 빈출 유형 최종 점검', 'EBS 파이널 핵심 요약'],
    '수학': ['적분법의 실전 활용 문제', '확률과 통계 심화 총정리', '기하/미적 선택과목 집중'],
    '영어': ['수능 영단어 최종 마무리', '장문 독해 시간 단축 연습', '실전 모의고사 20분 컷'],
    '과학': ['물리/화학/생물 킬러 문항', '과학 탐구 영역 오답 분석', '수능 당일 컨디션 학습'],
    '사회': ['사회 탐구 주제별 총정리', '최신 시사 이슈와 교과 연계', '탐구 영역 시간 배분 전략']
  }
};

// 특정 나이에 대해 과목당 하나씩 랜덤으로 추천 학습 생성
export const getInstantRecommendations = (age: number) => {
  const recommendations = AGE_SPECIFIC_RECOMMENDATIONS[age] || AGE_SPECIFIC_RECOMMENDATIONS[17]; // 기본값 17세
  const subjects = Object.keys(recommendations);
  
  return subjects.map(sub => {
    const tasks = recommendations[sub];
    const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
    return {
      title: randomTask,
      category: sub as Category,
      durationMinutes: age >= 16 ? 60 : age >= 13 ? 45 : 30
    };
  });
};

export const RECOMMENDED_TASKS: Partial<Task>[] = [
  { title: 'EBS 수능특강 핵심 요약', category: Category.KOREAN, durationMinutes: 40 },
  { title: '기초 수학 정석 1장', category: Category.MATH, durationMinutes: 60 },
  { title: '필수 영단어 100선', category: Category.ENGLISH, durationMinutes: 30 },
  { title: '오늘의 뉴스 요약 (사회)', category: Category.SOCIETY, durationMinutes: 20 },
];

export const SHOP_ITEMS: ShopItem[] = [
  // AVATARS (Cuter versions using Lorelei style)
  { id: 'a1', name: '몰랑이 토끼', price: 800, image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Mochi', description: '말랑말랑하고 귀여운 토끼 가디언입니다. 함께 공부하면 기분이 좋아져요!', type: 'AVATAR', owned: true },
  { id: 'a2', name: '똑똑이 곰돌이', price: 1500, image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Bear', description: '안경을 쓴 지적인 곰돌이입니다. 어려운 문제도 척척 풀 수 있게 도와줄게요.', type: 'AVATAR', owned: false },
  { id: 'a3', name: '꿈꾸는 병아리', price: 1200, image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Lily', description: '언제나 긍정적인 에너지를 뿜어내는 아기 병아리 가디언입니다.', type: 'AVATAR', owned: false },
  { id: 'a4', name: '우주 햄찌', price: 2500, image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Cookie', description: '우주 정복이 꿈인 당찬 햄스터입니다. 목표 달성률 100%를 향해!', type: 'AVATAR', owned: false },
  { id: 'a5', name: '딸기 냐옹이', price: 3000, image: 'https://api.dicebear.com/7.x/lorelei/svg?seed=Sugar', description: '상큼한 딸기를 좋아하는 고양이입니다. 상위 1% 가디언들만 소유할 수 있어요.', type: 'AVATAR', owned: false },
  
  // FRAMES
  { id: 'f1', name: '골든 레전드', price: 2000, image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=200&h=200&fit=crop', description: '프로필을 황금빛으로 감싸는 화려한 전설 등급 프레임입니다.', type: 'FRAME', owned: false },
  { id: 'f2', name: '네온 사이버', price: 1200, image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=200&h=200&fit=crop', description: '미래 지향적인 네온 블루 빛이 감도는 사이버틱한 프레임입니다.', type: 'FRAME', owned: false },
  { id: 'f3', name: '자연의 숨결', price: 900, image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=200&h=200&fit=crop', description: '싱그러운 초록 잎사귀가 프로필을 감싸 편안함을 줍니다.', type: 'FRAME', owned: false },

  // BACKGROUNDS
  { id: 'b1', name: '심야 도서관', price: 1500, image: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&h=600&fit=crop', description: '조용한 새벽, 책 냄새 가득한 도서관 배경입니다. 집중력을 높여줍니다.', type: 'BACKGROUND', owned: false },
  { id: 'b2', name: '우주 정거장', price: 2500, image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400&h=600&fit=crop', description: '지구가 내려다보이는 우주 정거장 창가 배경입니다. 시야를 넓혀보세요.', type: 'BACKGROUND', owned: false },
  { id: 'b3', name: '평화로운 숲', price: 1000, image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=600&fit=crop', description: '햇살이 비치는 숲속의 나무 아래 배경입니다. 마음의 안정을 찾으세요.', type: 'BACKGROUND', owned: false },

  // THEMES
  { id: 't1', name: '다크 모드 익스트림', price: 1800, image: 'https://images.unsplash.com/photo-1516259762381-22954d7d3ad2?w=200&h=200&fit=crop', description: '눈의 피로를 최소화하는 완벽한 블랙 테마입니다. 심야 학습에 최적입니다.', type: 'THEME', owned: false },
  { id: 't2', name: '파스텔 핑크', price: 1200, image: 'https://images.unsplash.com/photo-1528459801435-0755a3086530?w=200&h=200&fit=crop', description: '부드럽고 따뜻한 느낌의 핑크빛 테마입니다. 기분 좋게 공부하세요.', type: 'THEME', owned: false },
];

export const CATEGORY_COLORS: Record<string, string> = {
  [Category.KOREAN]: 'bg-red-100 text-red-600 border-red-200',
  [Category.MATH]: 'bg-blue-100 text-blue-600 border-blue-200',
  [Category.ENGLISH]: 'bg-yellow-100 text-yellow-600 border-yellow-200',
  [Category.SCIENCE]: 'bg-purple-100 text-purple-600 border-purple-200',
  [Category.SOCIETY]: 'bg-green-100 text-green-600 border-green-200',
  [Category.ETC]: 'bg-gray-100 text-gray-600 border-gray-200',
};
