"use client";

import { useState } from "react";
import Link from "next/link";

const filters = ["All", "Web Dev", "Mobile App", "UI/UX"];

const projects = [
  {
    category: "MOBILE APP",
    title: "E-Commerce Web Application",
    desc: "A full-featured e-commerce platform with cart, payment gateway, and admin panel.",
    tags: ["Next.js", "React", "Tailwind CSS", "Express.js", "MySQL"],
    demo: "#",
    github: "https://github.com/fathurrprib-tech/Renova", // URL GitHub sudah diisi
    image: "/images/portofolio.png",
  },
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter(
          (p) => p.category.toLowerCase() === activeFilter.toLowerCase()
        );

  return (
    <div className="w-full bg-[#05060f]">
      <main className="min-h-screen w-full overflow-x-hidden text-white flex flex-col items-center px-4 sm:px-6 pt-32 sm:pt-40 pb-24">
        {/* Header */}
        <section className="text-center px-6 pb-10">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-violet-400 to-indigo-300 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
            Kumpulan proyek yang telah saya kerjakan dalam web development, mobile
            app development, dan desain UI/UX.
          </p>
        </section>

        {/* Filter tabs */}
        <div className="flex justify-center gap-3 pb-12 flex-wrap">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                activeFilter === f
                  ? "bg-violet-600 border-violet-500 text-white shadow-lg shadow-violet-500/20"
                  : "bg-[#12162a] border-white/10 text-slate-300 hover:border-violet-500/40"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Project grid */}
        <section className="w-full max-w-6xl mx-auto">
          {filtered.length > 0 ? (
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map((p, i) => (
                <div
                  key={i}
                  className="group rounded-2xl overflow-hidden border border-violet-500/20 bg-[#12162a] shadow-lg shadow-black/40 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-500/50 hover:shadow-violet-500/10 flex flex-col justify-between"
                >
                  <div>
                    {/* AREA FOTO CARD */}
                    <div className="w-full h-48 bg-slate-900 border-b border-white/10 overflow-hidden relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-6">
                      <p className="text-violet-400 text-xs font-semibold tracking-wide mb-2">
                        {p.category}
                      </p>
                      <h3 className="font-bold text-lg leading-snug mb-2 text-slate-100 group-hover:text-violet-300 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm text-slate-400 leading-relaxed mb-4">
                        {p.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-xs text-slate-300 bg-white/5 border border-white/10 rounded-md px-2.5 py-1"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-0 flex items-center gap-4 text-sm font-semibold border-t border-white/5 mt-auto">
                    <Link
                      href={p.demo}
                      className="text-white hover:text-violet-400 transition flex items-center gap-1 pt-4"
                    >
                      Live Demo ↗
                    </Link>
                    <Link
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition flex items-center gap-1 pt-4"
                    >
                      GitHub ↗
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-[#12162a]/50 rounded-2xl border border-white/5">
              <p className="text-slate-400 text-base">
                Belum ada proyek untuk kategori <span className="text-violet-400 font-semibold">{activeFilter}</span>.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}