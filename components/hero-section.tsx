"use client"

import { motion } from "framer-motion"
import { ArrowRight, BookOpen, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: "easeOut" },
  }),
}

export function HeroSection() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
    >
      {/* Background grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orb */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="inline-flex mb-6"
        >
          <Badge
            className="px-4 py-1.5 text-xs font-medium tracking-widest uppercase border border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#00D4FF] rounded-full"
          >
            <Sparkles className="w-3 h-3 mr-1.5" />
            Vibe Coding Evangelist
          </Badge>
        </motion.div>

        {/* Headline */}
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-balance mb-6"
        >
          <span className="text-[#E8ECF4]">Vibe Coder:</span>
          <br />
          <span className="text-[#E8ECF4]">AI와 함께 </span>
          <span
            className="text-[#00D4FF]"
            style={{ textShadow: "0 0 40px rgba(0,212,255,0.4)" }}
          >
            코딩의 경계
          </span>
          <span className="text-[#E8ECF4]">를</span>
          <br />
          <span className="text-[#E8ECF4]">넓히는 </span>
          <span className="text-[#E8ECF4]">백성진</span>
          <span className="text-[#7A8499]">입니다.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="text-lg md:text-xl text-[#7A8499] leading-relaxed max-w-2xl mx-auto mb-10 text-pretty"
        >
          10년의 IT 경력과 AI 협업 기술을 바탕으로
          <br className="hidden sm:block" />
          혁신적인 웹 솔루션을 구축합니다.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("#projects")}
            className="bg-[#00D4FF] text-[#0D0F14] hover:bg-[#00A8CC] font-semibold px-8 py-3 h-auto rounded-lg text-base group transition-all duration-200"
            style={{ boxShadow: "0 0 30px rgba(0,212,255,0.25)" }}
          >
            내 프로젝트 보기
            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("#projects")}
            className="border border-[#1E2330] bg-transparent text-[#E8ECF4] hover:border-[#00D4FF]/50 hover:bg-[#00D4FF]/5 font-medium px-8 py-3 h-auto rounded-lg text-base group transition-all duration-200"
          >
            <BookOpen className="w-4 h-4 mr-2 text-[#00D4FF]" />
            전자책 확인하기
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-[#3E4559] tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-8 bg-gradient-to-b from-[#00D4FF]/50 to-transparent"
          />
        </motion.div>
      </div>

      {/* Tech tags row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute bottom-24 left-0 right-0 overflow-hidden pointer-events-none"
      >
        <div className="flex justify-center gap-6 flex-wrap px-6">
          {["Next.js", "React", "TypeScript", "AI SDK", "Vibe Coding", "Node.js", "Tailwind CSS"].map((tag) => (
            <span key={tag} className="text-[10px] tracking-widest uppercase text-[#3E4559] font-mono">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
