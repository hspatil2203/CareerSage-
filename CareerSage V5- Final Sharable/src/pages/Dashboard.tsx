import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { apiGet } from "../services/api";


export const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [history, setHistory] = useState<any[]>([]);
  const [progress, setProgress] = useState<any | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handleLogout = () => {
    navigate("/");

    setTimeout(() => {
      logout();
    }, 0);
  };

  // =========================
  // Fetch History
  // =========================
  const fetchHistory = async () => {
    try {
      setLoadingHistory(true);
      const data = await apiGet("/api/career/history");
      setHistory(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoadingHistory(false);
    }
  };

  // =========================
  // Fetch Progress
  // =========================
  const fetchProgress = async () => {
    try {
      setLoadingProgress(true);
      const data = await apiGet("/api/career/progress");
      setProgress(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoadingProgress(false);
    }
  };

  useEffect(() => {
    fetchHistory();
    fetchProgress();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <span className="text-xl font-bold tracking-tight text-indigo-600">
            CareerSage
          </span>

          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">
              Welcome, {user?.name}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 hover:bg-slate-100 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN */}
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {error && (
          <div
            className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm"
            role="alert"
          >
            {error}
          </div>
        )}

        {/* CARD 1 — Run Analysis */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/50">
          <div className="border-b border-slate-100 bg-gradient-to-br from-indigo-50/80 to-white px-6 py-8 sm:px-8 sm:py-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Run Career Analysis
                </h2>
                <p className="text-base leading-relaxed text-slate-600">
                  Trigger Phase 1–4 AI pipeline and generate recommendations.
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate("/app")}
                className="inline-flex shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Start Analysis
              </button>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* CARD 2 — History */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 sm:p-8">
            <div className="mb-6 border-b border-slate-100 pb-5">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Session History
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Past analyses and top career picks
              </p>
            </div>

            {loadingHistory && (
              <div className="space-y-4" aria-hidden>
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <div className="mb-3 h-4 w-2/3 rounded bg-slate-200" />
                    <div className="mb-2 h-3 w-full rounded bg-slate-200" />
                    <div className="h-3 w-1/2 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            )}

            {!loadingHistory && history.length === 0 && (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-10 text-center">
                <p className="text-sm text-slate-600">No sessions found yet.</p>
              </div>
            )}

            {!loadingHistory && history.length > 0 && (
              <ul className="divide-y divide-slate-100">
                {history.map((session) => (
                  <li key={session.sessionId} className="py-4 first:pt-0">
                    <div className="rounded-xl border border-slate-100 bg-slate-50/40 p-4 transition-colors hover:bg-slate-50">
                      <p className="text-sm font-semibold text-slate-900">
                        Top Career: {session.topCareer}
                      </p>
                      <div className="mt-3 flex flex-col gap-1 text-xs text-slate-500 sm:flex-row sm:items-center sm:gap-x-4">
                        <span>
                          Date:{" "}
                          {new Date(session.createdAt).toLocaleString()}
                        </span>
                        <span className="hidden sm:inline">·</span>
                        <span>
                          Total Suggestions:{" "}
                          {session.totalCareersSuggested}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* CARD 3 — Progress */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/50 sm:p-8">
            <div className="mb-6 border-b border-slate-100 pb-5">
              <h2 className="text-lg font-semibold tracking-tight text-slate-900">
                Progress Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Key metrics from your sessions
              </p>
            </div>

            {loadingProgress && (
              <div className="grid grid-cols-2 gap-4" aria-hidden>
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="animate-pulse rounded-xl border border-slate-100 bg-slate-50/80 p-4"
                  >
                    <div className="mb-2 h-3 w-1/2 rounded bg-slate-200" />
                    <div className="h-6 w-3/4 rounded bg-slate-200" />
                  </div>
                ))}
              </div>
            )}

            {!loadingProgress && progress && progress.totalSessions === 0 && (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-6 py-10 text-center">
                <p className="text-sm text-slate-600">No progress data yet.</p>
              </div>
            )}

            {!loadingProgress &&
              progress &&
              progress.totalSessions > 0 && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-slate-100 bg-indigo-50/50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                      Total Sessions
                    </p>
                    <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
                      {progress.totalSessions}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Stability
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {progress.careerProgress.stability}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Consistency Score
                    </p>
                    <p className="mt-2 text-lg font-semibold tabular-nums text-slate-900">
                      {progress.careerProgress.consistencyScore}%
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Skill Gap Trend
                    </p>
                    <p className="mt-2 text-lg font-semibold text-slate-900">
                      {progress.skillGapProgress.trend}
                    </p>
                  </div>
                </div>
              )}
          </section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
