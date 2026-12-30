// 제로에너지 하우스 STEAM 게임 — 공통 설정 파일 (학생 화면 & 교사 화면 공용)
window.ZEH_CONFIG = {
  // 1. 교사 페이지(teacher.html) 로그인 비밀번호 (원하는 비밀번호로 변경하세요)
  teacherPassword: "flslwl12",

  // 2. 수업 제목 (대기 화면과 랭킹 제목에 표시)
  roomTitle: "우리 학교 제로에너지 하우스 챌린지",

  // 3. 실시간 반별 랭킹용 Firebase Realtime Database 주소
  //    - 비워 두면("") 이 기기에서만 저장/테스트됩니다.
  //    - 30명 학생 태블릿을 실시간 연결하려면 아래 따옴표 안에 Firebase 주소를 넣으세요.
  //    - 예시: "https://my-zero-house-default-rtdb.firebaseio.com"
  databaseURL: "https://g-zero-house-jb-default-rtdb.asia-southeast1.firebasedatabase.app/"
};
