"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { QUESTIONS } from "@/lib/questions";
import { encodeAnswers } from "@/lib/recommend";

export default function QuizPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const q = QUESTIONS[step];
  const total = QUESTIONS.length;
  const progress = ((step + (answers[step] != null ? 1 : 0)) / total) * 100;

  function choose(optionIndex: number) {
    const next = [...answers];
    next[step] = optionIndex;
    setAnswers(next);

    // 自动下一题（短延迟让用户看到选中态）
    setTimeout(() => {
      if (step < total - 1) {
        setStep(step + 1);
      } else {
        const code = encodeAnswers(next);
        router.push(`/result/${code}`);
      }
    }, 220);
  }

  function back() {
    if (step === 0) {
      router.push("/");
    } else {
      setStep(step - 1);
    }
  }

  return (
    <main className="relative min-h-screen flex flex-col px-6 pt-6 pb-safe">
      {/* 顶部进度条 */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={back}
          aria-label="返回"
          className="text-cream/70 active:scale-95 transition"
        >
          <ChevronLeft size={26} />
        </button>
        <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-neon"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <div className="text-cream/60 text-xs tabular-nums">
          {step + 1}/{total}
        </div>
      </div>

      {/* 题目 + 选项 滑动切换 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.3 }}
          className="flex-1 flex flex-col"
        >
          <div className="text-5xl mb-4">{q.emoji}</div>
          <h2 className="text-2xl font-bold text-cream leading-snug mb-2">
            {q.title}
          </h2>
          <p className="text-cream/40 text-xs mb-8">凭直觉选，别想太多。</p>

          <div className="space-y-3">
            {q.options.map((opt, i) => {
              const selected = answers[step] === i;
              return (
                <button
                  key={i}
                  onClick={() => choose(i)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border transition active:scale-[0.98] ${
                    selected
                      ? "bg-neon border-neon text-cream shadow-lg shadow-neon/30"
                      : "bg-white/5 border-white/10 text-cream/90 hover:bg-white/10"
                  }`}
                >
                  <span className="text-cream/40 mr-2 text-sm">
                    {String.fromCharCode(65 + i)}.
                  </span>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
