"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Train, Sparkles } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-between px-6 pt-16 pb-safe">
      {/* 背景渐变 */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neon/30 via-ink to-sea/20" />
      <div className="pointer-events-none absolute -top-32 -left-20 w-72 h-72 rounded-full bg-neon/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 -right-16 w-72 h-72 rounded-full bg-sun/30 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 mt-10"
      >
        <div className="flex items-center gap-2 text-sun text-sm tracking-widest mb-6">
          <Sparkles size={16} /> 中国小众城市指南 · 2026
        </div>
        <h1 className="text-4xl font-bold leading-tight text-cream">
          别再扎堆挤北上广，
          <br />
          中国还有<span className="text-neon">一座小城</span>
          <br />
          在等你。
        </h1>
        <p className="mt-6 text-cream/70 leading-relaxed">
          10 个问题，3 分钟。
          <br />
          告诉你下一张高铁票，该买去哪。
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative z-10 w-full"
      >
        <div className="grid grid-cols-3 gap-2 mb-8 text-center text-xs text-cream/60">
          <Stat label="小众城市" value="30" />
          <Stat label="问题数" value="10" />
          <Stat label="平均用时" value="3 分钟" />
        </div>

        <Link
          href="/quiz"
          className="block w-full bg-neon hover:bg-neon/90 active:scale-[0.98] transition text-cream font-semibold text-center py-4 rounded-2xl shadow-xl shadow-neon/30"
        >
          <span className="inline-flex items-center gap-2">
            <Train size={18} /> 开始测一测
          </span>
        </Link>
        <p className="text-center text-cream/40 text-xs mt-4">
避开人挤人，找到真正属于你的那座城。
        </p>
      </motion.div>
    </main>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-white/5 backdrop-blur rounded-xl py-3">
      <div className="text-cream text-lg font-bold">{value}</div>
      <div className="text-cream/50 mt-0.5">{label}</div>
    </div>
  );
}
