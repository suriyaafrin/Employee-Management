"use client";

import { useState } from "react";
import { Users, Lock, Mail, User, BadgeCheck, CalendarCheck } from "lucide-react";

function Field({ icon: Icon, label, ...props }) {
    return (
        <label className="relative block">
            <span className="sr-only">{label}</span>
            <Icon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-500" />
            <input
                {...props}
                required
                placeholder={label}
                className="w-full rounded-xl border border-transparent bg-gray-100 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-emerald-400 focus:bg-emerald-50"
            />
        </label>
    );
}

function Illustration() {
    const person = (x, shirt, hair) => (
        <g transform={`translate(${x} 0)`}>
            <path d="M-16 205l-4 75h13l7-60 7 60h13l-4-75z" fill="#064e3b" />
            <path d="M-20 280h15v8h-22c0-5 3-8 7-8zm25 0h15c4 0 7 3 7 8H5z" fill="#022c22" />
            <path d="M-28 208v-55c0-20 12-30 28-30s28 10 28 30v55z" fill={shirt} />
            <rect x="-6" y="110" width="12" height="18" fill="#f2b893" />
            <circle cx="0" cy="96" r="22" fill="#f7c7a3" />
            <path d={hair} fill="#1f2937" />
            <circle cx="-7" cy="98" r="2.5" fill="#1f2937" />
            <circle cx="9" cy="98" r="2.5" fill="#1f2937" />
            <path d="M-6 107q7 6 14 0" stroke="#1f2937" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
    );

    return (
        <svg viewBox="0 0 440 320" className="w-full max-w-xl" aria-hidden="true">
            <ellipse cx="220" cy="286" rx="200" ry="20" fill="#d1fae5" />
            {/* task board */}
            <rect x="120" y="50" width="200" height="160" rx="12" fill="#fff" stroke="#047857" strokeWidth="5" />
            {[140, 198, 256].map((x, i) => (
                <g key={x}>
                    <rect x={x} y="68" width="44" height="8" rx="4" fill="#047857" />
                    {[88, 124, 160].slice(0, 3 - i).map((y) => (
                        <rect key={y} x={x} y={y} width="44" height="28" rx="5" fill={i === 1 ? "#6ee7b7" : "#a7f3d0"} />
                    ))}
                </g>
            ))}
            {/* arms */}
            <path d="M95 150q30 5 55-35" stroke="#10b981" strokeWidth="14" fill="none" strokeLinecap="round" />
            <circle cx="152" cy="113" r="8" fill="#f7c7a3" />
            {person(80, "#10b981", "M-23 96c-3-34 49-36 46-3-12-2-22-8-27-14-4 9-11 14-19 17z")}
            {person(360, "#047857", "M-24 115c-10-55 58-55 48 0l-6-3c3-16 0-24-7-30-8 10-20 14-29 14l1 17z")}
            <rect x="322" y="155" width="42" height="28" rx="4" fill="#022c22" transform="rotate(-8 343 169)" />
            <path d="M344 148q-8 30-12 30" stroke="#047857" strokeWidth="13" fill="none" strokeLinecap="round" />
            <circle cx="332" cy="178" r="7" fill="#f7c7a3" />
        </svg>
    );
}

export default function Home() {
    const [activeTab, setActiveTab] = useState("login");
    const isLogin = activeTab === "login";

    const handleSubmit = (e) => {
        e.preventDefault();
        // ekhane apnar login / signup API call korun
    };

    return (
        <main className="flex min-h-screen flex-col bg-gradient-to-br from-emerald-50 via-white to-emerald-50 p-6 lg:px-24 lg:py-10">
            <header className="flex items-center gap-2 text-lg font-bold text-emerald-950">
                <span className="rounded-lg bg-emerald-500 p-1.5">
                    <Users size={18} className="text-white" />
                </span>
                Employee Management
            </header>

            <div className="grid flex-1 items-center gap-12 py-8 lg:grid-cols-[420px_1fr]">
                <section className="mx-auto w-full max-w-md rounded-3xl border border-emerald-100 bg-white px-8 py-10 shadow-sm sm:px-10">
                    <h1 className="mb-7 text-center text-2xl font-bold text-emerald-950">
                        {isLogin ? "Login" : "Sign Up"}
                    </h1>

                    <form key={activeTab} onSubmit={handleSubmit} className="space-y-4">
                        {!isLogin && <Field icon={User} label="Full name" type="text" autoComplete="name" />}
                        <Field icon={Mail} label="Email address" type="email" autoComplete="email" />
                        <Field icon={Lock} label="Password" type="password" autoComplete={isLogin ? "current-password" : "new-password"} />
                        {!isLogin && <Field icon={Lock} label="Confirm password" type="password" autoComplete="new-password" />}

                        {isLogin && (
                            <div className="flex items-center justify-between text-xs text-gray-500">
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="accent-emerald-600" />
                                    Remember me
                                </label>
                                <button type="button" className="text-emerald-700 underline">
                                    Forgot password?
                                </button>
                            </div>
                        )}

                        <button type="submit" className="!mt-8 w-full rounded-xl bg-emerald-900 py-3 font-semibold text-white transition hover:bg-emerald-800">
                            {isLogin ? "Login" : "Create account"}
                        </button>
                    </form>

                    <p className="mt-4 text-center text-xs text-gray-500">
                        {isLogin ? "No account yet?" : "Already have an account?"}{" "}
                        <button
                            type="button"
                            onClick={() => setActiveTab(isLogin ? "signup" : "login")}
                            className="font-semibold text-emerald-700 underline"
                        >
                            {isLogin ? "Register" : "Login"}
                        </button>
                    </p>

                    <p className="mb-3 mt-6 text-center text-xs text-gray-400">
                        Or continue with
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                        {["Google", "Facebook", "Apple"].map((name) => (
                            <button key={name} type="button" className="rounded-xl border border-gray-200 py-2.5 text-xs font-semibold text-gray-700 hover:border-emerald-400 hover:bg-emerald-50">
                                {name}
                            </button>
                        ))}
                    </div>
                </section>

                <section className="relative hidden justify-center lg:flex">
                    <Illustration />
                    <div className="absolute left-4 top-2 flex items-center gap-2 rounded-xl bg-white p-3 text-sm text-emerald-950 shadow-md">
                        <BadgeCheck size={20} className="text-emerald-600" /> Employee verified
                    </div>
                    <div className="absolute right-4 top-10 flex items-center gap-2 rounded-xl bg-white p-3 text-sm text-emerald-950 shadow-md">
                        <CalendarCheck size={20} className="text-emerald-600" /> Attendance marked
                    </div>
                </section>
            </div>
        </main>
    );
}