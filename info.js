/* =====================================================================
   info.js  -  제목·설명을 직접 쓰고 싶을 때만 고치는 파일 (안 고쳐도 됩니다)
   =====================================================================
   ■ 아무것도 안 적으면 : 파일 이름이 제목이 되고, 설명은 비어 있습니다.
   ■ 메모장으로 열어 따옴표 " " 안의 글자만 고치세요.
     (따옴표, 쉼표, 중괄호 { } 는 지우지 마세요!)
   ■ 폴더 안내 :  gallery(그림·mp4·mp3·html·pdf 등 여러 파일)  /  musicvideos(뮤직 비디오 mp4만)
                  audios(음악)  /  storyboard(스토리북)  /  apps(앱)  /  stories(글 txt)
                  study(공부·참고 자료: txt·md·pdf·한글·워드·그림 등 아무거나)
   ■ 파일 이름은 폴더 이름부터 정확히 적어야 합니다.
     (예: "gallery/1.png")
   ■ 쓸 수 있는 칸 (모두 선택사항, 안 쓸 칸은 줄째 지워도 됩니다)
        title        제목
        description  한 줄 설명
        date         날짜 (예: "2026-10-29")
        cover        표지 그림 파일 (음악·스토리북·앱 카드에 사용, 예: "gallery/표지.webp")
        poster       영상 표지 그림 (안 쓰면 영상의 첫 장면이 나옵니다)
        order        순서 번호 (작은 숫자가 먼저. 안 쓰면 최근 파일이 먼저)
        hidden       true 라고 쓰면 전시하지 않고 숨깁니다
        tags         꼬리표(분류용 이름표). 예: tags: ["트롯", "손주"]  → 왼쪽 사이드바의 "꼬리표"에 모입니다
        collection   묶음 이름. 안 쓰면 폴더 안의 하위 폴더 이름이 자동으로 묶음이 됩니다
        youtube      유튜브 주소 (예: "https://youtu.be/abcdEFGhijk"). 인터넷에 게시했을 때
                     이 주소로 영상이 재생됩니다. 안 적은 영상은 올려 둔 파일로 재생됩니다.
   ■ 파일 칸에는 인터넷 주소나 Base64 코드도 쓸 수 있습니다.
   ===================================================================== */

/* ① 사이트 맨 위 인사말 */
window.SITE_INFO = {
  name:    "나의 작품 전시관",                            // 맨 위 큰 제목
  tagline: "그림 · 글 · 영상 · 음악, 삶을 담은 기록",       // 제목 아래 한 줄
  about:   "오랜 세월 마음에 담아 두었던 이야기를\n하나씩 꺼내어 이곳에 걸어 둡니다.", // \n 은 줄바꿈
  /* 홈 맨 위 '분류 안내' 단추들. 누르면 그 분류로 갑니다.
     cat  : 분류 (musicvideo 뮤직비디오 / book 스토리북 / story 글 / app 앱 / gallery 갤러리 / study 공부·참고 / music 음악)
     find : 적으면 그 분류 안에서 이 낱말로 찾아 줍니다 (예: 게임 이름) */
  guide: [
    { icon:"🎬", text:"눈귀가 즐거운",        name:"뮤비",      cat:"musicvideo" },
    { icon:"📚", text:"나의 지식 가늠자",      name:"스토리북",  cat:"book" },
    { icon:"✍️", text:"곱씹어 읽는 맛",        name:"글/이야기", cat:"story" },
    { icon:"📱", text:"지금 무슨 영어학원?",   name:"앱",        cat:"app" },
    { icon:"🎮", text:"나도 좀 놀자",          name:"간단 게임", cat:"app", find:"brickout" },
    { icon:"🖼️", text:"심심풀이 땅콩",         name:"갤러리",    cat:"gallery" },
    { icon:"📝", text:"시험 전날 몰래 펼치는", name:"공부·참고", cat:"study" }
  ],
  footer:  "© 2026 나의 작품 전시관 · 모든 작품의 저작권은 작가에게 있습니다.",
  contact: "문의 : sungkwancho@gmail.com"
};

