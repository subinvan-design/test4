import { motion } from "motion/react";
import { Mail, Github, Linkedin, BookOpen, Edit3, Settings, Coffee, Award, Calendar, GitCommit } from "lucide-react";
import { PortfolioData } from "../types";

interface ProfileHeaderProps {
  data: PortfolioData;
  onEditClick: () => void;
  isEditing: boolean;
}

export default function ProfileHeader({ data, onEditClick, isEditing }: ProfileHeaderProps) {
  return (
    <div className="relative mb-8 bg-[#0C0C0C] border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden">
      {/* Decorative top accent - subtle dark gray/white line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-neutral-800 via-neutral-400 to-neutral-800 opacity-60" />
      
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 mt-2">
        {/* Profile Avatar Frame */}
        <div className="relative group">
          <div className="absolute -inset-1.5 bg-gradient-to-r from-neutral-800 to-neutral-400 rounded-2xl blur-md opacity-20 group-hover:opacity-40 transition duration-500" />
          <div className="relative w-32 h-32 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border border-white/10 bg-[#121212] flex-shrink-0 shadow-xl">
            <img
              src={data.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80"}
              alt={data.name}
              className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-500"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // Return default avatar on image load failure safely
                (e.currentTarget as HTMLImageElement).src = "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80";
              }}
            />
          </div>
        </div>

        {/* Name and Professional Summary details */}
        <div className="flex-1 text-center lg:text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-center lg:justify-between gap-4">
            <div>
              <h1 id="portfolio-owner-name" className="text-3.5xl font-bold tracking-tight text-white font-serif">
                {data.name}
              </h1>
              <p className="text-white/40 font-light text-sm uppercase tracking-[0.25em] mt-1.5 font-sans">
                {data.role}
              </p>
            </div>
            
            <button
              id="edit-profile-toggle"
              onClick={onEditClick}
              className={`flex items-center gap-2 px-4.5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider transition-all focus:outline-none cursor-pointer border ${
                isEditing
                  ? "bg-rose-950/20 text-rose-350 border-rose-800/40 hover:bg-rose-900/30"
                  : "bg-white/5 text-white border-white/10 hover:bg-white/15"
              }`}
            >
              {isEditing ? (
                <>
                  <Settings className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>편집 닫기</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>정보 커스텀하기</span>
                </>
              )}
            </button>
          </div>

          <p className="text-white/70 mt-4 leading-relaxed max-w-2xl text-sm sm:text-base font-light">
            {data.bio}
          </p>

          {/* Social Icons & Contact links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-6">
            {data.socials.email && (
              <a
                href={`mailto:${data.socials.email}`}
                className="flex items-center gap-2 text-xs text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full border border-white/5 hover:border-white/10 transition-colors"
                title="이메일 문의"
              >
                <Mail className="w-3.5 h-3.5 text-white/60" />
                <span className="font-mono">{data.socials.email}</span>
              </a>
            )}
            
            {data.socials.github && (
              <a
                href={data.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full border border-white/5 hover:border-white/10 transition-colors"
                title="GitHub 바로가기"
              >
                <Github className="w-3.5 h-3.5 text-white/60" />
                <span className="font-mono">GitHub</span>
              </a>
            )}

            {data.socials.linkedin && (
              <a
                href={data.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full border border-white/5 hover:border-white/10 transition-colors"
                title="LinkedIn 바로가기"
              >
                <Linkedin className="w-3.5 h-3.5 text-white/60" />
                <span className="font-mono">LinkedIn</span>
              </a>
            )}

            {data.socials.blog && (
              <a
                href={data.socials.blog}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-white/50 hover:text-white bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-full border border-white/5 hover:border-white/10 transition-colors"
                title="기술 블로그"
              >
                <BookOpen className="w-3.5 h-3.5 text-white/60" />
                <span className="font-mono">Blog</span>
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Metrics/Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-white/10 text-white">
        <div className="flex items-center gap-3.5 p-3.5 bg-[#121212]/70 rounded-2xl border border-white/5">
          <div className="p-2 bg-white/5 border border-white/10 text-white/80 rounded-xl">
            <Award className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="text-xl font-bold font-sans">+{data.stats.experienceYears}년</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono font-medium">활동 연수</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-3.5 bg-[#121212]/70 rounded-2xl border border-white/5">
          <div className="p-2 bg-white/5 border border-white/10 text-white/80 rounded-xl">
            <Calendar className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="text-xl font-bold font-sans">+{data.stats.projectsCount}개</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono font-medium">수행 프로젝트</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-3.5 bg-[#121212]/70 rounded-2xl border border-white/5">
          <div className="p-2 bg-white/5 border border-white/10 text-white/80 rounded-xl">
            <Coffee className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="text-xl font-bold font-sans">{data.stats.coffeeCups}잔</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono font-medium">소비 커피</div>
          </div>
        </div>

        <div className="flex items-center gap-3.5 p-3.5 bg-[#121212]/70 rounded-2xl border border-white/5">
          <div className="p-2 bg-white/5 border border-white/10 text-white/80 rounded-xl">
            <GitCommit className="w-4.5 h-4.5" />
          </div>
          <div>
            <div className="text-xl font-bold font-sans">+{data.stats.contributions}회</div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider font-mono font-medium">깃헙 커밋</div>
          </div>
        </div>
      </div>
    </div>
  );
}
