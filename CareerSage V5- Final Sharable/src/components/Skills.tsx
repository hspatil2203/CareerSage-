import React, { useState } from "react";
import { useForm } from "../context/FormContext";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export default function SkillsForm({
  onPrev,
  onNext,
}: {
  onPrev: () => void;
  onNext: () => void;
}) {
  const { state, setSkills } = useForm();
  const [input, setInput] = useState("");
  const [skills, setLocalSkills] = useState<string[]>(state.skills || []);

  //resume feature addition:
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  //added loading state 👇 :
  const [extracting, setExtracting] = useState(false);

  //added error state:
  const [extractError, setExtractError] = useState("");

  //extraction function:
  const extractTextFromPDF = async (file: File): Promise<string> => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

    let text = "";

    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items.map((item: any) => item.str);
      text += strings.join(" ") + " ";
    }

    const cleanedText = text
      // remove emails
      .replace(/\S+@\S+\.\S+/g, " ")

      // remove urls
      .replace(/https?:\/\/\S+/g, " ")
      .replace(/www\.\S+/g, " ")

      // remove phone numbers
      .replace(/\+?\d[\d\s\-()]{7,}\d/g, " ")

      // collapse spaces
      .replace(/\s+/g, " ")
      .trim();

    return cleanedText;
  };

  //added API Function that calls resume.routes.js to extract skills through gemini:
  const extractSkillsFromBackend = async (text: string): Promise<string[]> => {
    const resp = await fetch("http://localhost:3001/api/extract-skills", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text }),
    });

    if (!resp.ok) {
      throw new Error("Failed to extract skills");
    }

    const data = await resp.json();
    return Array.isArray(data.skills) ? data.skills : [];
  };

  const addSkill = () => {
    const s = input.trim();
    if (!s) return;
    if (skills.includes(s)) {
      setInput("");
      return;
    }
    const newSkills = [...skills, s];
    setLocalSkills(newSkills);
    setInput("");
  };

  const removeSkill = (s: string) => {
    const newSkills = skills.filter((x) => x !== s);
    setLocalSkills(newSkills);
  };

  const goNext = () => {
    setSkills(skills);
    onNext();
  };

  const inputClass =
    "block w-full min-w-0 flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm transition-all duration-200 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 sm:text-sm";

  const labelClass = "mb-1.5 block text-sm font-medium text-slate-700";

  return (
    <div className="form-step">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <header className="mb-8 border-b border-slate-100 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Skills
          </p>
          <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Build your skill profile
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Upload a PDF resume to extract skills automatically, then add or
            remove skills before continuing.
          </p>
        </header>

        <div className="space-y-8">
          <div className="field">
            <label htmlFor="skills-resume" className={labelClass}>
              Upload Resume (PDF)
            </label>
            <div className="rounded-xl border border-slate-300 bg-slate-50/70 p-3 sm:p-4">
              <input
                id="skills-resume"
                type="file"
                accept=".pdf"
                className="block w-full cursor-pointer text-sm text-slate-700 file:mr-4 file:rounded-lg file:border file:border-indigo-100 file:bg-indigo-600 file:px-4 file:py-2.5 file:text-sm file:font-semibold file:text-white hover:file:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                onChange={async (e) => {
                  const file = e.target.files?.[0];

                  if (!file) return;
                  setExtractError("");
                  try {
                    setResumeFile(file);
                    setExtracting(true);

                    const text = await extractTextFromPDF(file);
                    console.log(text);
                    const extractedSkills = await extractSkillsFromBackend(text);

                    setLocalSkills((prev) => {
                      const merged = [...prev, ...extractedSkills];

                      return [...new Set(merged)];
                    });
                  } catch (error) {
                    console.error(error);
                    setExtractError(
                      "AI service is busy right now. Please retry in a moment, or add skills manually.",
                    );
                  } finally {
                    setExtracting(false);
                  }
                }}
              />
            </div>
            {resumeFile && (
              <p className="mt-2 text-sm text-slate-600">
                Selected: {resumeFile.name}
              </p>
            )}

            {extracting && (
              <p className="mt-2 text-sm text-slate-500">
                Analyzing resume and detecting skills...
              </p>
            )}

            {!extracting && resumeFile && skills.length > 0 && (
              <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
                {skills.length} skills identified from your resume
              </p>
            )}

            {extractError && (
              <div
                className="mt-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                role="alert"
              >
                {extractError}
              </div>
            )}
          </div>

          <div className="field">
            <label htmlFor="skills-add-input" className={labelClass}>
              Add a skill (press Add)
            </label>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
              <input
                id="skills-add-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g., Python"
                className={inputClass}
              />
              <button
                type="button"
                onClick={addSkill}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:w-auto sm:py-3"
              >
                Add
              </button>
            </div>
          </div>

          <div className="field">
            <span className={labelClass}>Skills added</span>
            <ul className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <li key={s}>
                  <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 py-1 pl-3 pr-1 text-sm font-medium text-slate-800">
                    {s}
                    <button
                      type="button"
                      className="rounded-full bg-indigo-600 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-white transition-colors hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                      onClick={() => removeSkill(s)}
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
  );
}