/* ② 작품별 제목·설명 (원하는 작품만 적으세요) */
window.ARTWORK_INFO = {


  "audios/🎤 〈불꽃처럼 달려간다〉-디스코 .mp3": {
    title: "불꽃처럼 달려간다 (디스코)",
    description: ""
  },

  "musicvideos/그대는 내 운명-최종.mp4": {
    title: "그대는 내 운명",
    description: "돌고 돌아 결국 만난 단 한 사람, 운명 같은 사랑을 노래합니다",
    youtube: "https://youtu.be/V9D1NAwgQCw"
  },

  "storyboard/1984_storybook.html": {
    title: "1984 스토리북",
    description: "조지 오웰 원작 그림 이야기책 (20장면 완결판)"
  },

  "stories/Middle/little_prince_storybook_standalone.html": {
    title: "어린 왕자 스토리북",
    description: "그림과 함께 읽는 이야기책"
  },

  "stories/High/정의란 무엇인가 — 스토리보드로 보는 해설.md": {
    cover: "_thumbs/stories/High/정의란 무엇인가 — 스토리보드로 보는 해설_cover.webp"
  },

  "apps/AI 가사 뮤직비디오 스튜디오.html": {
    title: "AI 가사 뮤직비디오 스튜디오 (소개)",
    description: "노래를 넣으면 가사를 받아 적고 장면 그림을 그려 가사 자막 뮤직비디오(MP4)를 만들어 주는 내 컴퓨터용 앱 소개",
    tags: ["뮤직비디오", "직접 만든 앱"],
    order: 1
  },

  "apps/수노분석영상스튜디오.html": {
    title: "수노 분석 영상 스튜디오",
    description: "음원을 분석해 Suno 스타일·가사를 만들고, 장면 이미지와 가사 영상(MP4)까지 제작 (Gemini 키 필요)",
    date: "2026-11-14"
  },


  "musicvideos/꺼진 블씨를 잡고.mp4": {
    title: "꺼진 불씨를 붙잡고",
    description: "꺼져 가는 마음의 불씨를 다시 붙잡고 일어서는 이야기",
    youtube: "https://youtu.be/2Nj-OAC73mw"
  },




  "musicvideos/소매 끝 미소.mp4": {
    title: "소매 끝 미소",
    description: "소매 끝에 살짝 묻어난 미소처럼, 수줍고 따뜻한 추억",
    youtube: "https://youtu.be/8dYkw3pDMfc"
  },




  "musicvideos/저물어가는 노을 바라보며.mp4": {
    title: "저물어가는 노을 바라보며",
    description: "하루가 저물 듯 지나온 세월을 노을 앞에서 돌아봅니다",
    youtube: "https://youtu.be/Bm4V152HixQ"
  },

  "musicvideos/젊은 날의 사랑.mp4": {
    title: "젊은 날의 사랑",
    description: "다시 오지 않을 젊은 날, 가슴 뛰던 첫사랑의 기억",
    youtube: "https://youtu.be/QrcDQQ2pAVU"
  },



  "musicvideos/한이 불이 되어.mp4": {
    title: "한이 불이 되어",
    description: "가슴에 맺힌 한이 뜨거운 불꽃이 되어 타오르는 노래",
    youtube: "https://youtu.be/xZ-XK4TRslg"
  },

  "musicvideos/Tears on the Horizon.mp4": {
    title: "Tears on the Horizon",
    description: "수평선 너머로 번지는 눈물, 떠나보낸 이를 그리는 노래",
    youtube: "https://youtu.be/8l2DVuCpT-w"
  },

  "musicvideos/눈물의 항구.mp4": {
    title: "눈물의 항구",
    description: "떠나는 배를 바라보며 눈물짓던 항구의 이별 이야기",
    youtube: "https://youtu.be/xcYEyJxpAxI"
  },

  "musicvideos/꺽어 주세요-무대.mp4": {
    title: "꺽어 주세요 (무대)",
    description: "〈꺽어 주세요〉를 무대에서 부르는 모습으로 담은 영상",
    youtube: "https://youtu.be/2O14yBzxaqo"
  },




  "musicvideos/낙화연가.mp4": {
    title: "낙화연가",
    description: "꽃잎이 지듯 떠나간 사랑을 그리는 연가(사랑 노래)"
  },

  "musicvideos/달 그림자 아래.mp4": {
    title: "달 그림자 아래",
    description: "달 그림자 드리운 밤, 홀로 그리운 이를 떠올립니다"
  },

  "musicvideos/회상1.mp4": {
    title: "회상 1",
    description: "지난 시절을 하나씩 떠올려 보는 회상의 노래 첫 번째"
  },

  "musicvideos/회상2_수채화_mv.mp4": {
    title: "회상 2 (수채화)",
    description: "수채화처럼 번지는 그림으로 담은 회상의 노래 두 번째"
  },

  /* ---- 갤러리 그림 ---- */
  "gallery/a_woman_with_long_black_hair_in_a_gold_painting.png": {
    title: "황금빛 그림 속 여인",
    description: "금빛 붓질이 번진 벽화 앞, 긴 검은 머리의 여인"
  },

  "gallery/an_urban_cowgirl_full_body_walk.png": {
    title: "도시의 카우걸",
    description: "먹으로 그린 듯한 흑백 스케치, 당당하게 걸어가는 카우걸"
  },

  "gallery/double exposure 3.png": {
    title: "엄마와 아이 (이중 노출)",
    description: "노을 진 놀이터의 벤치와 모자의 모습을 겹쳐 담은 이중 노출"
  },

  "gallery/내소사 UP 1.png": {
    title: "내소사 전경",
    description: "가을 소나무 사이로 내려다본 내소사"
  },

  "gallery/숲속의 근육맨.png": {
    title: "숲속의 근육맨",
    description: "단풍 숲 위로 우뚝 솟은 바위, 사람 모습을 닮았어요"
  },

  "gallery/한강둔치.png": {
    title: "한강 둔치의 소풍",
    description: "해 질 무렵 한강 둔치 돗자리 위, 한 잔 나누는 사람들"
  },

  "gallery/ComfyUI_나윤 트럼프_.png": {
    title: "나윤 트럼프 (촬영장)",
    description: "ComfyUI로 만든 그림, 그린 스크린 촬영장의 한 장면"
  },

  /* ---- 갤러리 영상 (제목은 마음대로 고치세요) ---- */
  "gallery/motion-graphic_2026-11-29_06-53-05.mp4": {
    title: "한(恨) 모션그래픽",
    description: "붉은 해와 먼 산, 한 글자로 담은 모션그래픽"
  },

  "gallery/미니어처.mp4": {
    title: "미니어처 궁전 만들기",
    description: "작은 사람들이 케이크 위에 궁전을 짓는 미니어처 영상"
  },

  "gallery/Palace_construction_time-lapse.mp4": {
    title: "궁전 공사 타임랩스",
    description: "들판에서 궁전이 올라가는 과정을 빠르게 감은 영상"
  },

  "gallery/dandelion 1.mp4": {
    title: "민들레 홀씨",
    description: "민들레 씨앗이 피어나는 순간을 가까이서 담은 영상"
  },

  "gallery/바위의 변신.mp4": {
    title: "바위의 변신",
    description: "바위가 다른 모습으로 바뀌는 변신 영상"
  },

  "gallery/ComfyUI_나윤 트럼프_.mp4": {
    title: "나윤 트럼프",
    description: "ComfyUI로 만든 영상"
  },
};

