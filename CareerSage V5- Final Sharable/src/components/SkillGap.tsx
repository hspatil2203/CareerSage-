import React, { useState } from "react"
import type { SkillGapResult, CareerRec } from "../services/gemini"
import { getSkillGapAnalysis } from "../services/gemini"

type SkillGapProps = {
  userSkills: string[]
  careerRecommendations: CareerRec[]
  userProfile: any
  onBack: () => void
  onShowJobs: (
    skillGapResults: SkillGapResult[],
    careerRecommendations: CareerRec[]
  ) => void
}

export default function SkillGap({
  userSkills,
  careerRecommendations,
  userProfile,
  onBack,
  onShowJobs
}: SkillGapProps) {
  const [results, setResults] = useState<SkillGapResult[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAnalyze() {
    try {
      setLoading(true)
      setError(null)
      const res = await getSkillGapAnalysis(userSkills, careerRecommendations)
      setResults(res)
    } catch (err: any) {
      console.error("❌ Skill gap error:", err)
      setError("Failed to analyze skills. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  function handleFindJobs() {
    if (results.length === 0) {
      alert("Please run the skill gap analysis first.")
      return
    }
    onShowJobs(results, careerRecommendations)
  }

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        {/* HEADER */}
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Skill Gap
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Identify what you need to learn
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Compare your current skills with industry expectations for each career path.
          </p>
        </header>

        {/* ACTION BUTTON */}
        <div className="mb-6">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            {loading ? "Analyzing..." : "Run Skill Gap Analysis"}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* RESULTS */}
        {results.length > 0 && (
          <div className="space-y-6">

            {results.map((r, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
              >
                <h3 className="text-base font-semibold text-slate-900">
                  {r.career_title}
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  {r.description}
                </p>

                {/* SKILLS YOU HAVE */}
                <div className="mt-4">
                  <p className="text-sm font-semibold text-green-700">
                    Skills you already have
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {r.skills_already_possessed.length > 0
                      ? r.skills_already_possessed.map((s, idx) => (
                          <li
                            key={idx}
                            className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-sm font-medium text-green-800"
                          >
                            {s}
                          </li>
                        ))
                      : <li className="text-sm text-slate-500">None</li>}
                  </ul>
                </div>

                {/* SKILLS MISSING */}
                <div className="mt-4">
                  <p className="text-sm font-semibold text-red-700">
                    Skills you need to learn
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {r.skills_missing.length > 0
                      ? r.skills_missing.map((s, idx) => (
                          <li
                            key={idx}
                            className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-sm font-medium text-red-800"
                          >
                            {s}
                          </li>
                        ))
                      : <li className="text-sm text-slate-500">None</li>}
                  </ul>
                </div>

              </div>
            ))}

            {/* NEXT BUTTON */}
            <div className="pt-6 text-right border-t border-slate-100">
              <button
                onClick={handleFindJobs}
                className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Find Jobs & Internships →
              </button>
            </div>
          </div>
        )}

        {/* FOOTER NAV */}
        <div className="mt-10 border-t border-slate-100 pt-6">
          <button
            onClick={onBack}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Previous
          </button>
        </div>

      </div>
    </div>
  )
}