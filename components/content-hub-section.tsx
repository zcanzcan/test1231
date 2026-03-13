"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { PenLine, Users, Lightbulb, ExternalLink, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const activities = [
  {
    icon: PenLine,
    label: "Naver Blog",
    title: "상인의 꿈",
    description: "IT, Vibe Coding, 비즈니스, 그리고 삶에 대한 인사이트를 기록하는 공간입니다.",
    cta: "블로그 방문하기",
    href: "https://blog.naver.com",
    accent: true,
  },
  {
    icon: Users,
    label: "Study Group",
    title: "Vibe Coding 스터디",
    description: "매주 진행되는 AI-native 개발 스터디. 최신 AI 도구와 프롬프트 엔지니어링을 함께 탐구합니다.",
    cta: "스터디 참여하기",
    href: "#contact",
    accent: false,
  },
  {
    icon: Lightbulb,
    label: "Lecture",
    title: "Vibe Coding 강의",
    description: "비개발자부터 현업 개발자까지, AI와 함께하는 개발 방법론을 강의합니다.",
    cta: "강의 문의하기",
    href: "#contact",
    accent: false,
  },
]

export function ContentHubSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <section id="blog" className="py-24 px-6">
      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-3">— Content Hub</p>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF4] text-balance">
              지식을 나누는 공간
            </h2>
            <p className="text-[#7A8499] text-sm max-w-xs text-pretty">
              배운 것을 기록하고 함께 성장합니다
            </p>
          </div>
        </motion.div>

        {/* Activity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {activities.map((activity, i) => {
            const Icon = activity.icon
            return (
              <motion.div
                key={activity.title}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" }}
                className={`relative group rounded-2xl border bg-[#131720] p-6 overflow-hidden transition-all duration-300 hover:border-[#00D4FF]/30 ${
                  activity.accent ? "border-[#00D4FF]/20" : "border-[#1E2330]"
                }`}
              >
                {activity.accent && (
                  <div className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{ background: "radial-gradient(circle at 0% 0%, rgba(0,212,255,0.15) 0%, transparent 60%)" }}
                  />
                )}
                <div className="relative">
                  {/* Icon + label */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${
                      activity.accent
                        ? "bg-[#00D4FF]/10 border-[#00D4FF]/20"
                        : "bg-[#1A1D26] border-[#1E2330]"
                    }`}>
                      <Icon className={`w-5 h-5 ${activity.accent ? "text-[#00D4FF]" : "text-[#7A8499]"}`} />
                    </div>
                    <span className="text-xs font-mono text-[#3E4559] uppercase tracking-wider">
                      {activity.label}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[#E8ECF4] font-semibold text-lg mb-3">
                    {activity.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[#7A8499] text-sm leading-relaxed mb-6">
                    {activity.description}
                  </p>

                  {/* CTA */}
                  <a
                    href={activity.href}
                    target={activity.href.startsWith("http") ? "_blank" : undefined}
                    rel={activity.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors ${
                      activity.accent
                        ? "text-[#00D4FF] hover:text-[#00A8CC]"
                        : "text-[#7A8499] hover:text-[#E8ECF4]"
                    }`}
                  >
                    {activity.cta}
                    {activity.href.startsWith("http") ? (
                      <ExternalLink className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5" />
                    )}
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
