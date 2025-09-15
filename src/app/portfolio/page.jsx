"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Globe, Download, MapPin, Code2, Briefcase, Sparkles, ExternalLink, Phone } from "lucide-react";

// Portfolio page for Wale Adetokun — founder of Quiqerr
// Mobile-first, responsive, TailwindCSS + Framer Motion. Replace images in /public where indicated.

export default function WalePortfolio() {
  const profile = {
    name: "Wale Adetokun",
    title: "Founder • Full‑Stack Engineer",
    brand: "Quiqerr",
    location: "Lagos, Nigeria",
    email: "waleadetokun98@gmail.com",
    avatar: "/wale-avatar.jpg", // put your image in /public/wale-avatar.jpg
    summary:
      "I build product‑grade web & mobile platforms (MERN + Next.js) that scale — real‑time tracking, secure wallets, verification and multi‑role systems. I lead Quiqerr, a mobility super‑app focused on African cities.",
    social: {
      github: "https://github.com/waleadetokun98",
      linkedin: "https://www.linkedin.com/in/waleadetokun/",
      website: "https://quiqerr.com",
      resume: "/Wale_Adetokun_CV.pdf",
    },
  };

  const skills = {
    frontend: ["HTML5", "CSS3", "Tailwind", "Bootstrap", "JavaScript", "TypeScript", "React", "Next.js", "Angular", "React Native"],
    backend: ["Node.js", "Express", "Go (Golang)", "Python (Flask/Django)", "MongoDB", "PostgreSQL", "Redis"],
    devops: ["Docker", "CI/CD", "Vercel", "AWS", "Observability"],
    tools: ["Prisma", "Mongoose", "GraphQL", "REST", "Socket.IO", "Stripe/Paystack", "tRPC"],
  };

  const projects = [
    {
      title: "Quiqerr Mobility Super‑App",
      blurb:
        "Multi‑tenant platform for rides, delivery & errands — real‑time driver tracking, role dashboards, OTP auth and secure wallet/payment flows.",
      stack: ["Next.js", "Node", "MongoDB", "Socket.IO", "Tailwind"],
      image: "/projects/quiqerr.jpg",
      live: "https://quiqerr.com",
      repo: "#",
    },
    {
      title: "Artisan Marketplace",
      blurb: "Service marketplace for artisans & SMEs — bookings, reviews & payouts.",
      stack: ["React", "Express", "MongoDB", "Stripe"],
      image: "/projects/artisan.jpg",
      live: "#",
      repo: "#",
    },
  ];

  const experience = [
    {
      title: "Founder & Lead Engineer",
      company: "Quiqerr Tech",
      period: "2022 — Present",
      details: [
        "Built a multi‑service mobility super‑app used across multiple cities.",
        "Led engineering & product design — improved app reliability and scale.",
        "Implemented secure wallet, verification (NIN/BVN/ID), and real‑time location services.",
      ],
    },
    {
      title: "Senior Full‑Stack Engineer",
      company: "Startup XYZ",
      period: "2019 — 2022",
      details: ["Designed performant Next.js apps and internal tooling.", "Introduced testing & CI workflows."],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-100">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden ring-1 ring-slate-200">
              <Image src={profile.avatar} alt={profile.name} width={40} height={40} className="object-cover" />
            </div>
            <div>
              <div className="text-sm font-semibold">{profile.name}</div>
              <div className="text-xs text-slate-500">{profile.title} • {profile.brand}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a href={profile.social.resume} className="hidden sm:inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm bg-slate-900 text-white">
              <Download className="w-4 h-4" /> Resume
            </a>
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm ring-1 ring-slate-200">
              <Mail className="w-4 h-4" /> Contact
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center">
          <div className="md:col-span-2">
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 text-emerald-700 px-3 py-1 text-xs font-medium">
                <Sparkles className="w-4 h-4" /> Open to roles and strategic partnerships
              </div>

              <h1 className="mt-4 text-2xl font-extrabold sm:text-4xl">{profile.name}</h1>
              <p className="mt-3 text-base text-slate-700">{profile.summary}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={profile.social.github} target="_blank" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ring-1 ring-slate-200">
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a href={profile.social.linkedin} target="_blank" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ring-1 ring-slate-200">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href={profile.social.website} target="_blank" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm ring-1 ring-slate-200">
                  <Globe className="w-4 h-4" /> Website
                </a>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-xs text-slate-500">Role</div>
                  <div className="font-medium">{profile.title}</div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-xs text-slate-500">Location</div>
                  <div className="font-medium">{profile.location}</div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-xs text-slate-500">Stack</div>
                  <div className="font-medium">MERN • Next.js • Go • Python</div>
                </div>
                <div className="rounded-lg bg-white p-4 shadow-sm">
                  <div className="text-xs text-slate-500">Availability</div>
                  <div className="font-medium">Open to offers</div>
                </div>
              </div>
            </motion.div>
          </div>

          <aside className="flex justify-center md:justify-end">
            <div className="w-44 h-44 rounded-2xl overflow-hidden ring-4 ring-white shadow-xl">
              <Image src={profile.avatar} alt="Wale" width={176} height={176} className="object-cover" />
            </div>
          </aside>
        </section>

        {/* Skills */}
        <section id="skills" className="mt-10">
          <h2 className="text-lg font-bold">Expertise & Skills</h2>
          <p className="text-sm text-slate-600 mt-1">Frontend, backend, mobile and devops skills I use daily.</p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(skills).map(([k, list]) => (
              <div key={k} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="text-sm font-semibold capitalize">{k}</div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {list.map((s) => (
                    <span key={s} className="text-xs px-2 py-1 rounded-full bg-slate-50 border border-slate-200">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-10">
          <h2 className="text-lg font-bold">Selected Projects</h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {projects.map((p) => (
              <article key={p.title} className="rounded-2xl overflow-hidden bg-white shadow-sm">
                <div className="relative h-44 w-full">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg">{p.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{p.blurb}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span key={t} className="text-xs px-2 py-1 rounded-full bg-slate-50 border">{t}</span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center gap-3 text-sm">
                    <a href={p.live} target="_blank" className="inline-flex items-center gap-2 text-emerald-700">Live <ExternalLink className="w-4 h-4" /></a>
                    <a href={p.repo} target="_blank" className="inline-flex items-center gap-2">Repo <Github className="w-4 h-4" /></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mt-10">
          <h2 className="text-lg font-bold">Experience</h2>
          <div className="mt-4 space-y-4">
            {experience.map((e) => (
              <div key={e.title} className="rounded-2xl bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold">{e.title}</div>
                    <div className="text-xs text-slate-500">{e.company}</div>
                  </div>
                  <div className="text-xs text-slate-500">{e.period}</div>
                </div>
                <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
                  {e.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-10 mb-12">
          <h2 className="text-lg font-bold">Work with me</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-full w-12 h-12 bg-slate-100 flex items-center justify-center"><Phone className="w-5 h-5 text-slate-600" /></div>
                <div>
                  <div className="text-xs text-slate-500">Call</div>
                  <div className="font-medium">+234 901 234 5678</div>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-xs text-slate-500">Email</div>
                <a href={`mailto:${profile.email}`} className="text-emerald-700 font-medium">{profile.email}</a>
              </div>

              <div className="mt-6">
                <a href={profile.social.linkedin} target="_blank" className="inline-flex items-center gap-2 rounded-lg px-3 py-2 bg-emerald-600 text-white">Connect on LinkedIn</a>
              </div>
            </div>

            <form className="rounded-2xl bg-white p-6 shadow-sm">
              <label className="text-xs text-slate-500">Name</label>
              <input className="mt-1 w-full rounded-md border p-2" placeholder="Your name" />

              <label className="mt-3 text-xs text-slate-500">Email</label>
              <input className="mt-1 w-full rounded-md border p-2" placeholder="you@company.com" />

              <label className="mt-3 text-xs text-slate-500">Message</label>
              <textarea className="mt-1 w-full rounded-md border p-2" rows={4} placeholder="Brief about the project" />

              <button className="mt-4 w-full rounded-md bg-emerald-600 text-white py-2">Send message</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Wale Adetokun — {profile.brand}. Built with Next.js & Tailwind.
      </footer>
    </div>
  );
}
