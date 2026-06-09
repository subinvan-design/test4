import { PortfolioData } from "./types";

export const defaultPortfolioData: PortfolioData = {
  name: "김수현 (Soohyun Kim)",
  role: "사용자 중심의 가치를 그리는 풀스택 웹 개발자",
  avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
  bio: "React, TypeScript, Node.js 기반으로 사용자가 사랑하고 개발자가 유지보수하기 편리한 모던 인터랙티브 서비스를 만듭니다.",
  aboutMe: "안녕하세요! 끊임없이 깊이를 탐구하며 확장하는 소프트웨어 엔지니어 김수현입니다. 저는 기술적 탁월함과 비즈니스 가치의 조화를 지향합니다. 새로운 기능이나 기술을 도입할 때 항상 '왜 이 기술이어야 하는가?'라는 본질적인 의문을 던지고 토론하기를 좋아합니다. 프론트엔드 최적화부터 안정적인 서버 개발, 사용자 중심의 UI/UX 디자인 디테일까지 다루며 주도적인 소통을 주도해 왔습니다.",
  socials: {
    email: "soohyun.dev@example.com",
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    blog: "https://velog.io"
  },
  stats: {
    projectsCount: 12,
    experienceYears: 4,
    coffeeCups: 1240,
    contributions: 1485
  },
  skills: [
    "React", "TypeScript", "Next.js", "Node.js", "Express", "Tailwind CSS", 
    "Redux Toolkit", "Recoil", "GraphQL", "PostgreSQL", "MongoDB", "Docker", "Git"
  ],
  skillGroups: [
    {
      category: "Frontend Stack",
      skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux Toolkit", "Recoil", "Framer Motion"]
    },
    {
      category: "Backend & Database",
      skills: ["Node.js", "Express", "GraphQL", "PostgreSQL", "MongoDB", "Prisma"]
    },
    {
      category: "DevOps & Tools",
      skills: ["Docker", "Git/GitHub", "AWS EC2", "Vercel", "Slack", "Figma"]
    },
    {
      category: "Soft Skills",
      skills: ["도전적인 문제 해결", "민첩성 및 빠른 학습력", "사용자 스토리 분석", "도큐멘테이션"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "TaskFlow: 협업 중심 실시간 칸반 보드 시스템",
      description: "팀 단위 프로젝트 협업을 지원하기 위한 실시간 보드 및 캘린더 연동 플랫폼입니다. 유려한 드래그 앤 드롭 카드 이동, 다중 사용자 실시간 웹소켓 세션 결합, 풍부한 활동 로그 통계를 시각화하여 팀 생산성을 40% 이상 개선했습니다.",
      period: "2025.01 - 2025.05 (5개월)",
      role: "Lead 풀스택 개발자 (1인 기획 및 개발)",
      techStack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Socket.io", "Tailwind CSS"],
      imageUrl: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&auto=format&fit=crop&q=80",
      link: "https://github.com"
    },
    {
      id: "proj-2",
      title: "EcoEarth: 개인 탄소 배출량 측정 및 챌린지 앱",
      description: "사용자가 일상 습관을 점검하여 자신의 탄소 소비량을 손쉽게 모니터링하고, 친환경 챌린지에 도전하여 배지를 획득하는 커뮤니티 애플리케이션입니다. 공공 환경 데이터 API를 연계하고, 반응형 다크모드 및 차트 시각화를 적용했습니다.",
      period: "2024.08 - 2024.11 (3개월)",
      role: "프론트엔드 및 데이터 시각화 담당 (3인 협업)",
      techStack: ["Next.js", "TypeScript", "Recharts", "Tailwind CSS", "Zustand", "Supabase"],
      imageUrl: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&auto=format&fit=crop&q=80",
      link: "https://github.com"
    },
    {
      id: "proj-3",
      title: "MindBreeze: AI 감정 분석 연동 스마트 다이어리",
      description: "사용자가 작성한 일기와 기록을 AI 자연어 처리 API로 자동 스캔하여, 매일의 대표적인 감정 무드를 통계 차트로 환산해주는 일기 서비스입니다. 사용자 발화 인식을 고도화하여 나만의 맞춤형 힐링 플레이리스트를 추천합니다.",
      period: "2024.03 - 2024.06 (3개월)",
      role: "프론트엔드 & AI API 연동 담당",
      techStack: ["React", "Recoil", "Framer Motion", "Gemini API", "FastAPI", "Tailwind CSS"],
      imageUrl: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?w=600&auto=format&fit=crop&q=80",
      link: "https://github.com"
    }
  ],
  experience: [
    {
      id: "exp-1",
      organization: "디지털 웨이브 (Digital Wave)",
      role: "Frontend Engineer (정규직)",
      period: "2024.03 - 현재",
      description: "반응형 기업 웹 카탈로그 및 사내 대시보드 리팩토링 주도.",
      bullets: [
        "Vite + React 마이그레이션 및 이미지 지연 로딩 전략을 수립하여 초기 로딩 성능 45% 개선",
        "디자인 시스템 컴포넌트 라이브러리 모듈화를 통한 개발 팀원 간 코드 작성 속도 2배 단축",
        "실시간 웹소켓 기반 모니터링 모듈 구축으로 실시간 장비 관제 안정화 달성"
      ]
    },
    {
      id: "exp-2",
      organization: "네오 크리에이티브 스튜디오 (Neo Creative)",
      role: "Junior Web Developer (웹 퍼블리셔 및 보조)",
      period: "2022.06 - 2023.12 (1년 6개월)",
      description: "다양한 중소기업 및 공공기관의 반응형 인터랙티브 홈페이지 개발.",
      bullets: [
        "Sass 및 Tailwind CSS 기반의 반응형 크로스 브라우징 퍼블리싱 (10+ 개 사이트 오픈)",
        "SEO 최적화 성과 점수 Lighthouse 기준 평균 95점 이상으로 상향 세팅",
        "Vanilla JS 기반의 화려한 스크롤 애니메이션 및 미디어 인터랙션 마이크로 모션 구현"
      ]
    },
    {
      id: "exp-3",
      organization: "한국대학교 컴퓨터공학과 졸업",
      role: "학사 학위 (Computer Science)",
      period: "2018.03 - 2022.02",
      description: "소프트웨어 공학, 자료구조, 데이터베이스 전공 기초 습득.",
      bullets: [
        "학내 모바일 교무실 모임 프로젝트 전공우수 팀 선정 (팀장 참여)",
        "컴퓨터 알고리즘 및 운영체제 과목 A+ 이수"
      ]
    }
  ],
  faqs: [
    {
      question: "협업할 때 어떤 가치관을 가장 중요시하나요?",
      answer: "저는 '적극적인 투명성(Proactive Transparency)'을 가장 중시합니다. 이슈나 지연이 생기면 동료들에게 정직하게 미리 공유하고, 정기적인 피드백을 수용하여 더 나은 결과물을 함께 이끌어내는 데 열정을 쏟습니다."
    },
    {
      question: "리액트 외에 깊이 있게 도전하고 싶은 분야가 있다면?",
      answer: "최근에는 클라우드 서버리스 아키텍처(Next.js App Router와 AWS Lambda 등)와 대형 언어 모델(LLM)을 웹 서비스 프로덕션에 완벽하게 빌려와 실시간 사용자 인터랙션을 정밀 조정하는 작업에 깊이 매료되어 있습니다."
    }
  ]
};

// Preset helper questions for visitors to ask 김수현's AI Doppelganger
export const presetAiQuestions = [
  "자기 소개와 핵심 강점을 짧게 요약해 줘!",
  "가장 성과가 좋았던 주요 프로젝트는 무엇인가요?",
  "협업할 때 갈등이 생긴다면 어떻게 해결하시나요?",
  "어떤 기술 스택에 가장 자신이 있으신가요?",
  "앞으로의 성장 비전이나 경력 목표는 무엇인가요?"
];
