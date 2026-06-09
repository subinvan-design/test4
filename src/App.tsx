import { useState, useEffect } from "react";
import { Sparkles, User, FolderGit2, MessagesSquare, Laptop, Coffee, ExternalLink, HelpCircle } from "lucide-react";
import { PortfolioData } from "./types";
import { defaultPortfolioData } from "./defaultData";
import ProfileHeader from "./components/ProfileHeader";
import ProfileEditForm from "./components/ProfileEditForm";
import ResumeTab from "./components/ResumeTab";
import ProjectsTab from "./components/ProjectsTab";
import AiAssistantTab from "./components/AiAssistantTab";

type MainTab = "resume" | "projects" | "ai-interview";

const LOCAL_STORAGE_KEY = "aistudio_interactive_portfolio_data_v1";

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(defaultPortfolioData);
  const [activeTab, setActiveTab] = useState<MainTab>("resume");
  const [showEditor, setShowEditor] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // Load custom portfolio data on initial render
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setPortfolioData(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Local storage read failure:", e);
    }
    setInitialized(true);
  }, []);

  const handleSaveData = (newData: PortfolioData) => {
    setPortfolioData(newData);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newData));
    } catch (e) {
      console.error("Local storage save failure:", e);
    }
  };

  const handleResetData = () => {
    setPortfolioData(defaultPortfolioData);
    try {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (e) {
      console.error("Local storage reset failure:", e);
    }
  };

  if (!initialized) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          <span className="text-xs text-white/50 font-bold tracking-wider uppercase font-mono">Loading Portfolio...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#E0E0E0] pb-16 font-sans antialiased">
      {/* Visual Navigation Header Bar */}
      <header className="sticky top-0 z-40 bg-[#050505]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/10 border border-white/20 rounded-lg flex items-center justify-center text-white">
              <Laptop className="w-4 h-4 text-white" />
            </div>
            <div className="flex items-center gap-3">
              <span className="font-bold text-xs uppercase tracking-widest text-[#FFFFFF]">
                interactive ai portfolio
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 bg-white/10 border border-white/15 rounded text-[9px] text-white/80 font-mono tracking-wider">
                v1.2 LIVE
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Short helper description tag */}
            <span className="hidden md:inline-flex items-center gap-1.5 text-[10px] text-white/40 font-mono uppercase tracking-wider">
              <Sparkles className="w-3 h-3 text-white/60 animate-pulse" />
              <span>AI interview assistant enabled</span>
            </span>
            
            <a
              href="https://ai.studio/build"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-white/50 hover:text-white text-[11px] font-bold border border-white/10 px-3 py-1.5 bg-white/5 hover:bg-white/10 transition-all rounded-lg"
            >
              <span>Build in AI Studio</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Container Grid */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        
        {/* Decorative Alert badge showing off customizable ability */}
        <div className="mb-6 p-4 sm:p-5 bg-[#0C0C0C] border border-white/10 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start gap-3.5">
            <div className="p-2 bg-white/5 border border-white/10 text-white rounded-xl mt-0.5 shrink-0">
              <Sparkles className="w-4 h-4 text-white/85" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                원하는 프로필로 커스터마이즈해 보세요!
              </h4>
              <p className="text-[11px] text-white/60 mt-1 leading-relaxed">
                우측 상단의 <strong>[정보 커스텀하기]</strong> 버튼이나 아래 대쉬보드 활성화를 통해 본인 전용 이력 및 프로젝트 데이터로 수정하고 즉시 상호작용할 수 있습니다.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowEditor(!showEditor)}
            className="text-xs bg-white hover:bg-white/85 text-black font-bold px-4 py-2.5 rounded-xl cursor-pointer shadow-md shrink-0 transition-all uppercase tracking-wider"
          >
            {showEditor ? "수정 모드 접기" : "지금 직접 변경해 보기 ✨"}
          </button>
        </div>

        {/* Hero Area / Profile Stats Header */}
        <ProfileHeader
          data={portfolioData}
          onEditClick={() => setShowEditor(!showEditor)}
          isEditing={showEditor}
        />

        {/* Floating Custom Editor drawer (if toggled) */}
        {showEditor && (
          <div className="transition-all duration-300">
            <ProfileEditForm
              data={portfolioData}
              onSave={handleSaveData}
              onReset={handleResetData}
            />
          </div>
        )}

        {/* Navigation Section Tabs */}
        <div className="flex gap-1 border-b border-white/10 pb-px mb-8 overflow-x-auto">
          <button
            id="tab-resume"
            onClick={() => setActiveTab("resume")}
            className={`flex items-center gap-2 py-3 px-5 text-xs uppercase tracking-widest font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === "resume"
                ? "border-white text-white"
                : "border-transparent text-white/40 hover:text-white"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>이력 및 소개</span>
          </button>

          <button
            id="tab-projects"
            onClick={() => setActiveTab("projects")}
            className={`flex items-center gap-2 py-3 px-5 text-xs uppercase tracking-widest font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === "projects"
                ? "border-white text-white"
                : "border-transparent text-white/40 hover:text-white"
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>대표 프로젝트</span>
          </button>

          <button
            id="tab-ai"
            onClick={() => setActiveTab("ai-interview")}
            className={`flex items-center gap-2 py-3 px-5 text-xs uppercase tracking-widest font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === "ai-interview"
                ? "border-white text-white"
                : "border-transparent text-white/40 hover:text-white"
            }`}
          >
            <MessagesSquare className="w-3.5 h-3.5 text-white animate-pulse" />
            <span>AI 면접 답변 비서</span>
          </button>
        </div>

        {/* Tab content screens */}
        <div className="min-h-[400px]">
          {activeTab === "resume" && <ResumeTab data={portfolioData} />}
          {activeTab === "projects" && <ProjectsTab data={portfolioData} />}
          {activeTab === "ai-interview" && <AiAssistantTab portfolioData={portfolioData} />}
        </div>
        
        {/* Footnotes FAQs displaying basic details */}
        {activeTab !== "ai-interview" && portfolioData.faqs && portfolioData.faqs.length > 0 && (
          <div className="mt-12 pt-8 border-t border-white/10">
            <h3 className="text-xs uppercase tracking-[0.2em] font-bold text-white/60 flex items-center gap-2 mb-6">
              <HelpCircle className="w-4 h-4" />
              <span>자주 묻는 질문 항목 (FAQs)</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {portfolioData.faqs.map((faq, idx) => (
                <div key={idx} className="bg-[#0C0C0C] border border-white/10 rounded-2xl p-5 shadow-lg">
                  <h4 className="font-bold text-sm text-white flex items-start gap-1.5">
                    <span className="text-white/40 leading-none font-bold">Q.</span>
                    <span>{faq.question}</span>
                  </h4>
                  <p className="text-[#A0A0A0] text-xs sm:text-sm mt-3 pl-5 leading-relaxed whitespace-pre-line border-l border-white/5">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Humble Elegant footer */}
      <footer className="mt-20 border-t border-white/10 py-8 text-center text-xs text-white/40">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono uppercase tracking-wider text-[10px]">
          <p>© {new Date().getFullYear()} {portfolioData.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Powered by</span>
            <span className="font-bold text-white/80">Google Gemini</span>
            <span>&</span>
            <span className="font-semibold text-white/80">Vite React</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
