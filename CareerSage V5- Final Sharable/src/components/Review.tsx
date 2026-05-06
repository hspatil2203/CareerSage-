import React from 'react'
import { useForm } from '../context/FormContext'

export default function Review({ onPrev, onGenerate }: { onPrev: () => void, onGenerate: () => void }) {
  const { state, reset } = useForm()

  const sectionTitleClass = "text-sm font-semibold uppercase tracking-[0.08em] text-slate-700"

  const infoCardClass = "rounded-xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5"

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Review
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Review & Confirm
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Verify your details before generating personalized AI recommendations.
          </p>
        </header>

        <div className="space-y-4 sm:space-y-5">
          <section className={infoCardClass}>
            <h3 className={sectionTitleClass}>Personal</h3>
            <div className="mt-2 text-sm text-slate-700">
              {state.personal.firstName} {state.personal.lastName} — {state.personal.email}
            </div>
            <div className="mt-1 text-sm text-slate-600">
              Education: {state.personal.education} | Experience: {state.personal.experienceYears} years
            </div>
          </section>

          <section className={infoCardClass}>
            <h3 className={sectionTitleClass}>Skills</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {state.skills.length ? state.skills.map(s => (
                <li key={s} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700">
                  {s}
                </li>
              )) : <li className="text-sm text-slate-500">No skills added</li>}
            </ul>
          </section>

          <section className={infoCardClass}>
            <h3 className={sectionTitleClass}>Interests</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {state.interests.length ? state.interests.map(i => (
                <li key={i} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-sm font-medium text-slate-700">
                  {i}
                </li>
              )) : <li className="text-sm text-slate-500">No interests added</li>}
            </ul>
          </section>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            onClick={onPrev}
          >
            Previous
          </button>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              onClick={() => { reset(); alert('Form confirmed — later you can wire this to the backend or Gemini Pro API'); }}
            >
              Confirm & Submit
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              onClick={onGenerate}
            >
              Get Career Recommendations
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
