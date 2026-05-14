"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Wallet, Share2, RotateCcw } from "lucide-react";
import type { Recommendation, Vector, Dimension } from "@/lib/types";
import { DIMENSIONS } from "@/lib/types";

const DIM_LABEL: Record<Dimension, string> = {
  chill: "松弛",
  party: "蹦迪",
  culture: "文化",
  nature: "自然",
  food: "吃货",
  shopping: "购物",
  budget: "预算",
  adventure: "冒险",
  aesthetic: "出片",
};

interface Props {
  top: Recommendation;
  alts: Recommendation[];
  userVector: Vector;
  code: string;
}

export default function ResultView({ top, alts, userVector, code }: Props) {
  const { city } = top;

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = `我最适合去 ${city.nameCn}！${city.tagline}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: "我的旅行人格", text, url });
      } catch {}
    } else {
      try {
        await navigator.clipboard.writeText(`${text} ${url}`);
        alert("已复制分享链接");
      } catch {
        alert(url);
      }
    }
  }

  // 找出用户最高的 3 个维度
  const topDims = [...DIMENSIONS]
    .sort((a, b) => userVector[b] - userVector[a])
    .slice(0, 3);

  return (
    <main className="relative min-h-screen pb-safe">
      {/* Hero 卡片 */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`relative px-6 pt-10 pb-8 bg-gradient-to-br ${city.gradient}`}
      >
        <div className="text-ink/60 text-xs tracking-widest mb-2">
          你的城市人格 · {city.nameEn.toUpperCase()}
        </div>
        <div className="flex items-end gap-3 mb-4">
          <div className="text-7xl">{city.emoji}</div>
          <div className="pb-2">
            <h1 className="text-4xl font-extrabold text-ink leading-none">
              {city.nameCn}
            </h1>
            <div className="text-ink/60 text-sm mt-1">{city.country}</div>
          </div>
        </div>
        <p className="text-ink font-semibold text-lg leading-snug">
          {city.tagline}
        </p>
      </motion.section>

      {/* 人格描述 */}
      <section className="px-6 py-8">
        <div className="inline-block bg-neon/20 text-neon text-xs px-3 py-1 rounded-full mb-3">
          {city.personality}
        </div>
        <p className="text-cream/90 leading-loose text-[15px]">
          {city.description}
        </p>
      </section>

      {/* 三个标签 */}
      <section className="px-6 mb-6 flex flex-wrap gap-2">
        {topDims.map((d) => (
          <span
            key={d}
            className="bg-white/10 text-cream/80 text-xs px-3 py-1.5 rounded-full"
          >
            #{DIM_LABEL[d]}
          </span>
        ))}
      </section>

      {/* 必做 */}
      <section className="px-6 mb-8">
        <h3 className="text-cream/60 text-xs tracking-widest mb-3">
          你到了一定要做
        </h3>
        <ul className="space-y-2">
          {city.highlights.map((h, i) => (
            <li
              key={i}
              className="flex items-start gap-3 bg-white/5 rounded-xl px-4 py-3"
            >
              <span className="text-neon text-sm mt-0.5">0{i + 1}</span>
              <span className="text-cream/90 text-sm">{h}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 实用信息 */}
      <section className="px-6 mb-8 grid grid-cols-2 gap-3">
        <InfoCard
          icon={<Calendar size={16} />}
          label="最佳前往"
          value={city.bestMonths}
        />
        <InfoCard
          icon={<Wallet size={16} />}
          label="预算档"
          value={"💴".repeat(city.budgetLevel)}
        />
      </section>

      {/* 备选 */}
      {alts.length > 0 && (
        <section className="px-6 mb-10">
          <h3 className="text-cream/60 text-xs tracking-widest mb-3">
            你可能也会喜欢
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {alts.map((a) => (
              <div
                key={a.city.slug}
                className={`relative rounded-2xl p-4 bg-gradient-to-br ${a.city.gradient} overflow-hidden`}
              >
                <div className="text-3xl mb-2">{a.city.emoji}</div>
                <div className="text-ink font-bold">{a.city.nameCn}</div>
                <div className="text-ink/60 text-xs mt-0.5 line-clamp-2">
                  {a.city.tagline}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 操作按钮 */}
      <section className="px-6 space-y-3">
        <button
          onClick={share}
          className="w-full bg-neon text-cream font-semibold py-4 rounded-2xl active:scale-[0.98] transition shadow-lg shadow-neon/30 inline-flex items-center justify-center gap-2"
        >
          <Share2 size={18} /> 分享我的城市
        </button>
        <Link
          href="/quiz"
          className="w-full bg-white/10 text-cream font-medium py-4 rounded-2xl active:scale-[0.98] transition inline-flex items-center justify-center gap-2"
        >
          <RotateCcw size={18} /> 再测一次
        </Link>
        <div className="text-center text-cream/30 text-xs pt-4">
          结果代码 · {code}
        </div>
      </section>
    </main>
  );
}

function InfoCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-white/5 rounded-2xl p-4">
      <div className="flex items-center gap-1.5 text-cream/50 text-xs mb-1">
        {icon}
        {label}
      </div>
      <div className="text-cream font-medium text-sm">{value}</div>
    </div>
  );
}
