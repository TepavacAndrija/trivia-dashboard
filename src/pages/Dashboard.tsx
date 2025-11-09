/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";
import { getCategories, getQuestions } from "../services/triviaService";
import type { Category, Question } from "../services/triviaService";
import { CategoryFilter } from "../components/CategoryFilter";
import { StatsCard } from "../components/StatsCard";
import { CategoryBarChart } from "../components/CategoryBarChart";
import { DifficultyPieChart } from "../components/DifficultyPieChart";
import { QuestionList } from "../components/QuestionList";
import { ErrorMessage } from "../components/ErrorMessage";

const ALL_OPTION = { id: -1, name: "All categories" };

function Dashboard() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>(ALL_OPTION.id);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const cats = await getCategories();
        if (!mounted) return;
        setCategories(cats);

        const qs = await getQuestions(50);
        if (!mounted) return;
        setQuestions(qs);
      } catch (err: any) {
        console.error("Error fetching data:", err);
        if (err?.message?.includes("429")) {
          setError("Too many requests to the Trivia API. Wait a moment and try reloading.");
        } else {
          setError("Failed to load data. Check your network or try again.");
        }
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => { mounted = false; };
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedCategoryId === ALL_OPTION.id) return questions;
    const categoryObj = categories.find((c) => c.id === selectedCategoryId);
    if (!categoryObj) return questions;
    return questions.filter((q) => q.category === categoryObj.name);
  }, [questions, categories, selectedCategoryId]);

  const questionsByCategory = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of filteredQuestions) {
      counts.set(q.category, (counts.get(q.category) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [filteredQuestions]);

  const questionsByDifficulty = useMemo(() => {
    const map = { easy: 0, medium: 0, hard: 0 } as Record<string, number>;
    for (const q of filteredQuestions) {
      map[q.difficulty] = (map[q.difficulty] ?? 0) + 1;
    }
    return [
      { name: "easy", value: map.easy },
      { name: "medium", value: map.medium },
      { name: "hard", value: map.hard },
    ];
  }, [filteredQuestions]);

  function handleRetry() {
    setLoading(true);
    setError(null);
    getQuestions(50)
      .then((qs) => setQuestions(qs))
      .catch((err) => setError("Retry failed: " + (err?.message ?? err)))
      .finally(() => setLoading(false));
  }

  return (
    <div style={{ padding: 20, fontFamily: "Inter, system-ui, Arial" }}>
      <h1 style={{ marginBottom: 8 }}>Trivia Dashboard</h1>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
        <CategoryFilter
          categories={categories}
          selectedCategoryId={selectedCategoryId}
          onCategoryChange={setSelectedCategoryId}
          disabled={loading}
        />
        <StatsCard label="Total questions" value={filteredQuestions.length} />
      </div>

      {loading && <div>Loading data…</div>}
      {error && <ErrorMessage message={error} onRetry={handleRetry} />}

      <div style={{ display: "flex", flexDirection:"column", gap: 20 }}>
        <CategoryBarChart data={questionsByCategory} />
        <DifficultyPieChart data={questionsByDifficulty} />
      </div>

      <QuestionList questions={filteredQuestions} maxItems={5} />
    </div>
  );
}

export default Dashboard;