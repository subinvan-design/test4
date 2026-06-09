import { useState } from "react";
import { ExternalLink, Filter, Layers, Sparkles, X } from "lucide-react";
import { PortfolioData, Project } from "../types";

interface ProjectsTabProps {
  data: PortfolioData;
}

export default function ProjectsTab({ data }: ProjectsTabProps) {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Generate unique list of technologies across all projects for filtering
  const allProjectTags = Array.from(
    new Set(data.projects.flatMap((p) => p.techStack || []))
  );

  const filteredProjects = selectedTag
    ? data.projects.filter((p) => p.techStack?.includes(selectedTag))
    : data.projects;

  return (
    <div className="space-y-6 font-sans">
      {/* Filtering Bar */}
      <div className="bg-[#0C0C0C] border border-white/10 rounded-3xl p-5 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 text-white">
          <Filter className="w-4 h-4 text-white/60" />
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-white/50">주요 기술 필터</span>
        </div>
        
        <div className="flex flex-wrap gap-1.5 animate-fade-in">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
              selectedTag === null
                ? "bg-white text-black font-extrabold shadow-md"
                : "bg-white/5 border border-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            }`}
          >
            전체 보기 ({data.projects.length})
          </button>
          
          {allProjectTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                selectedTag === tag
                  ? "bg-white text-black font-extrabold shadow-md"
                  : "bg-white/5 border border-white/5 text-white/60 hover:bg-white/10 hover:text-white"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            onClick={() => setSelectedProject(project)}
            className="group bg-[#0C0C0C] border border-white/10 rounded-3xl overflow-hidden shadow-xl hover:border-white/20 hover:shadow-2xl transition-all duration-300 flex flex-col h-full cursor-pointer"
          >
            {/* Project Cover Photo */}
            <div className="relative aspect-video w-full bg-[#121212] overflow-hidden">
              <img
                src={project.imageUrl || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80"}
                alt={project.title}
                className="w-full h-full object-cover filter grayscale brightness-90 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
              
              <div className="absolute top-3 right-3 bg-black/85 backdrop-blur-md px-2.5 py-1 rounded-xl text-[9px] font-mono font-bold tracking-wider text-white/90 shadow-lg border border-white/10">
                {project.period}
              </div>
            </div>

            {/* Core Card Details */}
            <div className="p-5.5 flex-1 flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-mono font-bold mb-1.5">
                  {project.role}
                </div>
                <h4 className="text-base font-bold text-white group-hover:text-white/80 transition-colors">
                  {project.title}
                </h4>
                <p className="text-white/50 text-xs mt-2.5 line-clamp-3 leading-relaxed font-light">
                  {project.description}
                </p>
              </div>

              {/* Tag Badges */}
              <div className="flex flex-wrap gap-1.5 mt-6">
                {project.techStack?.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 bg-white/5 border border-white/5 text-[10px] text-white/60 font-medium rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
                {project.techStack && project.techStack.length > 4 && (
                  <span className="px-2 py-1 bg-white/10 border border-white/15 text-[10px] text-white font-extrabold rounded-lg font-mono">
                    +{project.techStack.length - 4}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <div className="col-span-full bg-[#0C0C0C] border border-white/10 rounded-3xl p-16 text-center text-white/40 font-mono text-xs">
            당해 검색어 요건에 매칭되는 프로젝트 카드가 존재하지 않습니다.
          </div>
        )}
      </div>

      {/* Project Expansion Detail Pop-up modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#0C0C0C] rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative border border-white/10">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 bg-white/5 border border-white/15 p-2 text-white/60 hover:text-white shadow-sm hover:bg-white/10 rounded-full transition-colors z-10 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-video w-full bg-[#121212] overflow-hidden relative">
              <img
                src={selectedProject.imageUrl || "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80"}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-5 left-6 text-white pr-12">
                <span className="text-white/40 text-[10px] font-mono tracking-widest uppercase font-bold">{selectedProject.role}</span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif mt-1.5 text-white">{selectedProject.title}</h3>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs border-b border-white/10 pb-4 font-mono">
                <div>
                  <span className="text-white/40">수행 기간:</span>
                  <span className="ml-1.5 font-semibold text-white/80">{selectedProject.period}</span>
                </div>
                <div>
                  <span className="text-white/40">참여 역할:</span>
                  <span className="ml-1.5 font-semibold text-white/80">{selectedProject.role}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">상세 소개 및 역할 기여</h4>
                <p className="text-white/80 text-sm leading-relaxed whitespace-pre-line font-light">
                  {selectedProject.description}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">사용한 핵심 기술 스택</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.techStack?.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 bg-[#121212] border border-white/10 text-xs text-white/85 font-medium rounded-xl"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                {selectedProject.link ? (
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs text-white hover:underline font-bold"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>저장소 / 프로덕트 웹사이트 바로가기</span>
                  </a>
                ) : (
                  <span className="text-xs text-white/40 font-mono">데모 전용 비공개 프로젝트</span>
                )}
                
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-4 py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl cursor-pointer border border-white/5"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
