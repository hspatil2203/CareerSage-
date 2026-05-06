import React, { useState } from 'react'
import { useForm } from '../context/FormContext'

export default function InterestsForm({ onPrev, onNext }: { onPrev: () => void, onNext: () => void }) {
  const { state, setInterests } = useForm()
  const [input, setInput] = useState('')
  const [items, setItems] = useState<string[]>(state.interests || [])

  const add = () => {
    const v = input.trim()
    if (!v) return
    if (items.includes(v)) { setInput(''); return }
    setItems(i => [...i, v])
    setInput('')
  }
  const remove = (v: string) => setItems(i => i.filter(x => x !== v))
  const goNext = () => {
    setInterests(items)
    onNext()
  }

  const inputClass =
    "block w-full min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm"

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700"

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Interests
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Capture what motivates you
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Add the topics and domains you enjoy most to improve recommendation quality.
          </p>
        </header>

        <div className="space-y-8">
          <div className="field">
            <label htmlFor="interests-input" className={labelClass}>Add an interest</label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <input
                id="interests-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="e.g., Machine Learning"
                className={inputClass}
              />
              <button
                type="button"
                onClick={add}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto sm:py-3"
              >
                Add
              </button>
            </div>
          </div>

          <div className="field">
            <span className={labelClass}>Interests</span>
            <ul className="flex flex-wrap gap-2">
              {items.map(i => (
                <li key={i}>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 py-1 pl-3 pr-1 text-sm font-medium text-slate-800">
                    {i}
                    <button
                      type="button"
                      className="rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                      onClick={() => remove(i)}
                    >
                      remove
                    </button>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto"
            onClick={onPrev}
          >
            Previous
          </button>
          <button
            type="button"
            className="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto"
            onClick={goNext}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  )
}
