import { CITIES } from "./cities";
import { QUESTIONS } from "./questions";
import { DIMENSIONS, type Dimension, type Vector, type City, type Recommendation } from "./types";

export function zeroVector(): Vector {
  const v = {} as Vector;
  for (const d of DIMENSIONS) v[d] = 0;
  return v;
}

// 把用户答案（每题选的 index 0..3）汇总为 9 维向量
export function answersToVector(answers: number[]): Vector {
  const v = zeroVector();
  QUESTIONS.forEach((q, i) => {
    const choice = answers[i];
    if (choice == null) return;
    const opt = q.options[choice];
    if (!opt) return;
    for (const [k, w] of Object.entries(opt.weights)) {
      v[k as Dimension] += w as number;
    }
  });
  return v;
}

// 余弦相似度，自动跳过全 0 向量
function cosine(a: Vector, b: Vector): number {
  let dot = 0,
    na = 0,
    nb = 0;
  for (const d of DIMENSIONS) {
    dot += a[d] * b[d];
    na += a[d] * a[d];
    nb += b[d] * b[d];
  }
  if (na === 0 || nb === 0) return 0;
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
}

// 把用户向量从 [-x, +x] 归一到城市同尺度 0~10
function normalizeUserVector(v: Vector): Vector {
  const out = zeroVector();
  for (const d of DIMENSIONS) {
    // 经验缩放：单维理论极值约 ±10，映射到 0~10
    const clamped = Math.max(-10, Math.min(10, v[d]));
    out[d] = (clamped + 10) / 2; // -> 0..10
  }
  return out;
}

export interface RecommendResult {
  top: Recommendation;
  alts: Recommendation[];
  userVector: Vector;
}

export function recommend(answers: number[]): RecommendResult {
  const raw = answersToVector(answers);
  const u = normalizeUserVector(raw);

  // 预算软过滤：用户 budget 很低就惩罚高消费城市，反之亦然
  const ranked: Recommendation[] = CITIES.map<Recommendation>((c: City) => {
    let score = cosine(u, c.vector);
    const budgetGap = Math.abs(u.budget - c.vector.budget); // 0~10
    score = score * (1 - budgetGap * 0.03); // 最多扣 30%
    return { city: c, score };
  }).sort((a, b) => b.score - a.score);

  return {
    top: ranked[0],
    alts: ranked.slice(1, 3),
    userVector: u,
  };
}

// 把答案编码成短字符串放进 URL，例如 "0231203120"
export function encodeAnswers(answers: number[]): string {
  return answers.map((a) => String(a)).join("");
}

export function decodeAnswers(code: string): number[] | null {
  if (!/^[0-3]{10}$/.test(code)) return null;
  return code.split("").map((c) => parseInt(c, 10));
}
