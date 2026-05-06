import React, { useState, useEffect } from "react"
import { useForm } from "../context/FormContext"
import type { PersonalInfo } from "../types"

type PersonalInfoProps = {
  onNext: (profile: PersonalInfo) => void
}

export default function PersonalInfoForm({ onNext }: PersonalInfoProps) {
  const { state, setPersonal } = useForm()
  const [local, setLocal] = useState<PersonalInfo>(state.personal)

  useEffect(() => {
    setLocal(state.personal)
  }, [state.personal])

  const goNext = () => {
    if (!local.firstName || !local.email) {
      alert("Please provide at least first name and email.")
      return
    }

    setPersonal(local) // update global context
    onNext(local) // pass profile to App.tsx
  }

  const inputClass =
    "block w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700"

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Personal
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Tell us about you
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            We use this to personalize your career analysis. First name and
            email are required to continue.
          </p>
        </header>

        <div className="space-y-5">
          <div className="field">
            <label htmlFor="personal-first-name" className={labelClass}>
              First Name
            </label>
            <input
              id="personal-first-name"
              autoComplete="given-name"
              className={inputClass}
              value={local.firstName}
              onChange={(e) => setLocal({ ...local, firstName: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="personal-last-name" className={labelClass}>
              Last Name
            </label>
            <input
              id="personal-last-name"
              autoComplete="family-name"
              className={inputClass}
              value={local.lastName}
              onChange={(e) => setLocal({ ...local, lastName: e.target.value })}
            />
          </div>

          <div className="field">
            <label htmlFor="personal-email" className={labelClass}>
              Email
            </label>
            <input
              id="personal-email"
              type="email"
              autoComplete="email"
              className={inputClass}
              value={local.email}
              onChange={(e) => setLocal({ ...local, email: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
            <div className="field">
              <label htmlFor="personal-education" className={labelClass}>
                Education
              </label>
              <input
                id="personal-education"
                className={inputClass}
                value={local.education}
                onChange={(e) =>
                  setLocal({ ...local, education: e.target.value })
                }
              />
            </div>
            <div className="field">
              <label htmlFor="personal-experience" className={labelClass}>
                Years of Experience
              </label>
              <input
                id="personal-experience"
                type="number"
                className={inputClass}
                value={local.experienceYears || 0}
                onChange={(e) =>
                  setLocal({
                    ...local,
                    experienceYears: Number(e.target.value),
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex justify-end border-t border-slate-100 pt-6">
          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  )
}
