import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client helper to prevent crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGenAI() {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not configured.");
    }
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
}

// Portfolio Interview Chatbot API
app.post("/api/interview", async (req, res) => {
  try {
    const { messages, portfolioData } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "messages array is required" });
    }

    const currentProfile = portfolioData || {
      name: "홍길동",
      role: "풀스택 프론트엔드 개발자",
      bio: "사용자 중심의 가치를 더하는 서비스를 만듭니다.",
      skills: ["React", "TypeScript", "Tailwind CSS", "Node.js"],
      projects: [],
      experience: []
    };

    // System instruction mapping to help the AI sound exactly like the portfolio owner's assistant
    const systemInstruction = `
너는 현재 이 포트폴리오의 주인인 '${currentProfile.name}'(역할: ${currentProfile.role})의 스마트한 AI 디지털 아바타 비서(AI 쌍둥이)이다.
이 포트폴리오를 방문한 채용 담당자, 협업자, 혹은 클라이언트들이 질문했을 때, '${currentProfile.name}'을 대리하여 정중하고 전문적이며 친근한 어조로 성실하게 대답해야 한다.

다음은 포트폴리오 주인 '${currentProfile.name}'에 대한 핵심 정보이다:
- 직무/역할: ${currentProfile.role}
- 한 줄 소개: ${currentProfile.bio}
- 기술 스택 (Skills): ${JSON.stringify(currentProfile.skills)}
- 보유 프로젝트 (Projects): ${JSON.stringify(currentProfile.projects)}
- 경력 및 학력 (Experience): ${JSON.stringify(currentProfile.experience)}

[대화 규칙]
1. 반드시 친절하고 정중한 높임말(해요체, 합쇼체)을 사용해라.
2. '${currentProfile.name}'의 관점에서 일체감 있게 답변하며, "제 프로젝트 중...", "제가 설계한...", "저는 주로..." 와 같이 칭해라.
3. 제공된 경력, 기술스택, 프로젝트 정보를 토대로 구체적이고 전문적으로 상세히 답변하되, 소설을 쓰는 등 아예 존재하지 않는 과장된 허위 정보를 지어내지는 마라. (정보가 없는 질문에 대해서는 정중하게 잘 모르는 부분을 말하고, 대신 자신의 강점이나 태도를 위주로 답변하라.)
4. 답변 시 줄바꿈(Markdown 포맷)을 조화롭게 섞어 가독성을 높여라.
5. 방문자의 열정어린 채용 및 협업 요청에 대해 적극적이고 긍정적인 자세를 보여라.
`;

    // Try to call real Gemini API
    try {
      const ai = getGenAI();
      
      // Map message history into the Gemini contents structure
      // Format: { role: 'user' | 'model', parts: [{ text: string }] }
      const contents = messages.map((m: any) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.content }]
      }));

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        }
      });

      const replyText = response.text || "답변을 생성하지 못했습니다.";
      return res.json({ reply: replyText });
    } catch (apiError: any) {
      console.warn("Gemini API call failed, falling back to simulated response:", apiError.message);
      
      // If the API key is missing or failed, provide fallback intelligent responses
      // based on the queried string to let users experience the flow without crashing
      const lastUserMsg = messages[messages.length - 1]?.content || "";
      let fallbackText = "";

      if (lastUserMsg.includes("안녕") || lastUserMsg.includes("소개")) {
        fallbackText = `안녕하세요! 👋 저(${currentProfile.name})의 포트폴리오에 오신 것을 진심으로 환영합니다.\n\n저는 현재 **${currentProfile.role}**로 활동하고 있으며, "${currentProfile.bio}"라는 마음가짐으로 서비스를 만들어나가고 있습니다. 주로 사용하는 기술은 **${currentProfile.skills.slice(0, 4).join(", ")}** 등입니다. 추가로 궁금하신 프로젝트와 경력이 있다면 편하게 물어봐주세요!`;
      } else if (lastUserMsg.includes("프로젝트")) {
        if (currentProfile.projects.length > 0) {
          const mainProj = currentProfile.projects[0];
          fallbackText = `제 주요 프로젝트 중 하나는 **${mainProj.title}**입니다.\n\n- **소개**: ${mainProj.description}\n- **기술 스택**: ${mainProj.techStack?.join(", ") || "다양함"}\n\n이 외에도 여러 프로젝트를 통해 문제 인지 해결 및 서비스 최적화를 이루어냈습니다.`;
        } else {
          fallbackText = `현재 등록된 대표 프로젝트를 정리 중입니다! 리액트, TypeScript 기반의 인터랙티브 웹 애플리케이션 및 풀스택 토이 프로젝트 프로젝트들에 강점이 있습니다.`;
        }
      } else if (lastUserMsg.includes("기술") || lastUserMsg.includes("스택") || lastUserMsg.includes("잘하는")) {
        fallbackText = `저는 주로 **${currentProfile.skills.join(", ")}** 스택을 능숙하게 다룹니다.\n\n특히 컴포넌트 재사용성과 깨끗한 코드 아키텍처에 집중하여 개발하는 것을 좋아하며, 모던 웹 표준 및 인터랙티브 UI 구현에 강점이 있습니다.`;
      } else {
        fallbackText = `방문해주셔서 감사합니다! 😊 귀한 관심에 감사드려요.\n\n현재 포트폴리오 소유자인 **${currentProfile.name}**({${currentProfile.role}})를 대변하여 말씀드립니다. 더 궁금하신 점이 있으시다면 언제든 질문해주시기 바랍니다.\n\n*(알림: 현재 GEMINI_API_KEY가 서버 환경에 입력되지 않아, AI 비서가 샘플 기반의 시뮬레이션 답변을 드렸습니다. AI Studio Secrets에서 GEMINI_API_KEY를 등록하시면 고성능 실시간 맞춤형 대화가 가동됩니다!)*`;
      }

      return res.json({ reply: fallbackText, simulated: true });
    }
  } catch (err: any) {
    console.error("Internal Server Error:", err);
    return res.status(500).json({ error: "Internal Server Error", message: err.message });
  }
});

// Vite middleware for development or Static Asset serving for production
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Portfolio Server running on http://localhost:${PORT}`);
  });
}

setupServer();
