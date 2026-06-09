import React, { useState } from "react";
import { Plus, Trash, Check, RotateCcw, HelpCircle, Briefcase, Award, ListPlus, FolderPlus, Settings } from "lucide-react";
import { PortfolioData, Project, Experience, SkillGroup } from "../types";

interface ProfileEditFormProps {
  data: PortfolioData;
  onSave: (newData: PortfolioData) => void;
  onReset: () => void;
}

type EditTab = "basic" | "skills" | "projects" | "experience" | "faq";

export default function ProfileEditForm({ data, onSave, onReset }: ProfileEditFormProps) {
  const [localData, setLocalData] = useState<PortfolioData>({ ...data });
  const [activeTab, setActiveTab] = useState<EditTab>("basic");
  const [successMsg, setSuccessMsg] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setLocalData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNestedInputChange = (category: "socials" | "stats", field: string, value: any) => {
    setLocalData((prev) => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value,
      },
    }));
  };

  const triggerSave = (updated: PortfolioData) => {
    // Generate simple flat skills list from groups for AI context
    const flatList: string[] = [];
    updated.skillGroups.forEach((g) => {
      g.skills.forEach((sk) => {
        if (sk.trim() && !flatList.includes(sk.trim())) {
          flatList.push(sk.trim());
        }
      });
    });
    const finalData = { ...updated, skills: flatList };
    
    onSave(finalData);
    setSuccessMsg("변경사항이 성공적으로 저장 및 저장소에 영구 보관되었습니다! 아래 AI 면접관과 대화 시 바로 적용됩니다.");
    setTimeout(() => setSuccessMsg(""), 4500);
  };

  // --- Skill Groups Handlers ---
  const handleGroupTitleChange = (groupIndex: number, newTitle: string) => {
    const updated = { ...localData };
    updated.skillGroups[groupIndex].category = newTitle;
    setLocalData(updated);
  };

  const handleAddSkillToGroup = (groupIndex: number, skillName: string) => {
    if (!skillName.trim()) return;
    const updated = { ...localData };
    if (!updated.skillGroups[groupIndex].skills.includes(skillName.trim())) {
      updated.skillGroups[groupIndex].skills.push(skillName.trim());
    }
    setLocalData(updated);
  };

  const handleRemoveSkillFromGroup = (groupIndex: number, skillIndex: number) => {
    const updated = { ...localData };
    updated.skillGroups[groupIndex].skills.splice(skillIndex, 1);
    setLocalData(updated);
  };

  const handleAddNewSkillGroup = () => {
    const updated = { ...localData };
    updated.skillGroups.push({ category: "새 기술 분야", skills: [] });
    setLocalData(updated);
  };

  const handleRemoveSkillGroup = (groupIndex: number) => {
    const updated = { ...localData };
    updated.skillGroups.splice(groupIndex, 1);
    setLocalData(updated);
  };

  // --- Projects Handlers ---
  const handleProjectFieldChange = (index: number, field: keyof Project, value: any) => {
    const updated = { ...localData };
    updated.projects[index] = {
      ...updated.projects[index],
      [field]: value,
    };
    setLocalData(updated);
  };

  const handleAddProject = () => {
    const updated = { ...localData };
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      title: "새 프로젝트 제목",
      description: "프로젝트 진행 과정 및 고유 성과를 멋지게 작성해 주세요.",
      period: "2026.01 - 2026.03",
      role: "역할 및 참여 인원",
      techStack: ["React"],
      imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80",
    };
    updated.projects.push(newProject);
    setLocalData(updated);
  };

  const handleRemoveProject = (index: number) => {
    const updated = { ...localData };
    updated.projects.splice(index, 1);
    setLocalData(updated);
  };

  // --- Timeline Handlers ---
  const handleExpFieldChange = (index: number, field: keyof Experience, value: any) => {
    const updated = { ...localData };
    updated.experience[index] = {
      ...updated.experience[index],
      [field]: value,
    };
    setLocalData(updated);
  };

  const handleAddExpBullet = (expIndex: number) => {
    const updated = { ...localData };
    if (!updated.experience[expIndex].bullets) {
      updated.experience[expIndex].bullets = [];
    }
    updated.experience[expIndex].bullets!.push("여기에 성과 및 활동 내용을 한 줄로 간략히 추가하세요.");
    setLocalData(updated);
  };

  const handleEditExpBullet = (expIndex: number, bulletIndex: number, text: string) => {
    const updated = { ...localData };
    if (updated.experience[expIndex].bullets) {
      updated.experience[expIndex].bullets![bulletIndex] = text;
    }
    setLocalData(updated);
  };

  const handleRemoveExpBullet = (expIndex: number, bulletIndex: number) => {
    const updated = { ...localData };
    if (updated.experience[expIndex].bullets) {
      updated.experience[expIndex].bullets!.splice(bulletIndex, 1);
    }
    setLocalData(updated);
  };

  const handleAddExperienceItem = () => {
    const updated = { ...localData };
    const newExp: Experience = {
      id: `exp-${Date.now()}`,
      organization: "신규 단체 명칭",
      role: "직무 또는 소속",
      period: "2025 - 현재",
      description: "간단한 핵심 업무 요약",
      bullets: ["이룩한 성과 및 상세한 과제 내용 1", "협업에서의 기여도 2"]
    };
    updated.experience.unshift(newExp);
    setLocalData(updated);
  };

  const handleRemoveExperience = (index: number) => {
    const updated = { ...localData };
    updated.experience.splice(index, 1);
    setLocalData(updated);
  };

  // --- FAQs Handlers ---
  const handleFaqChange = (index: number, field: "question" | "answer", text: string) => {
    const updated = { ...localData };
    updated.faqs[index][field] = text;
    setLocalData(updated);
  };

  const handleAddFaq = () => {
    const updated = { ...localData };
    updated.faqs.push({ question: "방문자들이 자주 묻는 질문은?", answer: "정리된 고유의 가치관 답변을 입력해 두세요." });
    setLocalData(updated);
  };

  const handleRemoveFaq = (index: number) => {
    const updated = { ...localData };
    updated.faqs.splice(index, 1);
    setLocalData(updated);
  };

  return (
    <div className="bg-[#0C0C0C] rounded-3xl p-6 border border-white/10 shadow-2xl mb-8 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-white/80 animate-spin-slow" />
            <span>실시간 프로필 테일러 대시보드</span>
          </h2>
          <p className="text-xs text-white/40 mt-1">
            이 대시보드에서 수정한 모든 정보는 상단 포트폴리오와 아래 AI 답변 비서에 밀결합되어 즉각 피드백됩니다.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => triggerSave(localData)}
            className="flex items-center gap-1.5 px-4 py-2 bg-white text-black hover:bg-neutral-200 text-xs font-bold rounded-xl cursor-pointer transition-colors shadow-lg"
          >
            <Check className="w-3.5 h-3.5" />
            저장하여 포트폴리오 적용
          </button>
          
          <button
            onClick={() => {
              if (window.confirm("데이터를 초기 데모 상태로 되돌리시겠습니까?")) {
                onReset();
                setLocalData({ ...data });
              }
            }}
            className="flex items-center gap-1.5 px-3 py-2 bg-white/5 text-rose-350 hover:bg-rose-950/20 border border-rose-800/25 text-xs font-semibold rounded-xl cursor-pointer transition-colors"
            title="초기값 복원"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            데모 초기화
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="mt-4 p-3.5 bg-emerald-950/20 border border-emerald-800/30 rounded-xl text-xs text-emerald-300/90 leading-relaxed font-light">
          {successMsg}
        </div>
      )}

      {/* Internal Settings Tabs */}
      <div className="flex flex-wrap gap-1 mt-4 p-1 bg-white/5 border border-white/5 rounded-xl">
        {(["basic", "skills", "projects", "experience", "faq"] as EditTab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-1.8 text-xs font-semibold rounded-lg cursor-pointer transition-all ${
              activeTab === tab
                ? "bg-white text-black font-extrabold shadow-sm"
                : "text-white/40 hover:text-white hover:bg-white/5"
            }`}
          >
            {tab === "basic" && "인적 정보 / 통계"}
            {tab === "skills" && "기술 스택"}
            {tab === "projects" && "프로젝트 구성"}
            {tab === "experience" && "경력 / 학력"}
            {tab === "faq" && "성격 / 가치관 Q&A"}
          </button>
        ))}
      </div>

      {/* TAB CONTENT panels */}
      <div className="mt-5 space-y-4">
        {activeTab === "basic" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">이름 및 소속</label>
                <input
                  type="text"
                  name="name"
                  value={localData.name}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">역할 명 (헤드라인)</label>
                <input
                  type="text"
                  name="role"
                  value={localData.role}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">프로필 아바타 URL</label>
                <input
                  type="text"
                  name="avatarUrl"
                  value={localData.avatarUrl}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">소셜 미디어 주소</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="이메일"
                    value={localData.socials.email || ""}
                    onChange={(e) => handleNestedInputChange("socials", "email", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800"
                  />
                  <input
                    type="text"
                    placeholder="GitHub"
                    value={localData.socials.github || ""}
                    onChange={(e) => handleNestedInputChange("socials", "github", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800"
                  />
                  <input
                    type="text"
                    placeholder="LinkedIn"
                    value={localData.socials.linkedin || ""}
                    onChange={(e) => handleNestedInputChange("socials", "linkedin", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800"
                  />
                  <input
                    type="text"
                    placeholder="Blog / Tech Logs"
                    value={localData.socials.blog || ""}
                    onChange={(e) => handleNestedInputChange("socials", "blog", e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">한 줄 태그라인 (Bio)</label>
                <textarea
                  name="bio"
                  rows={2}
                  value={localData.bio}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">상세 자기 소개 (About Me)</label>
                <textarea
                  name="aboutMe"
                  rows={4}
                  value={localData.aboutMe || ""}
                  onChange={handleInputChange}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 focus:outline-indigo-500"
                />
              </div>

              {/* Numerical Metrics setup */}
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">통계 수치 설정</label>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold mb-1">경력(년)</span>
                    <input
                      type="number"
                      value={localData.stats.experienceYears}
                      onChange={(e) => handleNestedInputChange("stats", "experienceYears", parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-center"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold mb-1">프로젝트(개)</span>
                    <input
                      type="number"
                      value={localData.stats.projectsCount}
                      onChange={(e) => handleNestedInputChange("stats", "projectsCount", parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-center"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold mb-1">커피(잔)</span>
                    <input
                      type="number"
                      value={localData.stats.coffeeCups}
                      onChange={(e) => handleNestedInputChange("stats", "coffeeCups", parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-center"
                    />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold mb-1">커밋 수</span>
                    <input
                      type="number"
                      value={localData.stats.contributions}
                      onChange={(e) => handleNestedInputChange("stats", "contributions", parseInt(e.target.value) || 0)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SKILLS CONFIGURATION PANEL */}
        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">그룹화된 각 세분류 카테고리와 개별 태그를 편집합니다.</span>
              <button
                onClick={handleAddNewSkillGroup}
                className="flex items-center gap-1 px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                새 카테고리 추가
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localData.skillGroups.map((group, groupIdx) => (
                <div key={groupIdx} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs relative">
                  <button
                    onClick={() => handleRemoveSkillGroup(groupIdx)}
                    className="absolute top-3 right-3 text-red-500 hover:text-red-700 cursor-pointer p-1"
                    title="카테고리 삭제"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>

                  <input
                    type="text"
                    value={group.category}
                    onChange={(e) => handleGroupTitleChange(groupIdx, e.target.value)}
                    className="font-bold text-slate-700 text-xs border-b border-dashed border-slate-300 focus:border-indigo-500 pb-1 mb-3 outline-none"
                  />

                  {/* Skills tags list */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {group.skills.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-semibold"
                      >
                        <span>{skill}</span>
                        <button
                          onClick={() => handleRemoveSkillFromGroup(groupIdx, skillIdx)}
                          className="text-slate-400 hover:text-slate-600 focus:outline-none"
                        >
                          &times;
                        </button>
                      </span>
                    ))}
                    {group.skills.length === 0 && (
                      <div className="text-[10px] text-slate-300">기술 태그가 비어있습니다.</div>
                    )}
                  </div>

                  {/* Add tag tool inside Group */}
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="신규 기술 (예: Next.js + Enter)"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const target = e.currentTarget;
                          handleAddSkillToGroup(groupIdx, target.value);
                          target.value = "";
                        }
                      }}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded px-2 py-1 text-[10px] outline-none focus:border-indigo-500"
                    />
                    <button
                      onClick={(e) => {
                        const input = e.currentTarget.previousSibling as HTMLInputElement;
                        handleAddSkillToGroup(groupIdx, input.value);
                        input.value = "";
                      }}
                      className="px-2 py-1 bg-slate-200 text-slate-700 rounded text-[10px] hover:bg-slate-300"
                    >
                      추가
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS CONFIGURATION PANEL */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">포트폴리오 주요 프로젝트 카드 상세 조정</span>
              <button
                onClick={handleAddProject}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                새 프로젝트 등록
              </button>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {localData.projects.map((proj, idx) => (
                <div key={proj.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs relative space-y-3">
                  <button
                    onClick={() => handleRemoveProject(idx)}
                    className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer p-1"
                    title="프로젝트 폐기"
                  >
                    <Trash className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">프로젝트명</label>
                      <input
                        type="text"
                        value={proj.title}
                        onChange={(e) => handleProjectFieldChange(idx, "title", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">수행 기간</label>
                      <input
                        type="text"
                        value={proj.period}
                        onChange={(e) => handleProjectFieldChange(idx, "period", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">참여 역할 및 인원</label>
                      <input
                        type="text"
                        value={proj.role}
                        onChange={(e) => handleProjectFieldChange(idx, "role", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">서비스 스크린샷 썸네일 URL</label>
                      <input
                        type="text"
                        value={proj.imageUrl || ""}
                        onChange={(e) => handleProjectFieldChange(idx, "imageUrl", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">사용한 기술 태그 (쉼표로 구분)</label>
                      <input
                        type="text"
                        value={proj.techStack.join(", ")}
                        onChange={(e) => {
                          const tags = e.target.value.split(",").map((t) => t.trim()).filter(Boolean);
                          handleProjectFieldChange(idx, "techStack", tags);
                        }}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold">프로젝트 핵심 개요</label>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => handleProjectFieldChange(idx, "description", e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CAREER TIMELINE CONFIGURATION PANEL */}
        {activeTab === "experience" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">연도별 커리어/학력 마일스톤 연혁 목록 재구성</span>
              <button
                onClick={handleAddExperienceItem}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                새 이력 마일스톤 추가
              </button>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {localData.experience.map((exp, expIdx) => (
                <div key={exp.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs relative space-y-3">
                  <button
                    onClick={() => handleRemoveExperience(expIdx)}
                    className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer"
                    title="이력 삭제"
                  >
                    <Trash className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">소속 단체 및 회사</label>
                      <input
                        type="text"
                        value={exp.organization}
                        onChange={(e) => handleExpFieldChange(expIdx, "organization", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">역할 / 보직</label>
                      <input
                        type="text"
                        value={exp.role}
                        onChange={(e) => handleExpFieldChange(expIdx, "role", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-400 font-bold">소속 및 참가 시기</label>
                      <input
                        type="text"
                        value={exp.period}
                        onChange={(e) => handleExpFieldChange(expIdx, "period", e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold">주요 과업 요약 한줄</label>
                    <input
                      type="text"
                      value={exp.description}
                      onChange={(e) => handleExpFieldChange(expIdx, "description", e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                    />
                  </div>

                  {/* List of sub achievements */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="block text-[10px] text-slate-400 font-bold">상세 성과 목록 (Bullets)</span>
                      <button
                        onClick={() => handleAddExpBullet(expIdx)}
                        className="text-[9px] font-bold text-teal-600 bg-teal-50 px-1.5 py-0.5 rounded"
                      >
                        성과 줄 추가
                      </button>
                    </div>

                    <div className="space-y-1.5">
                      {exp.bullets?.map((bull, bIdx) => (
                        <div key={bIdx} className="flex gap-2 items-center">
                          <input
                            type="text"
                            value={bull}
                            onChange={(e) => handleEditExpBullet(expIdx, bIdx, e.target.value)}
                            className="flex-1 bg-slate-50 border border-slate-100 rounded px-2 py-1 text-xs"
                          />
                          <button
                            onClick={() => handleRemoveExpBullet(expIdx, bIdx)}
                            className="text-red-400 hover:text-red-600 text-xs px-1"
                          >
                            &times;
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQ CONFIGURATION PANEL */}
        {activeTab === "faq" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs text-slate-400">성격, 워킹 스타일, 가치관 등 개성 있는 간편 질의응답 제작</span>
              <button
                onClick={handleAddFaq}
                className="flex items-center gap-1 px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded text-xs font-bold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Q&A 항목 추가
              </button>
            </div>

            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {localData.faqs.map((faq, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs relative space-y-2">
                  <button
                    onClick={() => handleRemoveFaq(idx)}
                    className="absolute top-4 right-4 text-rose-500 hover:text-rose-700 cursor-pointer"
                  >
                    <Trash className="w-3.5 h-3.5" />
                  </button>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold">질문 (Question)</label>
                    <input
                      type="text"
                      value={faq.question}
                      onChange={(e) => handleFaqChange(idx, "question", e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs font-semibold text-slate-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] text-slate-400 font-bold">전략적인 답변 (Answer)</label>
                    <textarea
                      rows={2}
                      value={faq.answer}
                      onChange={(e) => handleFaqChange(idx, "answer", e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded p-1.5 text-xs text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
