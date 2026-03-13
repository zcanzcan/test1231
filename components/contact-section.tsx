"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { Send, Github, MessageCircle, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

// Naver Blog icon as SVG
function NaverIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727v12.845z" />
    </svg>
  )
}

// Threads icon
function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 192 192" fill="currentColor" aria-hidden="true">
      <path d="M141.537 88.988a66.667 66.667 0 0 0-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1h-.34c-14.986 0-27.449 6.396-35.12 18.036l13.779 9.452c5.73-8.695 14.724-10.548 21.348-10.548h.229c8.249.053 14.474 2.452 18.503 7.129 2.932 3.405 4.893 8.111 5.864 14.05-7.314-1.243-15.224-1.626-23.68-1.14-23.82 1.371-39.134 15.264-38.105 34.568.522 9.792 5.4 18.216 13.735 23.719 7.047 4.652 16.124 6.927 25.557 6.412 12.458-.683 22.231-5.436 29.049-14.127 5.178-6.6 8.453-15.153 9.899-25.93 5.937 3.583 10.337 8.298 12.767 13.966 4.132 9.635 4.373 25.468-8.546 38.376-11.319 11.308-24.925 16.2-45.488 16.351-22.809-.169-40.06-7.484-51.275-21.742C35.236 139.966 29.808 120.682 29.605 96c.203-24.682 5.63-43.966 16.133-57.317C56.954 24.425 74.206 17.11 97.015 16.94c22.975.17 40.526 7.52 52.171 21.847 5.71 7.026 9.98 15.956 12.737 26.62l16.198-4.32c-3.381-12.399-8.766-23.094-16.07-31.88C147.434 12.166 125.507 2.417 97.08 2.196h-.113C68.603 2.417 46.91 12.198 32.126 28.765 19.002 43.61 12.202 64.875 12 96.002v.056c.202 31.127 7.002 52.392 20.126 67.237C46.91 179.857 68.603 189.638 96.967 189.86h.113c25.247-.173 43.08-6.82 57.73-21.457 19.011-18.998 18.441-42.713 12.168-57.23-4.617-10.764-13.457-19.43-25.441-24.185Zm-44.23 42.69c-10.426.583-21.25-4.097-21.82-14.146-.427-8.014 5.702-16.967 24.117-18.028 2.108-.122 4.174-.181 6.202-.181 6.145 0 11.88.56 17.088 1.632-1.945 24.493-15.71 30.157-25.587 30.723Z" />
    </svg>
  )
}

const socialLinks = [
  {
    label: "Naver Blog",
    href: "https://blog.naver.com",
    icon: NaverIcon,
    ariaLabel: "네이버 블로그 방문하기",
  },
  {
    label: "Threads",
    href: "https://threads.net",
    icon: ThreadsIcon,
    ariaLabel: "Threads 방문하기",
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: Github,
    ariaLabel: "GitHub 방문하기",
  },
]

export function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate form submit
    setSubmitted(true)
  }

  return (
    <>
      <section id="contact" className="py-24 px-6" ref={ref}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <p className="text-[#00D4FF] text-xs font-mono tracking-widest uppercase mb-3">— Get in Touch</p>
            <h2 className="text-3xl md:text-4xl font-bold text-[#E8ECF4] text-balance">
              함께 만들어갈 수 있습니다
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Left: Info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.5, ease: "easeOut" }}
              className="flex flex-col gap-8"
            >
              <p className="text-[#7A8499] text-base leading-relaxed">
                프로젝트 협업, 강의 요청, 또는 단순한 인사든 무엇이든 환영합니다. AI와 함께하는 개발에 관심이 있다면 언제든지 연락해 주세요.
              </p>

              {/* Social links */}
              <div>
                <p className="text-xs font-mono text-[#3E4559] uppercase tracking-wider mb-4">소셜 채널</p>
                <div className="flex flex-col gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.ariaLabel}
                        className="flex items-center gap-3 p-3 rounded-xl border border-[#1E2330] bg-[#131720] hover:border-[#00D4FF]/30 hover:bg-[#00D4FF]/5 transition-all duration-200 group"
                      >
                        <div className="w-8 h-8 rounded-lg bg-[#1A1D26] border border-[#1E2330] flex items-center justify-center group-hover:border-[#00D4FF]/20 transition-colors">
                          <Icon className="w-4 h-4 text-[#7A8499] group-hover:text-[#00D4FF] transition-colors" />
                        </div>
                        <span className="text-sm text-[#7A8499] group-hover:text-[#E8ECF4] transition-colors">
                          {social.label}
                        </span>
                      </a>
                    )
                  })}
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.5, ease: "easeOut" }}
            >
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl border border-[#00D4FF]/20 bg-[#131720]">
                  <div className="w-14 h-14 rounded-2xl bg-[#00D4FF]/10 border border-[#00D4FF]/30 flex items-center justify-center mb-4">
                    <MessageCircle className="w-6 h-6 text-[#00D4FF]" />
                  </div>
                  <h3 className="text-[#E8ECF4] font-semibold text-lg mb-2">메시지를 받았습니다!</h3>
                  <p className="text-[#7A8499] text-sm">빠른 시일 내로 답변 드리겠습니다.</p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="p-6 rounded-2xl border border-[#1E2330] bg-[#131720] flex flex-col gap-5"
                >
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="name" className="text-[#7A8499] text-xs font-mono tracking-wide uppercase">
                      이름
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      required
                      placeholder="홍길동"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="bg-[#1A1D26] border-[#1E2330] text-[#E8ECF4] placeholder:text-[#3E4559] focus-visible:ring-[#00D4FF]/30 focus-visible:border-[#00D4FF]/50 rounded-lg"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="email" className="text-[#7A8499] text-xs font-mono tracking-wide uppercase">
                      이메일
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      placeholder="hello@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="bg-[#1A1D26] border-[#1E2330] text-[#E8ECF4] placeholder:text-[#3E4559] focus-visible:ring-[#00D4FF]/30 focus-visible:border-[#00D4FF]/50 rounded-lg"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <Label htmlFor="message" className="text-[#7A8499] text-xs font-mono tracking-wide uppercase">
                      메시지
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={5}
                      placeholder="안녕하세요! 협업 제안이 있습니다..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="bg-[#1A1D26] border-[#1E2330] text-[#E8ECF4] placeholder:text-[#3E4559] focus-visible:ring-[#00D4FF]/30 focus-visible:border-[#00D4FF]/50 rounded-lg resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    className="bg-[#00D4FF] text-[#0D0F14] hover:bg-[#00A8CC] font-semibold rounded-lg h-11 group transition-all duration-200"
                    style={{ boxShadow: "0 0 20px rgba(0,212,255,0.2)" }}
                  >
                    메시지 보내기
                    <Send className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#1E2330] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-[#00D4FF]/10 border border-[#00D4FF]/30 flex items-center justify-center">
              <Zap className="w-3.5 h-3.5 text-[#00D4FF]" />
            </div>
            <span className="text-sm font-medium text-[#7A8499]">The Ascending Intelligence</span>
          </div>
          <p className="text-xs text-[#3E4559] text-center">
            © 2026 The Ascending Intelligence. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.ariaLabel}
                  className="text-[#3E4559] hover:text-[#00D4FF] transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>
      </footer>
    </>
  )
}
