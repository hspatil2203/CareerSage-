import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  getJobRecommendations,
  JobRecommendation
} from "../services/gemini"
import type { CareerRec, SkillGapResult } from "../services/gemini"
import { apiPost } from "../services/api"

type JobResultsProps = {
  userProfile: any
  careerRecommendations: CareerRec[]
  skillGapResults: SkillGapResult[]
  onBack: () => void
}

export default function JobResults({
  userProfile,
  careerRecommendations,
  skillGapResults,
  onBack
}: JobResultsProps) {
  const navigate = useNavigate()

  const [jobs, setJobs] = useState<JobRecommendation[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sessionSaved, setSessionSaved] = useState(false)

  // =========================
  // Fetch Jobs
  // =========================
  useEffect(() => {
    async function fetchJobs() {
      try {
        setLoading(true)
        setError(null)

        const result = await getJobRecommendations(
          userProfile,
          careerRecommendations,
          skillGapResults
        )

        setJobs(result)
      } catch (err: any) {
        console.error("❌ Error fetching jobs:", err)
        setError("Failed to fetch job recommendations. Please try again.")
      } finally {
        setLoading(false)
      }
    }

    if (careerRecommendations.length > 0 && skillGapResults.length > 0) {
      fetchJobs()
    }
  }, [userProfile, careerRecommendations, skillGapResults])

  // =========================
  // Save Session (ONLY ONCE)
  // =========================
  useEffect(() => {
    async function saveSession() {
      try {
        await apiPost("/api/career/session", {
          userProfile,
          recommendations: careerRecommendations,
          skillGapResults,
          jobResults: jobs
        })

        setSessionSaved(true)
      } catch (err) {
        console.error("❌ Failed to save session:", err)
      }
    }

    if (jobs.length > 0 && !sessionSaved) {
      saveSession()
    }
  }, [jobs, sessionSaved, userProfile, careerRecommendations, skillGapResults])

  // =========================
  // UI STATES
  // =========================
  if (loading)
    return (
      <div className="form-step">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 shadow-sm sm:p-8">
          Fetching job & internship matches...
        </div>
      </div>
    )

  if (error)
    return (
      <div className="form-step">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-700 shadow-sm sm:p-8">
          {error}
        </div>
      </div>
    )

  if (jobs.length === 0)
    return (
      <div className="form-step">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500 shadow-sm sm:p-8">
          No job recommendations yet.
          <div className="mt-6">
            <button
              onClick={onBack}
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    )

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        {/* HEADER */}
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Opportunities
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Jobs & Internships for you
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Based on your profile and skill gap, here are relevant opportunities.
          </p>
        </header>

        {/* SESSION SAVED */}
        {sessionSaved && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700">
            Session saved successfully. Your progress has been updated.
          </div>
        )}

        {/* RESULTS */}
        <div className="space-y-6">
          {jobs.map((career, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/60 p-5"
            >
              <h3 className="text-base font-semibold text-slate-900">
                {career.career_title}
              </h3>

              {career.job_listings?.length > 0 ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  {career.job_listings.map((job, jIdx) => (
                    <div
                      key={jIdx}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                    >
                      <p className="font-semibold text-slate-900">
                        {job.job_title}
                      </p>
                      <p className="text-sm text-slate-600">
                        {job.company_name}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2 text-sm">
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
                          Salary: {job.salary_range || "N/A"}
                        </span>
                        <span className="rounded-full bg-indigo-100 px-3 py-1 font-medium text-indigo-700">
                          Match: {job.skill_match_score || "—"}
                        </span>
                      </div>

                      <a
                        href={job.apply_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                      >
                        Apply
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500">
                  No listings found for this role.
                </p>
              )}
            </div>
          ))}
        </div>

        {/* FOOTER ACTIONS */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={onBack}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Previous
          </button>

          <button
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Go to Dashboard
          </button>
        </div>

      </div>
    </div>
  )
}