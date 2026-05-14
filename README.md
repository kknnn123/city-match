# 测测你最适合去全球哪个城市玩

一个移动端 H5 测试小应用：10 题 × 4 选项 → 9 维人格画像 → 30 个候选城市余弦匹配 → 推荐最适合的城市。

## 技术栈

- **Next.js 14**（App Router）+ TypeScript
- **Tailwind CSS**（移动端优先）
- **Framer Motion**（题目切换动画）
- **Lucide React**（图标）
- 数据全部静态化在 `lib/`（MVP 不依赖数据库），可零成本部署到 Vercel。

## 本地运行

```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

建议用手机访问 `http://<你电脑局域网 IP>:3000` 真机体验。

## 目录结构

```
app/
  page.tsx                  # 落地页
  quiz/page.tsx             # 答题页（客户端单页滑动）
  result/[code]/
    page.tsx                # 结果页服务端入口（根据答案码计算）
    ResultView.tsx          # 客户端视图
  layout.tsx, globals.css
lib/
  types.ts                  # 9 个维度 / Question / City 类型
  questions.ts              # 10 道题 + 每个选项的权重
  cities.ts                 # 30 个城市的向量 + 文案
  recommend.ts              # 推荐算法（cosine + 预算软过滤）
```

## 推荐算法逻辑

1. 用户每题选项有一组维度权重（如 `{food: +2, budget: -1}`）。
2. 答完 10 题汇总为 9 维向量，归一化到与城市向量相同的 0~10 区间。
3. 与每个城市的向量计算**余弦相似度**，再按 `budget` 维度差距做**软惩罚**（最多扣 30%）。
4. Top1 为主推荐，Top2~3 作为"你可能也喜欢"。

URL 编码：10 个答案直接拼成字符串（如 `0231203120`）放进 `/result/[code]`，无需服务端存储即可分享。

## 想换 / 加 / 改内容？

- **改题目**：编辑 `lib/questions.ts`，权重直接影响推荐倾向。
- **加城市**：往 `lib/cities.ts` 数组里追加一个对象，给一个 9 维向量、emoji、渐变色和文案即可。
- **调推荐倾向**：在 `lib/recommend.ts` 里调整 `budgetGap` 系数或换成其他相似度。

## 数据库迁移路线（MVP → 生产）

当前数据是硬编码的 TS 文件，**好处**：编辑直接走 Git，无需后台，零成本。
要上后台 / 做数据分析，迁移到 PostgreSQL 即可，schema 建议：

```sql
CREATE TABLE cities (
  id           SERIAL PRIMARY KEY,
  slug         TEXT UNIQUE NOT NULL,
  name_cn      TEXT NOT NULL,
  name_en      TEXT NOT NULL,
  country      TEXT NOT NULL,
  emoji        TEXT NOT NULL,
  gradient     TEXT NOT NULL,
  tagline      TEXT NOT NULL,
  personality  TEXT NOT NULL,
  description  TEXT NOT NULL,
  highlights   JSONB NOT NULL,
  best_months  TEXT NOT NULL,
  budget_level INT  NOT NULL,
  vector       JSONB NOT NULL,              -- {chill: 9, party: 2, ...}
  created_at   TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE questions (
  id       SERIAL PRIMARY KEY,
  order_no INT  NOT NULL,
  title    TEXT NOT NULL,
  emoji    TEXT,
  options  JSONB NOT NULL                   -- [{label, weights}, ...]
);

CREATE TABLE submissions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  answers      JSONB NOT NULL,
  vector       JSONB NOT NULL,
  top_city_id  INT REFERENCES cities(id),
  alt_city_ids INT[],
  user_agent   TEXT,
  ip_hash      TEXT,
  created_at   TIMESTAMPTZ DEFAULT now()
);
```

接口建议：

- `GET /api/cities`、`GET /api/questions`：分别从 DB 读出取代当前的 TS 常量。
- `POST /api/submit`：保存答卷并返回 `submission.id`，结果页改用 `/result/[uuid]`。
- 后续可加管理后台（CRUD 城市/题目、看答题数据分布）。

## 部署

最快路径：把仓库推到 GitHub，连接 [Vercel](https://vercel.com)，导入即可。无环境变量。