/* ③ 파일 없이 유튜브 주소만으로 올리는 영상 (100MB 넘는 큰 뮤직 비디오는 여기에 적으세요)
   - 큰 영상 파일은 유튜브에 올리고, 아래처럼 한 덩어리씩 적으면 사이트에 카드가 생깁니다.
   - 쓸 수 있는 칸 : title(제목) description(설명) date(날짜) youtube(유튜브 주소)
                      poster(표지 그림, 안 쓰면 유튜브 표지) order(순서 번호) hidden(true 면 숨김)
   - 아래 덩어리를 복사해 붙여서 늘리세요. 덩어리 사이에는 쉼표(,)가 있어야 합니다.
   - category 를 "gallery" 로 바꾸면 뮤직 비디오가 아니라 갤러리에 나옵니다. */
window.EXTRA_WORKS = [

  {
    title: "타올라라, 나의 청춘",
    description: "아직 끝나지 않은 청춘, 다시 한번 힘차게 타오르자는 노래",
    youtube: "https://youtu.be/8nVkUN1KvoE",
    order: 10
  },

  {
    title: "오지 않을 길목",
    description: "오지 않을 줄 알면서도 그 길목에서 기다리는 마음",
    youtube: "https://youtu.be/eXZtFEb9WWc",
    order: 20
  },

  {
    title: "오늘은 주인공",
    description: "오늘만큼은 내가 주인공, 신나게 즐기는 흥겨운 노래",
    youtube: "https://youtu.be/IznWsxRuyCA",
    order: 30
  },

  {
    title: "어둑한 골목 끝에",
    description: "어둑한 골목 끝에 남아 있는 옛 추억과 그리움",
    youtube: "https://youtu.be/Xsqxk-wwitk",
    order: 50
  },

  {
    title: "물 흐르는대로",
    description: "억지 부리지 않고 물 흐르듯 살아가는 인생의 지혜",
    youtube: "https://youtu.be/yyjbZbPdqJI",
    order: 60
  },

  {
    title: "동백꽃 지던 밤",
    description: "붉은 동백꽃이 지던 밤, 가슴에 남은 이별의 기억",
    youtube: "https://youtu.be/3IvAkWLsfJk",
    order: 70
  },

  {
    title: "달빛 풍류가",
    description: "달빛 아래 멋과 흥을 즐기는 풍류의 노래",
    youtube: "https://youtu.be/PEh7lUbi908",
    order: 80
  },

  {
    title: "내 사랑 당신",
    description: "평생을 함께해 준 내 사랑 당신에게 바치는 노래",
    youtube: "https://youtu.be/pp73TDtKMzw",
    order: 90
  },

 {
    title: "내 이름을 불러줘",
    description: "잊히지 않도록 내 이름을 불러 달라는 간절한 마음",
    youtube: "https://youtu.be/GNUSC4KUns4",
    order: 100
  },

 {
    title: "시간이 멈춘 언덕에서",
    description: "시간이 멈춘 듯한 언덕 위에서 되새기는 그리운 날들",
    youtube: "https://youtu.be/ATAjShebhsA",
    order: 110
  },

 {
    title: "할머니의 보물 둘",
    description: "할머니에게 가장 소중한 보물, 사랑하는 손주들 이야기",
    youtube: "https://youtu.be/eSmeQSrFGvQ",
    order: 120
  },

 {
    title: "세월의 꽃",
    description: "세월 속에서 더 깊어지고 아름답게 피어난 인생의 꽃",
    youtube: "https://youtu.be/SNO5Eqr9thA",
    order: 130
  },

 {
    title: "빛으로 남을 이름",
    description: "떠난 뒤에도 빛으로 남을 소중한 이름을 기리는 노래",
    youtube: "https://youtu.be/URnWP5kmCE0",
    order: 140
  },

 {
    title: "빗속에 남은 이름",
    description: "빗속에 젖어 지워지지 않는 그리운 이름",
    youtube: "https://youtu.be/WaN1ot5R6OM",
    order: 150
  },

 {
    title: "꽃진 자리에",
    description: "꽃이 진 자리에 남은 향기처럼 오래 남는 그리움",
    youtube: "https://youtu.be/pNdz178YuI0",
    order: 160
  },

{
    title: "가슴에 묻은 밤",
    description: "차마 꺼내지 못하고 가슴에 묻어 둔 밤의 이야기",
    youtube: "https://youtu.be/qRoKCh8Km5U",
    order: 170
  },


  // ▼ 예시입니다. 영상을 더 추가하려면 위의 덩어리를 복사해서 붙이세요.
  // {
  //   title: "제목",
  //   description: "",
  //   date: "2026-10-01",
  //   youtube: "https://youtu.be/영상번호11자리"
  // },

];
