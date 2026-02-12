"use client";

import Link from "next/link";
import {useState} from "react";

export default function Home() {
    const [activeTab, setActiveTab] = useState("home");

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">

            <nav className="fixed top-0 w-full bg-slate-900/80 backdrop-blur-md border-b border-cyan-500/20 z-50">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="text-2xl font-mono font-bold text-cyan-400">
                            {"<Moses Portfolio/>"}
                        </div>
                        <div className="flex gap-1 bg-slate-800/50 rounded-lg p-1">
                            {[
                                {id: "home", label: "Home"},
                                {id: "about", label: "About Me"},
                                {id: "academia", label: "Academia"},
                                {id: "professional", label: "Professional"},
                                {id: "projects", label: "Projects"},
                                {id: "blog", label: "Blog"},
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`px-4 py-2 rounded-md font-mono text-sm transition-all ${
                                        activeTab === tab.id
                                            ? "bg-cyan-500 text-slate-900 shadow-lg shadow-cyan-500/50"
                                            : "text-slate-300 hover:text-cyan-400 hover:bg-slate-700/50"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </nav>


            <main className="pt-24">
                {activeTab === "home" && (
                    <div className="max-w-7xl mx-auto px-6 py-20">
                        <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">


                            <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                                Building a Software Future
                            </h1>


                            <p className="text-xl md:text-2xl text-slate-300 mb-12 max-w-2xl font-light">
                                Discover my journey as a software engineer
                            </p>


                            <div
                                className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-6 max-w-2xl w-full text-left font-mono text-sm">
                                <div className="flex items-center gap-2 mb-4 text-slate-500">
                                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                </div>
                                <div className="space-y-2 text-slate-300">
                                    <div>
                                        <span className="text-purple-400">const</span>{" "}
                                        <span className="text-cyan-400">engineer</span> ={" "}
                                        <span className="text-yellow-300">{"{"}</span>
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-blue-400">passion</span>:{" "}
                                        <span className="text-green-400">'Software Development'</span>,
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-blue-400">mission</span>:{" "}
                                        <span className="text-green-400">'Building the future'</span>,
                                    </div>
                                    <div className="pl-4">
                                        <span className="text-blue-400">status</span>:{" "}
                                        <span className="text-green-400">'Ready to innovate'</span>
                                    </div>
                                    <div>
                                        <span className="text-yellow-300">{"}"}</span>;
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "about" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <h2 className="text-4xl font-bold text-cyan-400 mb-8 font-mono">About Me</h2>
                        <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-semibold text-cyan-300 mb-4">Moses Elali</h3>
                                    <div className="space-y-4 text-slate-300 text-lg leading-relaxed">
                                        <p>
                                            A final-year university student passionate about software development. My
                                            journey into engineering started with a curiosity about how technology works
                                            behind the scenes, and that curiosity grew into a strong desire to build
                                            efficient, reliable software.
                                        </p>
                                        <p>
                                            My goal is to become highly skilled in programming, not just to write great
                                            code, but to reach a level where I can teach others and share what I've
                                            learned. I believe that knowledge grows when it's shared, and I want to
                                            help others discover the same excitement I feel when solving problems
                                            through code.
                                        </p>
                                        <p>
                                            This portfolio reflects my progress so far and my commitment to continuous
                                            learning and improvement.
                                        </p>
                                    </div>
                                </div>
                            </div>


                            <div className="mt-8 pt-8 border-t border-cyan-500/20">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-cyan-500/20">
                                        <div className="text-cyan-400 font-mono text-sm mb-2">💻 Focus</div>
                                        <div className="text-slate-300">Software Development</div>
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-cyan-500/20">
                                        <div className="text-cyan-400 font-mono text-sm mb-2">🎯 Mission</div>
                                        <div className="text-slate-300">Learn & Teach</div>
                                    </div>
                                    <div className="bg-slate-900/50 p-4 rounded-lg border border-cyan-500/20">
                                        <div className="text-cyan-400 font-mono text-sm mb-2">📚 Status</div>
                                        <div className="text-slate-300">Final Year Student</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "academia" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <h2 className="text-4xl font-bold text-cyan-400 mb-8 font-mono">Academia</h2>

                        <div className="space-y-6">
                            {/* Education Entry 1 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-semibold text-cyan-300 mb-3">
                                            Bachelor of Primary Education
                                        </h3>
                                        <div className="space-y-2 text-slate-300">
                                            <p className="text-lg">
                                                <span className="text-cyan-400 font-mono">University:</span> University of Notre Dame Australia
                                            </p>
                                            <p className="text-slate-400">
                                                <span className="font-mono">📅</span> January 2021 - April 2022
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Education Entry 2 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-semibold text-cyan-300 mb-3">
                                            Bachelor of Engineering (Honours)
                                        </h3>
                                        <div className="space-y-2 text-slate-300">
                                            <p className="text-lg">
                                                <span className="text-cyan-400 font-mono">Major:</span> Software Engineering
                                            </p>
                                            <p className="text-lg">
                                                <span className="text-cyan-400 font-mono">University:</span> University of Technology Sydney
                                            </p>
                                            <p className="text-slate-400">
                                                <span className="font-mono">📅</span> July 2022 - December 2026
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Engineering Capstone Section */}
                            <div className="mt-8">
                                <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                    <div className="flex items-start gap-4">
                                        <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-semibold text-cyan-300 mb-3">
                                                Engineering Capstone
                                            </h3>
                                            <p className="text-slate-400">Content coming soon...</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "professional" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <h2 className="text-4xl font-bold text-cyan-400 mb-8 font-mono">Professional Experience</h2>

                        <div className="space-y-6">
                            {/* Job 1 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-semibold text-cyan-300 mb-2">
                                            Software Engineer Intern
                                        </h3>
                                        <p className="text-lg text-slate-300 mb-2">
                                            Safita Pty Ltd · Internship
                                        </p>
                                        <div className="flex flex-wrap gap-3 mb-4 text-slate-400 text-sm">
                                            <span className="font-mono">📅 Sep 2025 - Nov 2025</span>
                                            <span>•</span>
                                            <span>📍 Sydney, New South Wales, Australia · Hybrid</span>
                                        </div>

                                        <p className="text-slate-300 mb-4 leading-relaxed">
                                            Safita is a home automation startup based in Sydney Australia. Their aim is to automate household appliances, electronics and software as an all-in-one SAAS product.
                                        </p>

                                        <div className="space-y-2 text-slate-300">
                                            <div className="flex items-start gap-3">
                                                <span className="text-cyan-400 mt-1">▹</span>
                                                <p>Developed key frontend pages for a Next.js 13 website using TypeScript, React, and Tailwind CSS</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <span className="text-cyan-400 mt-1">▹</span>
                                                <p>Configured Supabase for user authentication and SMTP email handling to support automated customer inquiries</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <span className="text-cyan-400 mt-1">▹</span>
                                                <p>Contributed to UI/UX design and component styling across the company website</p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">Next.js</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">TypeScript</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">React</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">Tailwind CSS</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">Supabase</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Job 2 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-semibold text-cyan-300 mb-2">
                                            Marketing & Web Developer
                                        </h3>
                                        <p className="text-lg text-slate-300 mb-2">
                                            TCB Building Group · Part-time
                                        </p>
                                        <div className="flex flex-wrap gap-3 mb-4 text-slate-400 text-sm">
                                            <span className="font-mono">📅 Mar 2019 - Jul 2021</span>
                                            <span>•</span>
                                            <span>📍 Sydney, New South Wales, Australia</span>
                                        </div>

                                        <p className="text-slate-300 mb-4 leading-relaxed">
                                            TCB Building Group is a construction company that utilises their website in bringing clients in and new contracts for renovations.
                                        </p>

                                        <div className="space-y-2 text-slate-300">
                                            <div className="flex items-start gap-3">
                                                <span className="text-cyan-400 mt-1">▹</span>
                                                <p>Improve website SEO</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <span className="text-cyan-400 mt-1">▹</span>
                                                <p>Improve website functionality with velo javascript on WIX website</p>
                                            </div>
                                            <div className="flex items-start gap-3">
                                                <span className="text-cyan-400 mt-1">▹</span>
                                                <p>Improve online presence</p>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">SEO</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">JavaScript</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">WIX</span>
                                            <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-300 text-sm font-mono">Web Development</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "projects" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <h2 className="text-4xl font-bold text-cyan-400 mb-8 font-mono">Projects</h2>

                        <div className="space-y-6">
                            {/* Project 1 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <h3 className="text-2xl font-semibold text-cyan-300">
                                                Fort-Portal-Map
                                            </h3>
                                            <a
                                                href="https://github.com/SDS-ASEI/Fort-Portal-Map-Web"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-400 hover:text-cyan-400 transition-colors"
                                                title="View on GitHub"
                                            >
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                                </svg>
                                            </a>
                                        </div>
                                        <p className="text-slate-300 leading-relaxed mb-4">
                                            Collaborated with a team of 9 to develop a prototype street mapping interface, focusing on front-end development to address urbanisation challenges in Fort Portal, Uganda.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Project 2 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <h3 className="text-2xl font-semibold text-cyan-300">
                                                Blending Machine
                                            </h3>
                                            <a
                                                href="https://github.com/MosesElali/Blending-Machine"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-400 hover:text-cyan-400 transition-colors"
                                                title="View on GitHub"
                                            >
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                                </svg>
                                            </a>
                                        </div>
                                        <p className="text-slate-300 leading-relaxed mb-4">
                                            Built a creative tool in Processing where users can draw freely on a blank canvas. The drawings dissolve into particles, and the color and size of each stroke influence the resulting particle patterns, creating unique, visual effects.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Project 3 */}
                            <div className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-2 h-2 mt-2 rounded-full bg-cyan-400"></div>
                                    <div className="flex-1">
                                        <div className="flex items-start justify-between mb-4">
                                            <h3 className="text-2xl font-semibold text-cyan-300">
                                                TranscriptManager
                                            </h3>
                                            <a
                                                href="https://github.com/DaveyD24/TranscriptManager/tree/Moses-Feature-Encrypt"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-slate-400 hover:text-cyan-400 transition-colors"
                                                title="View on GitHub"
                                            >
                                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                    <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                                </svg>
                                            </a>
                                        </div>
                                        <p className="text-slate-300 leading-relaxed mb-4">
                                            Collaborated on an application for encrypting and decrypting as well as compressing academic results of students using C.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === "blog" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <h2 className="text-4xl font-bold text-cyan-400 mb-8 font-mono">Blog</h2>
                        <div className="space-y-6">

                            <div
                                onClick={() => setActiveTab("blog-sustainability")}
                                className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 cursor-pointer hover:border-cyan-400/60 hover:bg-slate-800/70 transition-all group"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                                            <span className="text-cyan-400 font-mono text-sm">Reflection</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-200 mb-3 group-hover:text-cyan-300 transition-colors">
                                            Principles of Sustainability to Create Viable Systems
                                        </h3>
                                        <p className="text-slate-400 mb-4">
                                            Exploring sustainability in software engineering through my internship
                                            experience at a smart home automation startup...
                                        </p>
                                        <div className="flex items-center gap-4 text-sm text-slate-500">
                                            <span>📖 5 min read</span>
                                            <span>•</span>
                                            <span>Sustainability</span>
                                        </div>
                                    </div>
                                    <div className="text-cyan-400 group-hover:translate-x-1 transition-transform">→
                                    </div>
                                </div>
                            </div>


                            <div
                                onClick={() => setActiveTab("blog-intercultural")}
                                className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 cursor-pointer hover:border-cyan-400/60 hover:bg-slate-800/70 transition-all group"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-3 mb-3">
                                            <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                                            <span className="text-cyan-400 font-mono text-sm">Reflection</span>
                                        </div>
                                        <h3 className="text-2xl font-bold text-slate-200 mb-3 group-hover:text-cyan-300 transition-colors">
                                            Professional Practice within Intercultural and Global Contexts
                                        </h3>
                                        <p className="text-slate-400 mb-4">
                                            Learning about effective teamwork and communication in diverse software
                                            development environments...
                                        </p>
                                        <div className="flex items-center gap-4 text-sm text-slate-500">
                                            <span>📖 4 min read</span>
                                            <span>•</span>
                                            <span>Teamwork & Culture</span>
                                        </div>
                                    </div>
                                    <div className="text-cyan-400 group-hover:translate-x-1 transition-transform">→
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}


                {activeTab === "blog-sustainability" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <button
                            onClick={() => setActiveTab("blog")}
                            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 font-mono"
                        >
                            ← Back to Blog
                        </button>
                        <article className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 md:p-12">
                            <div className="mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                                    <span className="text-cyan-400 font-mono text-sm">Reflection</span>
                                </div>
                                <h1 className="text-4xl font-bold text-cyan-300 mb-4">
                                    Principles of Sustainability to Create Viable Systems
                                </h1>
                                <div className="flex items-center gap-4 text-sm text-slate-400">
                                    <span>📖 5 min read</span>
                                    <span>•</span>
                                    <span>Software Engineering</span>
                                </div>
                            </div>

                            <div className="prose prose-invert prose-lg max-w-none">
                                <div className="space-y-6 text-slate-300 leading-relaxed">
                                    <p>
                                        During my internship at Safita Home Automation Pty, a startup working on smart
                                        home solutions, I spent most of my time building software for things like
                                        automated blinds, lights, and security systems. I worked on the website using
                                        React and Tailwind CSS, wrote JavaScript functions, set up SMTP for email
                                        services, configured databases with Supabase, and even used Java for the core
                                        program. At first, I felt pretty confident because the tasks were clear and
                                        matched what I already knew.
                                    </p>

                                    <p>
                                        But as I got deeper into the work, I started thinking about sustainability and
                                        how it fits into what we were building. Honestly, I assumed home automation was
                                        automatically sustainable because it helps save energy, right? Turns out,
                                        that's not the whole story. When I looked closer, I realised we
                                        weren't really thinking about sustainability at all. For example, using
                                        Supabase for the database made me wonder about the energy footprint of cloud
                                        services and how much power is used to store and process all that data? Were we
                                        doing anything to keep it efficient? Probably not. That bothered me because the
                                        system worked fine, but was it really sustainable in the long run?
                                    </p>

                                    <p>
                                        I also realised my idea of sustainability was way too narrow. I thought it was
                                        just about saving electricity, but there's more to it like reducing
                                        unnecessary data transfers, making sure systems don't overload servers, and
                                        even thinking about how long the tech will last before it becomes obsolete. It
                                        hit me that if we don't design with these things in mind, we're just
                                        creating short term solutions that could waste resources later.
                                    </p>

                                    <p>
                                        The hardest part was trying to justify our design choices. I couldn't
                                        honestly say we were building something that was resource-efficient or adaptable
                                        over time. That's when I understood that sustainability isn't
                                        something you tack on at the end, it has to be part of the design from the
                                        start. So, I did some research on sustainable software engineering and learned
                                        about things like query optimisation and data minimisation. Simple changes like
                                        reducing unnecessary database calls can actually lower energy use and make
                                        systems more efficient.
                                    </p>



                                    <p>
                                        For me, that means asking questions about energy impact, lifecycle, and even
                                        user habits before writing a single line of code. That's how I see creating
                                        systems that are not just functional, but truly viable.
                                    </p>

                                    <div className="my-8 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                                        <p className="text-cyan-300 font-semibold mb-2">Key Takeaway</p>
                                        <p className="text-slate-300">
                                            This experience taught me that sustainability is a core principle, not an
                                            extra feature. In the future, I want to make sure I think about these things
                                            early just like how to design systems that use resources wisely, last
                                            longer, and don't create unnecessary waste.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                )}


                {activeTab === "blog-intercultural" && (
                    <div className="max-w-4xl mx-auto px-6 py-20">
                        <button
                            onClick={() => setActiveTab("blog")}
                            className="flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 font-mono"
                        >
                            ← Back to Blog
                        </button>
                        <article className="bg-slate-800/50 border border-cyan-500/30 rounded-lg p-8 md:p-12">
                            <div className="mb-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-2 h-2 rounded-full bg-cyan-400"></div>
                                    <span className="text-cyan-400 font-mono text-sm">Reflection</span>
                                </div>
                                <h1 className="text-4xl font-bold text-cyan-300 mb-4">
                                    Professional Practice within Intercultural and Global Contexts
                                </h1>
                                <div className="flex items-center gap-4 text-sm text-slate-400">
                                    <span>📖 4 min read</span>
                                    <span>•</span>
                                    <span>Teamwork & Culture</span>
                                </div>
                            </div>

                            <div className="prose prose-invert prose-lg max-w-none">
                                <div className="space-y-6 text-slate-300 leading-relaxed">
                                    <p>
                                        In my Introduction to Software Development class, we had a group project where
                                        we had to build a small web app using Java. At first, I thought it would be
                                        simple because everyone seemed keen and we divided the tasks quickly. I was
                                        responsible for some backend logic and helping with integration, and I felt
                                        confident because the technical requirements seemed clear.
                                    </p>

                                    <p>
                                        I felt pretty good at the start, but that changed once we began working
                                        together. Meetings felt awkward because some people were really quiet while
                                        others were very direct. I wasn't sure how to make sure everyone was
                                        comfortable contributing, and that made me uneasy. I started worrying that the
                                        project might suffer if we couldn't communicate well.
                                    </p>

                                    <p>
                                        I believed that good teamwork just meant being friendly and respectful. But I
                                        realised that my idea of collaboration was shaped by my own expectations. I like
                                        open debate and quick decisions, and I assumed silence meant people weren't
                                        interested. That wasn't true at all. Some people just didn't want to
                                        interrupt or disagree openly.
                                    </p>

                                    <p>
                                        The real problem showed up when tasks overlapped, and one feature was delayed
                                        because two people misunderstood their responsibilities. Neither wanted to ask
                                        for clarification because they didn't want to seem pushy. That made me
                                        realise that relying on casual communication wasn't enough for a diverse
                                        team.
                                    </p>

                                    <p>
                                        To understand this better, I looked into intercultural communication and learned
                                        about high context and low context styles. Some people prefer clear, written
                                        instructions, while others rely on shared understanding and avoid direct
                                        disagreement. This helped me see that the issue wasn't about effort, it was
                                        about different norms and comfort levels.
                                    </p>

                                    <p>
                                        I believe that creating an environment where everyone feels comfortable is just
                                        as important as writing good code.
                                    </p>
                                    <div className="my-8 p-6 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
                                        <p className="text-cyan-300 font-semibold mb-2">Key Takeaway</p>
                                        <p className="text-slate-300">
                                            This experience taught me that teamwork in diverse settings needs more than
                                            technical skills it needs cultural awareness and structure. In the future,
                                            I'll make sure to confirm tasks in writing, check in with quieter team
                                            members, and adapt my communication style so everyone feels included.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </div>
                )}
            </main>
        </div>
    );
}
