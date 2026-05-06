import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Logo from "../components/Logo";

export const Landing = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  console.log("User from auth:", user);

  const handleStart = (e?: React.MouseEvent) => {
    // Prevent accidental triggers
    if (!e) return;

    console.log("HANDLE START TRIGGERED");

    if (user) {
      goToDashboard();
    } else {
      navigate("/login");
    }
  };

  const goToDashboard = () => {
    if (user?.role === "admin") {
      navigate("/adminDashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation */}
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* LEFT — Logo */}
            <div className="flex items-center">
              <Logo variant="light" size="md" />
            </div>

            {/* RIGHT — Actions */}
            <div className="flex items-center space-x-4">
              {!user && (
                <>
                  <button
                    onClick={() => navigate("/login")}
                    className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors duration-200 hover:text-indigo-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                  >
                    Login
                  </button>

                  <button
                    onClick={() => navigate("/signup")}
                    className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                  >
                    Sign Up
                  </button>
                </>
              )}

              {user && (
                <button
                  onClick={goToDashboard}
                  className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                >
                  Go to Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-x-0 top-[-10rem] -z-10 mx-auto h-[30rem] w-[30rem] rounded-full bg-indigo-200/40 blur-3xl" />
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mx-auto max-w-4xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              <span className="block">Your Future Career</span>
              <span className="block bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h1>

            <p className="mt-6 max-w-2xl mx-auto text-lg leading-8 text-slate-600 sm:text-xl">
              Discover your ideal career path with AI-powered guidance and
              personalized recommendations.
            </p>

            <div className="mt-10 flex justify-center">
              <button
                onClick={(e) => handleStart(e)}
                className="inline-flex items-center rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-7 py-3.5 text-base font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-purple-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
              >
                Start Your Journey
                <svg
                  className="ml-2 -mr-1 h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-indigo-600">
              Features
            </h2>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to succeed
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
              Built for clarity and confidence, so you can make informed career
              decisions faster.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "AI-Powered Analysis",
                description:
                  "Our advanced algorithms analyze your skills and interests to match you with the perfect career path.",
                icon: "🤖",
                color: "from-blue-500 to-cyan-400",
              },
              {
                name: "Personalized Roadmap",
                description:
                  "Get a customized learning and development plan to achieve your career goals efficiently.",
                icon: "🗺️",
                color: "from-purple-500 to-pink-500",
              },
              {
                name: "Industry Insights",
                description:
                  "Stay ahead with real-time data on job market trends and in-demand skills.",
                icon: "📊",
                color: "from-green-500 to-emerald-400",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.name}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r ${feature.color} text-xl text-white shadow-sm`}
                >
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-xl font-semibold text-slate-900">
                  {feature.name}
                </h3>
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative overflow-hidden px-4 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl rounded-3xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-16 text-center shadow-xl sm:px-10 sm:py-20">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to transform your career?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-indigo-100 sm:text-xl">
            Join thousands who discovered their ideal path with CareerSage.
          </p>

          <div className="mt-10 flex justify-center">
            <button
              onClick={(e) => handleStart(e)}
              className="inline-flex items-center rounded-xl bg-white px-8 py-3 text-base font-semibold text-indigo-700 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-indigo-600"
            >
              Get Started for Free
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <Logo variant="dark" size="md" />
          <p className="mt-6 text-sm text-slate-500">
            &copy; {new Date().getFullYear()} CareerSage. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
