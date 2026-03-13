"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { BookOpen, Globe2, Library, BrainCircuit, ArrowUpRight, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    id: 1,
    featured: true,
    icon: BookOpen,
    iconBg: "bg-[#00D4FF]/10",
    iconColor: "text-[#00D4FF]",
    badge: "E-Book",
    badgeColor: "border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#00D4FF]",
    title: "카톡보다 쉽게 만드는\n내 홈페이지",
    description:
      "비개발자도 AI와 함께 누구나 자신만의 홈페이지를 만들 수 있도록 안내하는 실용 전자책. Vibe Coding 방법론을 적용한 입문서.",
    tags: ["Vibe Coding", "No-Code", "AI", "Next.js"],
    link: "#",
  },
  {
    id: 2,
    featured: false,
    icon: Globe2,
    iconBg: "bg-[#1A1D26]",
    iconColor: "text-[#7A8499]",
    badge: "AI App",
    badgeColor: "border-[#1E2330] bg-[#1A1D26] text-[#7A8499]",
    title: "Global Biz Talk",
    description:
      "AI를 활용한 비즈니스 영어·일본어 학습 앱. 실전 비즈니스 상황별 대화 학습과 AI 피드백을 제공합니다.",
    tags: ["AI SDK", "Language Learning", "React Native"],
    link: "#",
  },
  {
    id: 3,
    featured: false,
    icon: Library,
    iconBg: "bg-[#1A1D26]",
    iconColor: "text-[#7A8499]",
    badge: "Web App",
    badgeColor: "border-[#1E2330] bg-[#1A1D26] text-[#7A8499]",
    title: "My Own Library",
    description:
      "나만의 독서 기록과 책 컬렉션을 관리하는 개인 도서 관리 웹 앱. 독서 통계와 리뷰 기능을 포함합니다.",
    tags: ["Next.js", "Supabase", "Tailwind"],
    link: "#",
  },
  {
    id: 4,
    featured: false,
    icon: BrainCircuit,
    iconBg: "bg-[#1A1D26]",
    iconColor: "text-[#7A8499]",
    badge: "AI Tool",
    badgeColor: "border-[#1E2330] bg-[#1A1D26] text-[#7A8499]",
    title: "AI Career Coach",
    description:
      "경력직 전문가를 위한 AI 커리어 관리 서비스. 이력서 최적화, 면접 준비, 경력 전략 수립을 AI가 지원합니다.",
    tags: ["AI", "Career", "TypeScript", "OpenAI"],
    link: "#",
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })
  const Icon = project.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5, ease: "easeOut" }}
      className={`relative group rounded-2xl border bg-[#131720] overflow-hidden transition-all duration-300 hover:border-[#00D4FF]/30 ${
        project.featured ? "border-[#00D4FF]/20" : "border-[#1E2330]"
      }`}
    >
      {/* Featured glow */}
      {project.featured && (
        <div className="absolute inset-0 opacity-30 pointer-events-none"
          style={{ background: "radial-gradient(circle at 0% 0%, rgba(0,212,255,0.12) 0%, transparent 60%)" }}
        />
      )}

      {/* Hover glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,212,255,0.05) 0%, transparent 60%)" }}
      />

      <div className="relative p-6">
        {/* Top row */}
        <div className="flex items-start justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className={`w-11 h-11 rounded-xl ${project.iconBg} border border-[#1E2330] flex items-center justify-center flex-shrink-0`}>
              <Icon className={`w-5 h-5 ${project.iconColor}`} />
            </div>
            <Badge className={`text-[10px] px-2.5 py-0.5 border font-medium rounded-full ${project.badgeColor}`}>
              {project.badge}
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            {project.featured && (
              <div className="flex items-center gap-1 text-[10px] text-[#00D4FF] font-mono">
                <Star className="w-3 h-3 fill-[#00D4FF]" />
                Featured
              </div>
            )}
            <a
              href={project.link}
              className="w-7 h-7 rounded-lg border border-[#1E2330] bg-[#1A1D26] flex items-center justify-center text-[#3E4559] hover:text-[#00D4FF] hover:border-[#00D4FF]/30 transition-colors"
              aria-label={`${project.title} 바로가기`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-[#E8ECF4] font-semibold text-lg leading-snug mb-3 whitespace-pre-line">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-[#7A8499] text-sm leading-relaxed mb-5">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2.5 py-1 rounded-md bg-[#1A1D26] border border-[#1E2330] text-[#7A8499] font-mono"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-3">— Key Projects</p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF4] text-balance">
              만들어온 것들
            </h2>
            <p className="text-[#7A8499] text-sm max-w-xs text-pretty">
              AI와 협업하여 실제 가치를 창출하는 프로젝트들
            </p>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
