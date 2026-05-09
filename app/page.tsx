"use client";

import { useState } from "react";
import CodeInput from "@/components/CodeInput";
import ReviewOutput from "@/components/ReviewOutput";
import { type Language } from "@/lib/types";

export default function Home() {
  const [review, setReview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleReview(code: string, language: Language, context: string) {
    setReview("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, context }),
      });

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      if (!res.body) return;

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        setReview((prev) => prev + decoder.decode(value));
      }
    } catch (err) {
      setError("Something went wrong generating the review. Check your API key and try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <header>
          <h1 className="text-3xl font-bold">Code Review Agent</h1>
          <p className="text-muted-foreground mt-1">
            Senior engineer perspective. Structured. Opinionated.
          </p>
        </header>

        <CodeInput onSubmit={handleReview} loading={loading} />

        {error && (
          <p className="text-sm text-red-400 border border-red-900 rounded-lg px-4 py-3">
            {error}
          </p>
        )}

        {(review || loading) && (
          <ReviewOutput content={review} loading={loading} />
        )}
      </div>
    </main>
  );
}
