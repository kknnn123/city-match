import { notFound } from "next/navigation";
import { decodeAnswers, recommend } from "@/lib/recommend";
import ResultView from "./ResultView";

export default function ResultPage({ params }: { params: { code: string } }) {
  const answers = decodeAnswers(params.code);
  if (!answers) return notFound();

  const { top, alts, userVector } = recommend(answers);
  return <ResultView top={top} alts={alts} userVector={userVector} code={params.code} />;
}

export const dynamic = "force-static";
