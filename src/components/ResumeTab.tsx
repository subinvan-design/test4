import { motion } from "motion/react";
import { Briefcase, GraduationCap, CheckCircle2, ChevronRight, User } from "lucide-react";
import { PortfolioData } from "../types";

interface ResumeTabProps {
  data: PortfolioData;
}

export default function ResumeTab({ data }: ResumeTabProps) {
  return (
    <div className="space-y-8 font-sans">
      {/* Deep Intro / About me section */}
      <div className="bg-[#0C0C0C] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] flex items-center gap-2.5 mb-5 select-none">
          <div className="p-1.5 bg-white/5 border border-white/15 text-white/85 rounded-lg">
            <User className="w-4 h-4" />
          </div>
          <span>소개 (About Me)</span>
        </h3>
        <p className="text-[#D0D0D0] leading-relaxed text-sm sm:text-base whitespace-pre-line font-light">
          {data.aboutMe}
        </p>
      </div>

      {/* Skills Grid Section */}
      <div className="bg-[#0C0C0C] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] flex items-center gap-2.5 mb-6 select-none">
          <div className="p-1.5 bg-white/5 border border-white/15 text-white/85 rounded-lg">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span>핵심 역량 및 기술 카테고리 (Skills)</span>
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {data.skillGroups.map((group, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#121212] border border-white/5 hover:border-white/15 hover:bg-[#151515] transition-all duration-300"
            >
              <h4 className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-4.5">
                {group.category}
              </h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1.5 bg-[#0C0C0C] border border-white/10 text-xs text-white/80 font-medium rounded-xl hover:border-white/25 transition duration-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
          {data.skillGroups.length === 0 && (
            <div className="text-white/30 col-span-2 text-center py-6 font-mono text-xs">
              등록된 대분류 기술군이 없습니다.
            </div>
          )}
        </div>
      </div>

      {/* Experience Timeline Section */}
      <div className="bg-[#0C0C0C] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <h3 className="text-sm font-bold text-white uppercase tracking-[0.2em] flex items-center gap-2.5 mb-8 select-none">
          <div className="p-1.5 bg-white/5 border border-white/15 text-white/85 rounded-lg">
            <Briefcase className="w-4 h-4" />
          </div>
          <span>경력 및 학력 연혁 (Timeline)</span>
        </h3>

        <div className="relative border-l border-white/10 ml-3.5 pl-6 sm:pl-8 space-y-10">
          {data.experience.map((exp, idx) => (
            <div key={exp.id} className="relative">
              {/* Timeline Indicator Node */}
              <div className="absolute -left-[30px] sm:-left-[38px] top-1.5 bg-[#050505] border border-white/30 rounded-full w-4 h-4 flex items-center justify-center p-0.5 shadow-md">
                <div className="bg-white/80 rounded-full w-full h-full animate-pulse" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div>
                  <h4 className="text-base font-bold text-white tracking-tight">
                    {exp.organization}
                  </h4>
                  <div className="flex flex-wrap gap-2 items-center mt-1.5 text-xs">
                    <span className="text-white/80 font-semibold">{exp.role}</span>
                    <span className="text-white/20 hidden sm:inline">•</span>
                    <span className="text-white/50 bg-white/5 border border-white/5 px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider">{exp.period}</span>
                  </div>
                </div>
              </div>

              <p className="text-white/70 text-sm mt-3 leading-relaxed font-light">
                {exp.description}
              </p>

              {exp.bullets && exp.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 pl-1">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs text-white/40 leading-relaxed font-light hover:text-white/70 transition-colors">
                      <ChevronRight className="w-3.5 h-3.5 text-white/30 mt-0.5 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {data.experience.length === 0 && (
            <div className="text-white/30 text-center py-6 font-mono text-xs">
              연혁 이력 사항이 비어있습니다. 대시보드에서 등록해 보세요!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
