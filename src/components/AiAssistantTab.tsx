import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Trash2, HelpCircle, Flame, Sparkles } from "lucide-react";
import { PortfolioData, ChatMessage } from "../types";
import { presetAiQuestions } from "../defaultData";

interface AiAssistantTabProps {
  portfolioData: PortfolioData;
}

export default function AiAssistantTab({ portfolioData }: AiAssistantTabProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      content: `안녕하세요! 🌟 **${portfolioData.name}**을 대리하는 AI 맞춤형 면접 답변 비서입니다.\n\n제가 수행했던 프로젝트, 보유 기술 스택, 협업 스타일 및 가치관에 대해 무엇이든 편하게 물어보세요! 아래의 추천 질문을 클릭하셔도 빠른 답변을 받으실 수 있습니다.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSimulated, setIsSimulated] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to the latest dialogue bubble
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      // Package message history formatted cleanly
      const contextHistory = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch("/api/interview", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: contextHistory,
          portfolioData: portfolioData
        })
      });

      if (!res.ok) {
        throw new Error("서버와의 대화 요청 중 오류가 발생했습니다.");
      }

      const data = await res.json();
      
      const modelMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "model",
        content: data.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      if (data.simulated) {
        setIsSimulated(true);
      } else {
        setIsSimulated(false);
      }

      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: any) {
      console.error("Chat error:", err);
      
      // Fallback message in case total fetch failures occurred
      const errMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: "model",
        content: `앗! 서버와 통신하는 과정에서 사소한 문제가 발생했습니다.\n\n**${portfolioData.name}**의 주요 기술은 **${portfolioData.skills.slice(0, 5).join(", ")}** 등이며, 대시보드 저장이 활성화되어 있습니다. 잠시 후 새로고침 후 다시 질문 주시기 바랍니다.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearChat = () => {
    if (window.confirm("기존 대화 기록을 모두 비울까요?")) {
      setMessages([
        {
          id: "welcome-reset",
          role: "model",
          content: `대화 기록이 초기화되었습니다. 😊 **${portfolioData.name}** 대리인에게 무엇을 도와드릴까요?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsSimulated(false);
    }
  };

  return (
    <div className="bg-[#0C0C0C] border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl flex flex-col h-[650px] font-sans">
      {/* Bot Chat Header Info */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border border-[#0C0C0C] rounded-full animate-pulse" />
            <div className="w-10 h-10 bg-white/5 border border-white/15 rounded-xl flex items-center justify-center text-white">
              <Bot className="w-5 h-5 text-white/90" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-1.5 uppercase tracking-wide">
              <span>{portfolioData.name} AI 비서</span>
              <span className="bg-white/5 border border-white/15 text-white/80 text-[9px] font-mono font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5 text-white" />
                LIVE ASSISTANT
              </span>
            </h3>
            <p className="text-[10px] text-white/40 font-mono tracking-wider">PORTFOLIO SMART INTERACTIVE BOT</p>
          </div>
        </div>

        <button
          onClick={handleClearChat}
          className="text-white/40 hover:text-rose-400 p-2 rounded-xl hover:bg-rose-950/20 border border-transparent hover:border-rose-900/40 transition-all cursor-pointer"
          title="대화 지우기"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

      {/* Simulated Mode Banner Notice */}
      {isSimulated && (
        <div className="mb-4 p-3 bg-amber-950/20 border border-amber-800/30 rounded-xl text-[10px] sm:text-xs text-amber-300/90 leading-relaxed font-light">
          💡 **알림**: 환경변수 `GEMINI_API_KEY` 미등록으로 인해, 현재는 내장된 핵심 시나리오 기반의 고도화된 정적 시뮬레이션 모드로 응답하고 있습니다. API 키 설정 시 실제 무한 실시간 인터뷰가 활성화됩니다!
        </div>
      )}

      {/* Chat Messages Frame Area */}
      <div className="flex-1 overflow-y-auto pr-1 space-y-4 mb-4 scrollbar-thin">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 max-w-[85%] ${
              m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            {/* Avatar block */}
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-xs border ${
              m.role === "user" 
                ? "bg-white text-black border-transparent" 
                : "bg-white/5 border-white/15 text-white/85"
            }`}>
              {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            {/* Bubble body */}
            <div className="space-y-1">
              <div className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                m.role === "user"
                  ? "bg-white text-black font-semibold rounded-tr-none shadow-md"
                  : "bg-white/5 border border-white/10 text-white/90 rounded-tl-none shadow-md font-light"
              }`}>
                {m.content}
              </div>
              <div className={`text-[9px] text-white/30 font-mono ${
                m.role === "user" ? "text-right" : "text-left"
              }`}>
                {m.timestamp}
              </div>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3 max-w-[85%] mr-auto font-sans">
            <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-white shrink-0 animate-pulse">
              <Bot className="w-4 h-4" />
            </div>
            <div className="bg-white/5 border border-white/10 p-3.5 rounded-2xl rounded-tl-none shadow-xs">
              <div className="flex items-center gap-1.5 py-1">
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested Fast-Track Recommendation Questions */}
      <div className="mb-4">
        <label className="block text-[10px] text-white/40 font-bold uppercase tracking-[0.15em] mb-2.5 flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-white/40" />
          <span>추천 빠른 질문집 (클릭하여 전송)</span>
        </label>
        <div className="flex flex-wrap gap-1.5 max-h-[80px] overflow-y-auto pr-1">
          {presetAiQuestions.map((q) => (
            <button
              key={q}
              onClick={() => handleSendMessage(q)}
              disabled={loading}
              className="px-2.5 py-1.5 bg-white/5 hover:bg-white/10 text-white/75 hover:text-white border border-white/10 hover:border-white/20 rounded-xl text-[10px] font-semibold text-left transition-all cursor-pointer truncate max-w-full"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Dialogue Input text box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(inputVal);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={`${portfolioData.name}에 대해 궁금한 점을 질문해보세요... (예: 협업 스타일은 어떤가요?)`}
          disabled={loading}
          className="flex-1 bg-white/5 focus:bg-white/10 border border-white/10 rounded-2xl px-4 py-2.5 text-xs text-white placeholder-white/20 focus:outline-none focus:border-white/30 transition-all font-light"
        />
        <button
          type="submit"
          disabled={!inputVal.trim() || loading}
          className={`p-2.5 rounded-2xl flex items-center justify-center border transition-all cursor-pointer ${
            inputVal.trim() && !loading
              ? "bg-white hover:bg-neutral-200 text-black border-transparent"
              : "bg-white/5 text-white/20 border-white/5 pointer-events-none"
          }`}
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}
