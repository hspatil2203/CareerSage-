import React, { useEffect, useState } from 'react'
import type { CareerRec } from '../services/gemini'
import { getCareerRecommendations } from '../services/gemini'
import { useForm } from '../context/FormContext'

interface CareerRecommendationsProps {
  onBack: () => void
  onNext?: (skills: string[], recs: CareerRec[]) => void
}

export default function CareerRecommendations({ onBack, onNext }: CareerRecommendationsProps) {
  const { state } = useForm()
  const [loading, setLoading] = useState(false)
  const [recs, setRecs] = useState<CareerRec[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function run() {
      if (loading) return
      setLoading(true)
      setError(null)
      try {
        const results = await getCareerRecommendations(state)
        setRecs(results)
      } catch (e: any) {
        setError(e.message || String(e))
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

        {/* HEADER */}
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Recommendations
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Career paths tailored for you
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Based on your profile, here are the most suitable career directions along with reasoning.
          </p>
        </header>

        {/* STATES */}
        {loading && (
          <div className="text-sm text-slate-500">
            Generating recommendations...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* RESULTS */}
        {recs && (
          <div className="space-y-4">
            {recs.map((r, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-base font-semibold text-slate-900">
                    {r.career_title}
                  </h3>

                  {typeof r.confidence === 'number' && (
                    <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {Math.round(r.confidence * 100)}%
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm text-slate-600">
                  {r.description}
                </p>

                <div className="mt-3 text-sm text-slate-700">
                  <span className="font-semibold">Why this fits:</span>{' '}
                  {r.reason}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ACTIONS */}
        <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            disabled={loading}
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Previous
          </button>

          {onNext && recs && (
            <button
              onClick={() => onNext(state.skills, recs)}
              disabled={loading}
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Next → Skill Gap Analysis
            </button>
          )}
        </div>

      </div>
    </div>
  )
}