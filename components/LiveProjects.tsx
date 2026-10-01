"use client"
import React, { useState } from 'react';
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, GitBranch, Globe } from 'lucide-react';
import { liveProjectsData } from "@/data/portfolioData";

const dynamicPalettes = [
    { bg: "bg-blue-500/10", text: "text-blue-600 dark:text-blue-400", border: "border-blue-500/20" },
    { bg: "bg-teal-500/10", text: "text-teal-600 dark:text-teal-400", border: "border-teal-500/20" },
    { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-500/20" },
    { bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400", border: "border-violet-500/20" },
    { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400", border: "border-amber-500/20" },
    { bg: "bg-rose-500/10", text: "text-rose-600 dark:text-rose-400", border: "border-rose-500/20" },
    { bg: "bg-sky-500/10", text: "text-sky-600 dark:text-sky-400", border: "border-sky-500/20" },
    { bg: "bg-indigo-500/10", text: "text-indigo-600 dark:text-indigo-400", border: "border-indigo-500/20" },
    { bg: "bg-fuchsia-500/10", text: "text-fuchsia-600 dark:text-fuchsia-400", border: "border-fuchsia-500/20" },
    { bg: "bg-cyan-500/10", text: "text-cyan-600 dark:text-cyan-400", border: "border-cyan-500/20" }
];

const getDynamicTagStyle = (tagName: string) => {
    let hash = 0;
    for (let i = 0; i < tagName.length; i++) {
        hash = tagName.charCodeAt(i) + ((hash << 5) - hash);
    }
    const index = Math.abs(hash) % dynamicPalettes.length;
    return dynamicPalettes[index];
};

export default function LiveProjects() {
    const [hoveredCardId, setHoveredCardId] = useState<string | number | null>(null);

    return (
        <section className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 px-6 py-16 md:py-24 font-body transition-colors duration-300" id="live-projects">
            <div className="w-full max-w-6xl mx-auto">

                {/* 🏷️ সেকশন হেডার */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="mb-2 text-center" // পুরো ব্লকের নিচে মার্জিন দেওয়া হয়েছে কার্ড থেকে দূরত্ব বজায় রাখতে
                >
                    {/* ১. Production & Live Deployments টেক্সট (প্যাডিং এবং নিচের মার্জিন যোগ করা হয়েছে) */}
                    <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/60 text-blue-600 dark:text-blue-400 px-4 py-2 mb-4 rounded-full text-xs font-semibold tracking-wide font-body">
                        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                        <span>Production & Live Deployments</span>
                    </div>

                    {/* ২. Live Projects টেক্সট (উপরের লেগে থাকা ভাব দূর করতে অতিরিক্ত মার্জিন টপ ও স্পেসিফিকেশন দেওয়া হয়েছে) */}
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-heading mt-2">
                        Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-teal-400">Projects</span>
                    </h2>
                </motion.div>

                {/* 🎴 প্রজেক্ট গ্রিড লেআউট */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {liveProjectsData.map((project, index) => {
                        const isHovered = hoveredCardId === project.id;

                        return (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1, duration: 0.5 }}
                                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between"
                            >
                                <div className="space-y-4">

                                    {/* 📸 থাম্বনেইল ফ্রেম কন্টেইনার */}
                                    <div
                                        className="relative aspect-[16/9] w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-2 rounded-xl overflow-hidden shadow-sm cursor-pointer"
                                        onMouseEnter={() => setHoveredCardId(project.id)}
                                        onMouseLeave={() => setHoveredCardId(null)}
                                    >

                                        {/* 🖼️ ইমেজ লেয়ার (হোভার করলে Skew + Blur হবে) */}
                                        <motion.img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover rounded-lg"
                                            animate={{
                                                scale: isHovered ? 1.05 : 1,
                                                skewX: isHovered ? 2 : 0,
                                                skewY: isHovered ? 1 : 0,
                                                filter: isHovered ? "blur(3px)" : "blur(0px)"
                                            }}
                                            transition={{ duration: 0.4, ease: "easeOut" }}
                                        />

                                        {/* 📌 ডার্ক ওভারলে এবং লাইভ লিংক */}
                                        <AnimatePresence>
                                            {isHovered && (
                                                <motion.a
                                                    href={project.liveUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.3 }}
                                                    className="absolute inset-0 bg-slate-950/50 flex items-center justify-center z-10"
                                                >
                                                    <motion.div
                                                        initial={{ opacity: 0, y: 15 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        exit={{ opacity: 0, y: 15 }}
                                                        transition={{ duration: 0.3, delay: 0.05 }}
                                                        className="bg-white text-slate-900 dark:bg-slate-900 dark:text-white px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shadow-xl border border-white/10"
                                                    >
                                                        <Globe size={14} className="text-blue-500 animate-spin" style={{ animationDuration: '3s' }} />
                                                        <span>View Live Website</span>
                                                        <ExternalLink size={12} className="opacity-60" />
                                                    </motion.div>
                                                </motion.a>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* 📝 প্রজেক্টের টেক্সট ডিটেইলস */}
                                    <div className="space-y-2">
                                        <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white font-heading">
                                            {project.title}
                                        </h3>
                                        <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed line-clamp-2">
                                            {project.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="space-y-5 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/60">

                                    {/* 🛠️ টেকনোলজি ট্যাগ সমূহ */}
                                    <div className="flex flex-wrap gap-1.5">
                                        {project.tags.map((tag, idx) => {
                                            const style = getDynamicTagStyle(tag);
                                            return (
                                                <span
                                                    key={idx}
                                                    className={`px-2.5 py-0.5 rounded-md text-[11px] font-mono font-bold border ${style.bg} ${style.text} ${style.border} transition-all duration-300 hover:scale-105`}
                                                >
                                                    {tag}
                                                </span>
                                            );
                                        })}
                                    </div>

                                    {/* 🔗 নিচের বাটন ইন্টারফেস */}
                                    <div className="flex items-center gap-3 w-full">
                                        {/* Live Demo Button */}
                                        <a
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center space-x-2 bg-blue-500/10 hover:bg-blue-600 text-blue-600 dark:text-blue-400 hover:text-white border border-blue-200 dark:border-blue-500/30 font-semibold py-2.5 cursor-pointer rounded-xl text-xs font-body transition-all duration-300 shadow-sm hover:shadow-blue-500/10 touch-manipulation active:scale-95 group"
                                        >
                                            <ExternalLink size={14} className="group-hover:scale-110 transition-transform duration-300" />
                                            <span>Live Demo</span>
                                        </a>

                                        {/* GitHub Source Button */}
                                        <a
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex-1 flex items-center justify-center space-x-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-900 dark:hover:bg-white text-slate-500 dark:text-slate-400 hover:text-white dark:hover:text-slate-950 border cursor-pointer border-slate-200 dark:border-slate-800 font-semibold py-2.5 rounded-xl text-xs font-body transition-all duration-300 shadow-sm touch-manipulation active:scale-95 group"
                                        >
                                            <GitBranch size={14} className="group-hover:rotate-12 transition-transform duration-300" />
                                            <span>Source Code</span>
                                        </a>
                                    </div>
                                </div>

                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}