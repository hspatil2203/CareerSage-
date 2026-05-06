import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const AdminDashboard = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const [stats, setStats] = useState<any>(null);
  const [loadingStats, setLoadingStats] = useState(true);

  //this is for "controls" toggle view
  const [users, setUsers] = useState<any[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  //new additions:
  //1) this one is for preparing data for chart
  const chartData = stats?.sessionsOverTime?.map((item: any) => ({
    date: item._id,
    sessions: item.count,
  }));

  //2) this one is for toggle view between "stats" & "controls"
  const [activeTab, setActiveTab] = useState<"stats" | "controls">(
    (localStorage.getItem("adminTab") as "stats" | "controls") || "stats",
  );

  const fetchStats = async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

      const res = await fetch("http://localhost:3001/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${storedUser.token}`,
        },
      });

      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error("Failed to fetch admin stats:", err);
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

        const res = await fetch("http://localhost:3001/api/admin/users", {
          headers: {
            Authorization: `Bearer ${storedUser.token}`,
          },
        });

        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      } finally {
        setLoadingUsers(false);
      }
    };

    fetchUsers();
  }, []);

  //this let's us be on the same tab after refresh as we were on before refresh:
  useEffect(() => {
    localStorage.setItem("adminTab", activeTab);
  }, [activeTab]);

  const handleLogout = () => {
    navigate("/");

    setTimeout(() => {
      logout();
    }, 0);
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

      await fetch(`http://localhost:3001/api/admin/users/${userId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${storedUser.token}`,
        },
      });

      // Remove user from UI instantly
      setUsers((prev) => prev.filter((u) => u._id !== userId));
      
      // 🔥 Refresh stats after delete
      fetchStats();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
            CareerSage Admin
          </h1>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden text-sm text-slate-600 sm:inline">
              Welcome, {user?.name}
            </span>
            <span className="truncate text-sm text-slate-600 sm:hidden">
              {user?.name}
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-200 hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 lg:px-8 lg:pb-12">
        <div
          className="mb-8 inline-flex w-full max-w-md gap-2 rounded-xl border border-slate-200/90 bg-slate-100 p-2 shadow-sm sm:w-auto"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "stats"}
            onClick={() => setActiveTab("stats")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:flex-none ${
              activeTab === "stats"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            Stats
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "controls"}
            onClick={() => setActiveTab("controls")}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 sm:flex-none ${
              activeTab === "controls"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:bg-white hover:text-slate-900"
            }`}
          >
            Controls
          </button>
        </div>

        {activeTab === "stats" && (
          <>
            <section className="space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Platform Stats
              </h2>

              {loadingStats ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  {[1, 2, 3].map((skeleton) => (
                    <div
                      key={skeleton}
                      className="animate-pulse rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                    >
                      <div className="mb-4 h-3 w-24 rounded bg-slate-200" />
                      <div className="h-8 w-20 rounded bg-slate-200" />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Total Users
                    </p>
                    <p className="mt-3 text-3xl font-bold tabular-nums text-slate-900">
                      {stats?.totalUsers}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Total Sessions
                    </p>
                    <p className="mt-3 text-3xl font-bold tabular-nums text-slate-900">
                      {stats?.totalSessions}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/40">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Avg Sessions/User
                    </p>
                    <p className="mt-3 text-3xl font-bold tabular-nums text-slate-900">
                      {stats?.avgSessionsPerUser}
                    </p>
                  </div>
                </div>
              )}
            </section>

            <section className="mt-10 space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Smart Insights
              </h2>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-semibold text-slate-900">
                    Top Jobs
                  </h3>
                  {stats?.topJobs?.length ? (
                    <ul className="divide-y divide-slate-100">
                      {stats.topJobs.map((job: any, index: number) => (
                        <li
                          key={index}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm first:pt-0"
                        >
                          <span className="truncate font-medium text-slate-800">
                            {job._id}
                          </span>
                          <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-indigo-700">
                            {job.count}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">No data</p>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-semibold text-slate-900">
                    Top Skills
                  </h3>
                  {stats?.topSkills?.length ? (
                    <ul className="divide-y divide-slate-100">
                      {stats.topSkills.map((skill: any, index: number) => (
                        <li
                          key={index}
                          className="flex items-center justify-between gap-3 py-2.5 text-sm first:pt-0"
                        >
                          <span className="truncate font-medium text-slate-800">
                            {skill._id}
                          </span>
                          <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-indigo-700">
                            {skill.count}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">No data</p>
                  )}
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-semibold text-slate-900">
                    Top Interests
                  </h3>
                  {stats?.topInterests?.length ? (
                    <ul className="divide-y divide-slate-100">
                      {stats.topInterests.map(
                        (interest: any, index: number) => (
                          <li
                            key={index}
                            className="flex items-center justify-between gap-3 py-2.5 text-sm first:pt-0"
                          >
                            <span className="truncate font-medium text-slate-800">
                              {interest._id}
                            </span>
                            <span className="shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold tabular-nums text-indigo-700">
                              {interest.count}
                            </span>
                          </li>
                        ),
                      )}
                    </ul>
                  ) : (
                    <p className="text-sm text-slate-500">No data</p>
                  )}
                </div>
              </div>
            </section>

            <section className="mt-10 space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Most Active Users
              </h2>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                {stats?.mostActiveUsers?.length ? (
                  <ul className="divide-y divide-slate-100">
                    {stats.mostActiveUsers.map((user: any, index: number) => (
                      <li
                        key={index}
                        className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {user.name}
                          </p>
                          <p className="truncate text-sm text-slate-500">
                            {user.email}
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-2 sm:justify-end">
                          <span className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            Sessions
                          </span>
                          <span className="rounded-lg bg-slate-100 px-3 py-1 text-sm font-bold tabular-nums text-slate-900">
                            {user.sessionCount}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-slate-500">No data</p>
                )}
              </div>
            </section>

            <section className="mt-10 space-y-6">
              <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Sessions Over Time
              </h2>

              <div className="h-[300px] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                {chartData?.length ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis
                        dataKey="date"
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        stroke="#e2e8f0"
                      />
                      <YAxis
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        stroke="#e2e8f0"
                      />
                      <Tooltip
                        contentStyle={{
                          borderRadius: 12,
                          border: "1px solid #e2e8f0",
                          boxShadow:
                            "0 10px 15px -3px rgb(0 0 0 / 0.08), 0 4px 6px -4px rgb(0 0 0 / 0.08)",
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="sessions"
                        stroke="#4f46e5"
                        strokeWidth={2}
                        dot={false}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <p className="text-sm text-slate-500">No data</p>
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {activeTab === "controls" && (
          <section className="space-y-6">
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              User Management
            </h2>

            {loadingUsers ? (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="animate-pulse space-y-0 divide-y divide-slate-100 p-6">
                  <div className="mb-4 flex gap-4 pb-4">
                    <div className="h-4 flex-1 rounded bg-slate-200" />
                    <div className="h-4 flex-1 rounded bg-slate-200" />
                    <div className="h-4 w-24 rounded bg-slate-200" />
                    <div className="h-4 w-28 rounded bg-slate-200" />
                  </div>
                  {[1, 2, 3, 4, 5].map((row) => (
                    <div
                      key={row}
                      className="flex items-center gap-4 py-4 first:border-t-0"
                    >
                      <div className="h-4 flex-1 rounded bg-slate-100" />
                      <div className="h-4 flex-1 rounded bg-slate-100" />
                      <div className="h-4 w-20 rounded bg-slate-100" />
                      <div className="h-8 w-20 rounded bg-slate-100" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm shadow-slate-200/40">
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                      <tr>
                        <th
                          scope="col"
                          className="whitespace-nowrap px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                        >
                          Name
                        </th>
                        <th
                          scope="col"
                          className="whitespace-nowrap px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                        >
                          Email
                        </th>
                        <th
                          scope="col"
                          className="whitespace-nowrap px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-600"
                        >
                          Role
                        </th>
                        <th
                          scope="col"
                          className="whitespace-nowrap px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-slate-600"
                        >
                          Actions
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-slate-100 bg-white">
                      {users.map((u: any) => (
                        <tr
                          key={u._id}
                          className="transition-colors hover:bg-slate-50/80"
                        >
                          <td className="max-w-[12rem] truncate whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-900">
                            {u.name}
                          </td>
                          <td className="max-w-xs truncate whitespace-nowrap px-5 py-4 text-sm text-slate-600">
                            {u.email}
                          </td>
                          <td className="whitespace-nowrap px-5 py-4">
                            <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold capitalize text-slate-700">
                              {u.role}
                            </span>
                          </td>
                          <td className="whitespace-nowrap px-5 py-4 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                if (u._id === user?.id) {
                                  alert("You cannot delete yourself");
                                  return;
                                }
                                handleDeleteUser(u._id);
                              }}
                              className="inline-flex rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
