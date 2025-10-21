import React from "react";


export default function About() {
    const team = [
        { name: "Ayesha Khan", role: "Editor-in-Chief", bio: "Leads investigative reporting and editorial direction." },
        { name: "Rafiq Hossain", role: "Senior Reporter", bio: "Focuses on politics and international affairs." },
        { name: "Mina Rahman", role: "Design Lead", bio: "Designs UX, visuals and infographics." },
    ];

    return (
        <section aria-labelledby="about-heading" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 py-12">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="grid gap-10 lg:grid-cols-2 items-center">
                    {/* Left: Intro + mission */}
                    <div>
                        <h2 id="about-heading" className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-4">
                            About The Dragon News
                        </h2>
                        <p className="text-lg leading-relaxed mb-6">
                            The Dragon News is an independent, reader-first news site dedicated to clear, accurate, and
                            thoughtful journalism. We cover politics, technology, culture, and the stories that shape our
                            communities — with an emphasis on accountability, context, and voice.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-4">
                                <svg className="flex-none w-6 h-6 mt-1" viewBox="0 0 24 24" fill="none" aria-hidden>
                                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                                    <path d="M8 12l2.5 2.5L16 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold">Our mission</h3>
                                    <p className="text-sm">To deliver trustworthy reporting that helps readers understand the world — and act in it.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <svg className="flex-none w-6 h-6 mt-1" viewBox="0 0 24 24" fill="none" aria-hidden>
                                    <rect x="3" y="3" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
                                    <path d="M7 21h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                                <div>
                                    <h3 className="font-semibold">What we value</h3>
                                    <p className="text-sm">Accuracy, transparency, and empathy — and the courage to publish the truth.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href="/contact"
                                className="inline-flex items-center px-4 py-2 rounded-md shadow-sm bg-amber-500 hover:bg-amber-600 text-white font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
                            >
                                Contact the team
                            </a>

                            <a
                                href="/contribute"
                                className="inline-flex items-center px-4 py-2 rounded-md border border-slate-200 dark:border-slate-700 text-sm font-medium"
                            >
                                Contribute a story
                            </a>
                        </div>
                    </div>

                    {/* Right: Illustration / stats / newsletter */}
                    <div className="space-y-6">
                        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800 p-6 shadow-sm">
                            <h4 className="text-xl font-semibold mb-2">Quick facts</h4>
                            <dl className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <dt className="font-medium">Founded</dt>
                                    <dd className="mt-1">2023</dd>
                                </div>
                                <div>
                                    <dt className="font-medium">Coverage</dt>
                                    <dd className="mt-1">Local & International</dd>
                                </div>
                                <div>
                                    <dt className="font-medium">Readers/month</dt>
                                    <dd className="mt-1">~250k</dd>
                                </div>
                                <div>
                                    <dt className="font-medium">Editorial stance</dt>
                                    <dd className="mt-1">Independent</dd>
                                </div>
                            </dl>
                        </div>

                        <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 border border-slate-100 dark:border-slate-800 shadow-sm">
                            <h4 className="text-lg font-semibold mb-3">Join our newsletter</h4>
                            <p className="text-sm mb-4">Get a curated roundup of top stories delivered to your inbox every week.</p>
                            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()} aria-label="Subscribe to The Dragon News newsletter">
                                <label htmlFor="email" className="sr-only">Email address</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    className="min-w-0 flex-auto rounded-md border px-3 py-2 bg-transparent placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                                />
                                <button type="submit" className="inline-flex items-center px-4 py-2 rounded-md bg-amber-500 text-white font-medium">
                                    Subscribe
                                </button>
                            </form>
                        </div>

                    </div>
                </div>

                <div className="mt-12 text-center">
                    <p className="text-sm text-slate-500 dark:text-slate-400">© {new Date().getFullYear()} The Dragon News. All rights reserved.</p>
                </div>
            </div>
        </section>
    );
}
