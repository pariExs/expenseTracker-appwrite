import { Link } from "react-router-dom";
import { Wallet, PieChart, ShieldCheck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-100">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <span className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-semibold">
              💸 Smart Expense Management
            </span>

            <h1 className="mt-6 text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Track Your
              <span className="text-emerald-600"> Expenses </span>
              Effortlessly
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Stay in control of your finances by recording your income,
              monitoring expenses, and gaining valuable insights through
              beautiful charts and reports.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-xl bg-emerald-600 px-8 py-4 text-lg font-semibold text-white shadow-lg transition hover:-translate-y-1 hover:bg-emerald-700 hover:shadow-xl"
              >
                Get Started →
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-emerald-600 px-8 py-4 text-lg font-semibold text-emerald-600 transition hover:bg-emerald-600 hover:text-white"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="flex justify-center">
            <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">
                  Monthly Summary
                </h2>
                <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                  +12%
                </span>
              </div>

              <div className="space-y-5">
                <div className="rounded-xl bg-green-50 p-4">
                  <p className="text-gray-500">Income</p>
                  <h3 className="text-2xl font-bold text-green-600">
                    $4,850
                  </h3>
                </div>

                <div className="rounded-xl bg-red-50 p-4">
                  <p className="text-gray-500">Expenses</p>
                  <h3 className="text-2xl font-bold text-red-500">
                    $2,140
                  </h3>
                </div>

                <div className="rounded-xl bg-emerald-100 p-4">
                  <p className="text-gray-500">Balance</p>
                  <h3 className="text-3xl font-bold text-emerald-700">
                    $2,710
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <h2 className="mb-12 text-center text-4xl font-bold text-gray-900">
          Why Choose Our Expense Tracker?
        </h2>

        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <Wallet className="text-emerald-600" size={34} />
            </div>

            <h3 className="mb-3 text-xl font-bold">Easy Expense Tracking</h3>

            <p className="text-gray-600">
              Record every income and expense in seconds with a simple and
              intuitive interface.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-cyan-100">
              <PieChart className="text-cyan-600" size={34} />
            </div>

            <h3 className="mb-3 text-xl font-bold">Visual Reports</h3>

            <p className="text-gray-600">
              Understand your spending habits with interactive charts and
              insightful analytics.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8 text-center shadow-lg transition hover:-translate-y-2 hover:shadow-2xl">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-purple-100">
              <ShieldCheck className="text-purple-600" size={34} />
            </div>

            <h3 className="mb-3 text-xl font-bold">Secure & Reliable</h3>

            <p className="text-gray-600">
              Your financial information is protected with secure authentication
              and reliable data management.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-600 py-16 text-center text-white">
        <h2 className="text-4xl font-bold">
          Start Managing Your Money Today
        </h2>

        <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">
          Join thousands of users who have simplified their personal finances
          using our Expense Tracker.
        </p>

        <Link
          to="/register"
          className="mt-8 inline-block rounded-xl bg-white px-8 py-4 text-lg font-bold text-emerald-600 transition hover:scale-105 hover:bg-gray-100"
        >
          Get Started Free
        </Link>
      </section>
    </div>
  );
}
