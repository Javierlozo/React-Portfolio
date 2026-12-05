"use client";

import React, { useState } from "react";
import Section from "./ui/Section";
import { buttonPrimary } from "./ui/button";

interface FitResult {
  score: number;
  verdict: string;
  summary: string;
  strengths: string[];
  gaps: string[];
  recommendation: string;
  interviewTips: string[];
}

/** A plain horizontal meter. The number is the content; the bar is a hint. */
function ScoreBar({ score }: { score: number }) {
  return (
    <div>
      <p className="font-display text-5xl font-semibold tracking-tight text-content tabular">
        {score}
        <span className="text-xl font-normal text-content-subtle"> / 100</span>
      </p>
      <div
        className="mt-3 h-1 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800"
        role="meter"
        aria-valuenow={score}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Fit score"
      >
        <div className="h-full rounded-full bg-accent" style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

function ResultList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h4 className="text-[0.9375rem] font-semibold text-content">{title}</h4>
      <ul className="mt-2 space-y-1.5">
        {items.map((s, i) => (
          <li key={i} className="relative pl-5 text-[0.9375rem] leading-relaxed text-content-muted">
            <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-gray-400" />
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function FitAssessment() {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState<FitResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleAssess = async () => {
    if (jobDescription.trim().length < 50) {
      setError("Please paste a full job description (at least 50 characters).");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/fit-assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ jobDescription }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Assessment failed");
      }

      const data: FitResult = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="fit-check" title="Fit Check" note="For hiring managers, founders and recruiters">
      <p className="leading-relaxed text-content-muted">
        Paste a job description and get an honest AI assessment of how
        Luis&apos;s experience maps to the role, gaps included.
      </p>

      <label htmlFor="fit-jd" className="sr-only">Job description</label>
      <textarea
        id="fit-jd"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
        placeholder="Paste a job description"
        rows={6}
        className="mt-5 w-full resize-y rounded-lg border border-gray-300 bg-surface-elevated px-4 py-3 text-[0.9375rem] leading-relaxed text-content placeholder:text-gray-400 focus:border-gray-900 focus:outline-none dark:border-gray-700 dark:focus:border-gray-300"
      />
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="tabular text-sm text-content-subtle">
          {jobDescription.length} characters
        </span>
        <button
          type="button"
          onClick={handleAssess}
          disabled={loading || jobDescription.trim().length < 50}
          className={`${buttonPrimary} disabled:cursor-not-allowed disabled:opacity-40`}
        >
          {loading ? "Checking fit" : "Check fit"}
        </button>
      </div>
      <p className="mt-3 text-sm text-content-subtle">
        Sent to OpenAI to generate the assessment. Not stored here. Do not
        paste anything confidential.{" "}
        <a href="/privacy" className="link">Privacy</a>
      </p>

      {error && (
        <p role="alert" className="mt-3 text-[0.9375rem] text-red-700 dark:text-red-400">
          {error}
        </p>
      )}

      {loading && (
        <p role="status" className="mt-6 text-[0.9375rem] text-content-subtle">
          Reading the job description against the resume. This takes a few seconds.
        </p>
      )}

      {result && (
        <div role="region" aria-label="Fit Check result" className="mt-10 space-y-8 border-t border-divider pt-8">
          <div>
            <ScoreBar score={result.score} />
            <p className="mt-5 text-lg font-semibold text-content">{result.verdict}</p>
            <p className="mt-1 leading-relaxed text-content-muted">{result.summary}</p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <ResultList title="Strengths" items={result.strengths} />
            <ResultList title="Gaps" items={result.gaps} />
          </div>
          <div>
            <h4 className="text-[0.9375rem] font-semibold text-content">Recommendation</h4>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-content-muted">{result.recommendation}</p>
          </div>
          <ResultList title="Interview tips" items={result.interviewTips} />
        </div>
      )}
    </Section>
  );
}
