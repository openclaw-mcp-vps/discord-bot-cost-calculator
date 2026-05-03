"use client";
import { useState } from "react";

const FEATURES = [
  { id: "music", label: "Music Streaming", cost: 2 },
  { id: "moderation", label: "Auto Moderation", cost: 1 },
  { id: "economy", label: "Economy System", cost: 1.5 },
  { id: "ai", label: "AI Responses", cost: 4 },
  { id: "logging", label: "Audit Logging", cost: 0.5 },
];

export default function Page() {
  const [servers, setServers] = useState(10);
  const [users, setUsers] = useState(500);
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) =>
    setSelected((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const featureCost = FEATURES.filter((f) => selected.includes(f.id)).reduce((a, f) => a + f.cost, 0);
  const serverCost = Math.ceil(servers / 10) * 1.2;
  const userCost = Math.ceil(users / 200) * 0.8;
  const total = (featureCost + serverCost + userCost).toFixed(2);

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-14">
        <h1 className="text-4xl font-bold text-[#58a6ff] mb-4">Discord Bot Cost Calculator</h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto">
          Estimate your Discord bot&apos;s monthly hosting costs based on server count, user load, and features.
        </p>
      </section>

      {/* Calculator */}
      <section className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 mb-14">
        <h2 className="text-xl font-semibold text-[#c9d1d9] mb-6">Configure Your Bot</h2>
        <div className="grid gap-6 mb-6">
          <label className="flex flex-col gap-1">
            <span className="text-sm text-[#8b949e]">Number of Servers: <strong className="text-[#58a6ff]">{servers}</strong></span>
            <input type="range" min={1} max={500} value={servers} onChange={(e) => setServers(+e.target.value)}
              className="accent-[#58a6ff] w-full" />
          </label>
          <label className="flex flex-col gap-1">
            <span className="text-sm text-[#8b949e]">Total Users: <strong className="text-[#58a6ff]">{users}</strong></span>
            <input type="range" min={50} max={10000} step={50} value={users} onChange={(e) => setUsers(+e.target.value)}
              className="accent-[#58a6ff] w-full" />
          </label>
        </div>
        <p className="text-sm text-[#8b949e] mb-3">Features:</p>
        <div className="grid grid-cols-2 gap-3 mb-8">
          {FEATURES.map((f) => (
            <button key={f.id} onClick={() => toggle(f.id)}
              className={`text-left px-4 py-2 rounded-lg border text-sm transition-colors ${
                selected.includes(f.id)
                  ? "bg-[#58a6ff] border-[#58a6ff] text-[#0d1117] font-semibold"
                  : "border-[#30363d] text-[#8b949e] hover:border-[#58a6ff]"
              }`}>
              {f.label} <span className="opacity-70">(+${f.cost}/mo)</span>
            </button>
          ))}
        </div>
        <div className="bg-[#0d1117] rounded-xl p-5 flex items-center justify-between">
          <span className="text-[#8b949e]">Estimated Monthly Cost</span>
          <span className="text-3xl font-bold text-[#58a6ff]">${total}<span className="text-base font-normal text-[#8b949e]">/mo</span></span>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-14">
        <h2 className="text-2xl font-bold text-center text-[#c9d1d9] mb-8">Unlock Full Access</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-[#c9d1d9] mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></p>
          <p className="text-[#8b949e] text-sm mb-6">Save and track unlimited cost estimates</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            <li>✓ Unlimited saved calculations</li>
            <li>✓ Cost history dashboard</li>
            <li>✓ Export reports as CSV</li>
            <li>✓ Priority support</li>
          </ul>
          <a href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-3 rounded-lg hover:bg-[#79b8ff] transition-colors">
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-center text-[#c9d1d9] mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-[#c9d1d9] mb-2">How accurate are the estimates?</h3>
            <p className="text-[#8b949e] text-sm">Estimates are based on typical VPS and cloud pricing for Discord bots. Actual costs vary by provider and usage patterns.</p>
          </div>
          <div className="border-b border-[#30363d] pb-6">
            <h3 className="font-semibold text-[#c9d1d9] mb-2">What hosting providers does this cover?</h3>
            <p className="text-[#8b949e] text-sm">The calculator uses averaged pricing across popular providers like DigitalOcean, Hetzner, and Railway.</p>
          </div>
          <div className="pb-6">
            <h3 className="font-semibold text-[#c9d1d9] mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your Lemon Squeezy customer portal with no questions asked.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
