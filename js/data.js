const PROJECTS = [
  {
    title: '교통사고 위험 요인 분석',
    description:
      '교통사고 데이터 분석을 통해 사고 발생 원인과 위험 요인을 파악하고, 안정성 강화를 위한 정책적 인사이트를 제시합니다.',
    image: 'images/traffic_analysis.png',
    tags: ['Pandas', 'Matplotlib', 'Python', 'Seaborn'],
    demoUrl: null,
    codeUrl: 'https://github.com/yjh-311/Traffic-Accident-Analysis',
  },
  {
    title: 'YOLO 기반 포트홀 감지 시스템',
    description:
      '도로 파손으로 인한 교통사고 및 유지보수의 비효율성 문제를 해결하고자 기반의 객체 YOLO 검출 시스템을 구축하였습니다.',
    image: 'images/pothole_detact.png',
    tags: ['Pandas', 'Matplotlib', 'Python'],
    demoUrl:
      'https://colab.research.google.com/drive/10AtdSNzbfZrE0abQDdohG2AZP2W-wq_M?authuser=0#scrollTo=UQ-O2AQZKO3h',
    codeUrl: 'https://github.com/yjh-311/2025_2_machine-learning/tree/main',
  },
  {
    title: 'React 기반 쇼핑몰',
    description: 'React를 사용하여 구현한 공예품 쇼핑몰입니다.',
    image: 'images/react_shop.png',
    tags: ['React', 'MySQL', 'Node.js', 'Express', 'JavaScript', 'Axios'],
    demoUrl: null,
    codeUrl: 'https://github.com/yjh-311/2025_react_shop',
  },
  {
    title: '음악 특성 기반 유사 음악 클러스터링',
    description:
      'Spotify의 음악 3000곡의 정보를 사용하여 음악적 특징을 기준으로 클러스터링을 하여 유사한 음악끼리 분류한 프로젝트 입니다.',
    image: 'images/music_cluster.png',
    tags: ['Kaggle', 'python', 'matplotlib', 'Seaborn'],
    demoUrl: null,
    codeUrl: 'https://github.com/yjh-311/music-clustering/tree/main',
  },
  {
    title: '도서 쇼핑몰',
    description: 'Jsp를 사용해 제작한 도서 쇼핑몰 프로젝트입니다.',
    image: 'images/book_store.png',
    tags: ['Jsp', 'Html', 'Javascript', 'CSS', 'Scss', 'BootStrap'],
    demoUrl: null,
    codeUrl: 'https://github.com/yjh-311/book-store',
  },  
  {
    title: '포트폴리오 사이트',
    description: 'Vue3, Ajax를 사용하여 제작한 포트폴리오 사이트 입니다. 현재는 Firebase RealTime Database의 정책 변화에 의해 일부 기능이 사용 불가능 합니다.',
    image: 'images/portfolio.png',
    tags: ['Html', 'Javascript', 'CSS', 'Vue.js 3', 'Firebase Realtime Database'],
    demoUrl: 'https://yjh-311.github.io/portfolio/',
    codeUrl: 'https://github.com/yjh-311/portfolio',
  },
  {
    title: '도서 관리 앱 Lnmu',
    description: 'Lmnu는 사용자가 보유한 도서의 정보를 관리할 수 있는 도서 관리 앱 입니다. 도서 관리 기능을 사용해 중복 구매를 방지하거나 어떤 책을 읽었는지 기록이 가능합니다.',
    image: '#',
    tags: ['Java', 'Xml'],
    demoUrl: null,
    codeUrl: '#',
  },
  {
    title: '학과 홈페이지 전반 제작',
    description: '이 프로젝트는 Spring MVC를 사용하여 학과 홈페이지를 제작한 작업입니다. 주요 기능으로는 공지사항, FAQ, 자유 게시판이 있으며, 글 작성, 수정, 삭제 및 댓글 작성, 수정, 삭제를 제작하였습니다.',
    image: 'images/bbs_first.png',
    tags: ['Spring MVC', 'Java', 'JavaScript', 'Html','CSS','Bootstrap','MYSql'],
    demoUrl: null,
    codeUrl: 'https://github.com/yjh-311/2023-bbs-first/tree/main',
  },
    {
    title: '학과 홈페이지 후반 제작',
    description: '이 프로젝트는 다른 사람이 제작한 학과 홈페이지 전반부를 이어받아 후반부를 완성하는 작업이였습니다. 주요 추가 기능으로는 로그인, 로그아웃, 회원가입, 회원 정보 수정, 나의 게시글 보기 등이 포함되었습니다.',
    image: 'images/bbs_second.png',
    tags: ['Spring MVC', 'Java', 'JavaScript', 'Html','CSS','Bootstrap','MYSql'],
    demoUrl: null,
    codeUrl: 'https://github.com/yjh-311/2023-bbs-second/tree/main',
  },
  {
    title: '유튜브 플레이리스트 랜덤 플레이어',
    description:
      'Claude와 ChatGPT를 활용하여 제작한 플레이리스트의 곡을 랜덤으로 재생하는 플레이어입니다.',
    image: 'images/rypp.png',
    tags: ['Html', 'Javascript', 'CSS', 'YouTube Data API v3'],
    demoUrl: 'https://yjh-311.github.io/Random-Youtube-Playlist-Player/',
    codeUrl: 'https://github.com/yjh-311/Random-Youtube-Playlist-Player',
  },
{
    title: '독서 관리 앱 Argos',
    description:
      '이전 앱인 LiDeXeR에서 도서 수동 추가의 불편함을 줄이기 위해 알라딘 API를 사용하여 도서를 검색하여 추가할 수 있고, 도서 관리 뿐만 아니라 독서 관리 기능이 추가 되어, 이전 앱에서의 문제점을 해결한 앱입니다.',
    image: 'images/argos.png',
    tags: ['Java', 'XML', 'ZXing', 'Aladin API'],
    demoUrl: null,
    codeUrl: null,
  }
]
