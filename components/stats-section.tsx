"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Code2, Shield, Sparkles, Trophy, Brain, Rocket } from "lucide-react"

const fadeUpVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
}

function BentoCard({
  children,
  className = "",
  index = 0,
  glowOnHover = false,
}: {
  children: React.ReactNode
  className?: string
  index?: number
  glowOnHover?: boolean
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-60px" })

  return (
    <motion.div
      ref={ref}
      custom={index}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      variants={fadeUpVariant}
      className={`relative rounded-2xl border border-[#1E2330] bg-[#131720] p-6 overflow-hidden group ${glowOnHover ? "hover:border-[#00D4FF]/30 transition-colors duration-300" : ""} ${className}`}
    >
      {glowOnHover && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
          style={{ background: "radial-gradient(circle at 50% 0%, rgba(0,212,255,0.06) 0%, transparent 60%)" }}
        />
      )}
      {children}
    </motion.div>
  )
}

export function StatsSection() {
  return (
    <section id="expertise" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-3">— Professional Stats</p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF4] text-balance">
            경험이 만든 전문성
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

          {/* Large card: 10+ Years */}
          <BentoCard index={0} glowOnHover className="md:col-span-2 md:row-span-1">
            <div className="flex flex-col h-full min-h-[200px]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-[#00D4FF]" />
                </div>
                <span className="text-[#7A8499] text-sm font-medium">IT Industry</span>
              </div>
              <div className="mt-auto">
                <div className="text-6xl md:text-7xl font-bold text-[#E8ECF4] leading-none mb-2"
                  style={{ textShadow: "0 0 60px rgba(0,212,255,0.15)" }}
                >
                  10<span className="text-[#00D4FF]">+</span>
                </div>
                <p className="text-[#7A8499] text-sm">Years of IT Industry Experience</p>
                <p className="text-[#3E4559] text-xs mt-1">Dev · QA · AI-native Development</p>
              </div>
            </div>
          </BentoCard>

          {/* Vibe Coding card */}
          <BentoCard index={1} glowOnHover>
            <div className="flex flex-col h-full min-h-[200px]">
              <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-[#00D4FF]" />
              </div>
              <div className="mt-auto">
                <div className="text-2xl font-bold text-[#00D4FF] mb-2">Vibe Coding</div>
                <p className="text-[#7A8499] text-sm">AI-native 개발 방식의 선구자</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["AI SDK", "Cursor", "Claude"].map((t) => (
                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full border border-[#00D4FF]/20 text-[#00D4FF] font-mono">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Dev experience */}
          <BentoCard index={2} glowOnHover>
            <div className="flex flex-col h-full min-h-[160px]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#131720] border border-[#1E2330] flex items-center justify-center">
                  <Code2 className="w-5 h-5 text-[#7A8499]" />
                </div>
                <span className="text-[#7A8499] text-sm">Development</span>
              </div>
              <div className="mt-auto">
                <div className="text-5xl font-bold text-[#E8ECF4] leading-none mb-2">
                  6<span className="text-[#00D4FF]">yr</span>
                </div>
                <p className="text-[#7A8499] text-sm">Full-Stack Development</p>
                <p className="text-[#3E4559] text-xs mt-1">Web · App · API</p>
              </div>
            </div>
          </BentoCard>

          {/* QA experience */}
          <BentoCard index={3} glowOnHover>
            <div className="flex flex-col h-full min-h-[160px]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-[#131720] border border-[#1E2330] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#7A8499]" />
                </div>
                <span className="text-[#7A8499] text-sm">Quality Assurance</span>
              </div>
              <div className="mt-auto">
                <div className="text-5xl font-bold text-[#E8ECF4] leading-none mb-2">
                  4<span className="text-[#00D4FF]">yr</span>
                </div>
                <p className="text-[#7A8499] text-sm">Quality Assurance</p>
                <p className="text-[#3E4559] text-xs mt-1">Test · Automation · Review</p>
              </div>
            </div>
          </BentoCard>

          {/* Philosophy card */}
          <BentoCard index={4} glowOnHover className="md:col-span-1">
            <div className="flex flex-col h-full min-h-[160px]">
              <div className="w-10 h-10 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center mb-4">
                <Brain className="w-5 h-5 text-[#00D4FF]" />
              </div>
              <div className="mt-auto">
                <blockquote className="text-[#E8ECF4] text-sm leading-relaxed font-medium">
                  "AI는 도구가 아니라<br />협업 파트너입니다."
                </blockquote>
                <p className="text-[#3E4559] text-xs mt-3">— Baek Sung-jin (Tong)</p>
              </div>
            </div>
          </BentoCard>

          {/* Future card */}
          <BentoCard index={5} glowOnHover className="md:col-span-3">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="w-12 h-12 rounded-xl bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center flex-shrink-0">
                <Rocket className="w-6 h-6 text-[#00D4FF]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[#E8ECF4] font-semibold text-lg mb-1">The Ascending Intelligence</h3>
                <p className="text-[#7A8499] text-sm leading-relaxed">
                  개발자와 QA 전문가로서의 깊은 이해를 바탕으로, AI와의 협업을 통해 더 빠르고 정확하며 혁신적인 솔루션을 만들어갑니다. 기술의 경계를 넓히는 것이 사명입니다.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 flex-shrink-0">
                {["Next.js", "TypeScript", "AI/ML", "Vibe Coding"].map((skill) => (
                  <span key={skill} className="text-xs px-3 py-1 rounded-full bg-[#1A1D26] border border-[#1E2330] text-[#7A8499]">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

        </div>
      </div>
    </section>
  )
}
