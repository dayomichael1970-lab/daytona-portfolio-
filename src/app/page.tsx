"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Code2, Copy, Download, ExternalLink, Laptop, Layers, Mail, Server, ShieldCheck, Terminal } from "lucide-react";
const PROJECTS = [
  {
    id: "daytona-tec",
    tag: "B2B FINTECH & LOGISTICS ENGINE",
    title: "DAYTONA-tec Global Sourcing Hub",
    role: "Lead Full-Stack Developer & Systems Architect",
    liveUrl: "http://51.20.32.246",
    repoUrl: "https://github.com",
    problem: "Institutional protein buyers lacked real-time FOB valuation tools and verified cold-chain dispatch tracking across regional and export corridors.",
    solution: "Architected an end-to-end B2B wholesale marketplace featuring an Instant Volume Valuation Index, live market quote stream, and encrypted seller trade-desk portal.",
    impact: [
      "Engineered dynamic tonnage-to-FOB pricing calculations handling multi-million Naira bulk cargo quotes.",
      "Integrated live quote streaming and NAFDAC/Halal cold-chain compliance verification (-18°C).",
      "Deployed production infrastructure on Linux cloud servers with Nginx reverse-proxy routing.",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Linux", "Nginx"],
  },
  {
    id: "shopcraft",
    tag: "MULTI-TENANT E-COMMERCE SAAS",
    title: "ShopCraft SaaS Cloud Engine",
    role: "Full-Stack Software Engineer",
    liveUrl: "http://51.20.32.246:3001",
    repoUrl: "https://github.com",
    problem: "Independent merchants needed a way to launch branded, multi-product online storefronts in seconds without manual hosting or fragmented order tracking.",
    solution: "Built a full-stack multi-tenant SaaS engine provisioning instant custom storefront URLs (/store/your-brand), browser photo uploads, and isolated merchant dashboards.",
    impact: [
      "Built dynamic multi-tenant routing and JWT-secured merchant authentication with role isolation.",
      "Implemented browser product photo uploads via Multer alongside live inventory tracking.",
      "Developed an end-to-end customer order ledger with instant fulfillment status controls.",
    ],
    stack: ["Node.js", "Express", "SQLite", "JWT Auth", "Multer", "Multi-Tenant SaaS"],
  },
];

const SKILLS = [
  { category: "Frontend Engineering", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive UI/UX"] },
  { category: "Backend & Databases", items: ["Node.js & Express", "Multi-Tenant Architecture", "JWT Auth", "SQLite & SQL", "REST APIs"] },
  { category: "Cloud & DevOps", items: ["Vercel CI/CD", "Linux Server Admin", "Nginx Reverse Proxy", "Multi-Port Routing", "Git & GitHub"] },
];

export default function Portfolio() {
  const [copied, setCopied] = useState(false);
  const email = "omoodoara@gmail.com";

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="sticky top-0 z-50 border-b border-zinc-800 bg-[#09090B]/90 backdrop-blur">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-mono text-sm font-bold text-zinc-100">
            JEM<span className="text-emerald-400">.dev</span>
          </a>
          <div className="hidden sm:flex items-center gap-6 text-sm text-zinc-400">
            <a href="#work" className="hover:text-white">Work</a>
            <a href="#stack" className="hover:text-white">Stack</a>
            <a href="#contact" className="px-3.5 py-1.5 rounded bg-zinc-100 text-zinc-950 font-medium">Contact</a>
          </div>
        </div>
      </div>

      <div className="flex-1 max-w-5xl mx-auto px-6 w-full">
        <div className="py-24 border-b border-zinc-800">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 font-mono text-xs mb-6">
            Available for Full-Stack & Cloud Engineering Roles
          </div>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white">Joseph Ekundayo Michael</h1>
          <p className="mt-4 text-lg sm:text-xl text-zinc-400 max-w-2xl">
            Full-Stack Software Engineer building multi-tenant SaaS engines, real-time B2B valuation platforms, and resilient cloud infrastructure.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#work" className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-emerald-500 text-zinc-950 font-semibold text-sm hover:bg-emerald-400">
              Explore Case Studies <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="/Joseph-Ekundayo-Michael-Resume.pdf" download className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-zinc-700 bg-zinc-900 text-zinc-200 text-sm hover:border-zinc-500">
              <Download className="w-4 h-4" /> Download Resume
            </a>
          </div>
        </div>
  

<div id="work" className="py-20 border-b border-zinc-800">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">01 // Selected Work</p>
          <h2 className="text-3xl font-bold text-white mb-10">Production Systems & Case Studies</h2>
          <div className="space-y-10">
            {PROJECTS.map((p) => (
              <div key={p.id} className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div>
                    <span className="font-mono text-xs text-emerald-400">{p.tag}</span>
                    <h3 className="text-2xl font-bold text-white mt-1">{p.title}</h3>
                    <p className="text-sm text-zinc-400">{p.role}</p>
                  </div>
                  <div className="flex gap-3">
                    <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-zinc-700 text-xs text-zinc-300 hover:text-white">
                      Source <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white text-zinc-950 text-xs font-semibold">
                      Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6 py-5 border-y border-zinc-800 text-sm">
                  <div>
                    <p className="font-mono text-xs uppercase text-zinc-400 mb-1">The Problem</p>
                    <p className="text-zinc-300">{p.problem}</p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase text-zinc-400 mb-1">Engineering Solution</p>
                    <p className="text-zinc-300">{p.solution}</p>
                  </div>
                </div>
                <div className="mt-5 space-y-2 text-sm text-zinc-300">
                  {p.impact.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.stack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded bg-zinc-800 font-mono text-xs text-zinc-300">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="stack" className="py-20 border-b border-zinc-800">
          <p className="font-mono text-xs uppercase tracking-widest text-emerald-400 mb-2">02 // Technical Stack</p>
          <h2 className="text-3xl font-bold text-white mb-8">Core Capabilities</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {SKILLS.map((g) => (
              <div key={g.category} className="rounded-xl border border-zinc-800 bg-zinc-900/30 p-6">
                <div className="flex items-center gap-2 text-white font-semibold mb-3">
                  {g.category.includes("Frontend") && <Layers className="w-4 h-4 text-emerald-400" />}
                  {g.category.includes("Backend") && <Terminal className="w-4 h-4 text-emerald-400" />}
                  {g.category.includes("Cloud") && <Server className="w-4 h-4 text-emerald-400" />}
                  <span>{g.category}</span>
                </div>
                <div className="space-y-1.5 text-sm text-zinc-400">
                  {g.items.map((item) => (<div key={item}>• {item}</div>))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div id="contact" className="py-20">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8">
            <h2 className="text-2xl font-bold text-white mb-2">Let’s Discuss Your Engineering Team</h2>
            <p className="text-sm text-zinc-400 mb-6">Open to full-time roles, technical contracts, and software engineering opportunities.</p>
            <div className="flex flex-wrap gap-3 mb-6">
              <a href={`mailto:${email}`} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-500 text-zinc-950 font-semibold text-sm">
                <Mail className="w-4 h-4" /> Email Me
              </a>
              <button onClick={copyEmail} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-700 bg-zinc-950 text-zinc-200 text-sm font-mono cursor-pointer">
                {copied ? <><Check className="w-4 h-4 text-emerald-400" /> Copied!</> : <><Copy className="w-4 h-4" /> {email}</>}
              </button>
            </div>
            <div className="flex gap-6 pt-4 border-t border-zinc-800 text-sm text-zinc-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white">GitHub ↗</a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn ↗</a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-zinc-800 py-8 text-center text-xs text-zinc-500 font-mono">
        © 2026 Joseph Ekundayo Michael. Built with Next.js & Tailwind CSS.
      </div>
    </div>
  );
}