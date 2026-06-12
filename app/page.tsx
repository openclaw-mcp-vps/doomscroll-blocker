export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#30363d] px-6 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-lg">DoomScroll Blocker</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] px-4 py-2 rounded-md text-sm font-semibold hover:bg-[#79b8ff] transition-colors">
          Get Started
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          GPS-Verified Digital Wellness
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6">
          Social media only works<br />
          <span className="text-[#58a6ff]">when you go outside</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          DoomScroll Blocker uses your GPS to verify you're physically outdoors before unlocking social media. No cheating. No willpower required.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] px-8 py-3 rounded-md font-bold text-base hover:bg-[#79b8ff] transition-colors">
            Start Blocking — $5/mo
          </a>
          <a href="#how" className="border border-[#30363d] px-8 py-3 rounded-md font-semibold text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
            See How It Works
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
          <div>
            <div className="text-2xl font-bold text-white">2.4h</div>
            <div className="text-sm text-[#8b949e]">avg daily saved</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">12k+</div>
            <div className="text-sm text-[#8b949e]">users outside</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white">4.8★</div>
            <div className="text-sm text-[#8b949e]">user rating</div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-[#161b22] border-y border-[#30363d] py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Set Your Rules", desc: "Choose which social media sites to block and configure your outdoor unlock radius." },
              { step: "02", title: "Go Outside", desc: "Your phone's GPS detects when you leave home or office. Fresh air = social media access." },
              { step: "03", title: "Stay Focused Indoors", desc: "Back inside? Sites are blocked automatically. No manual toggles, no willpower battles." }
            ].map((item) => (
              <div key={item.step} className="bg-[#0d1117] border border-[#30363d] rounded-xl p-6">
                <div className="text-[#58a6ff] font-mono text-sm mb-3">{item.step}</div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] mb-12">One plan. Everything included. Cancel anytime.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wider mb-2">Pro Plan</div>
          <div className="text-5xl font-extrabold text-white mb-1">$5</div>
          <div className="text-[#8b949e] text-sm mb-8">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "GPS-based site blocking",
              "Unlimited blocked sites",
              "Browser extension + DNS filter",
              "Usage analytics dashboard",
              "Family sharing (up to 5)",
              "Priority support"
            ].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{feat}</span>
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] py-3 rounded-lg font-bold text-base hover:bg-[#79b8ff] transition-colors text-center">
            Start Free Trial
          </a>
          <p className="text-[#8b949e] text-xs mt-4">7-day free trial · No credit card required</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#161b22] border-t border-[#30363d] py-20">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">FAQ</h2>
          <div className="space-y-6">
            {[
              {
                q: "How does GPS verification work?",
                a: "We use your browser's Geolocation API to check your coordinates against your configured home/office zones. When you're outside those zones, social media is unblocked automatically."
              },
              {
                q: "Can I cheat the system by spoofing GPS?",
                a: "Our system cross-references GPS with Wi-Fi network data and movement patterns to detect spoofing. Repeated spoofing attempts trigger a 24-hour lockout."
              },
              {
                q: "Which sites and apps can I block?",
                a: "Any website via our browser extension (Chrome, Firefox, Safari) or DNS-level filtering. Includes presets for Twitter/X, Instagram, TikTok, Reddit, Facebook, and YouTube."
              }
            ].map((item) => (
              <div key={item.q} className="border border-[#30363d] rounded-xl p-6">
                <h3 className="text-white font-semibold mb-3">{item.q}</h3>
                <p className="text-[#8b949e] text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} DoomScroll Blocker · <a href="#" className="hover:text-[#58a6ff]">Privacy</a> · <a href="#" className="hover:text-[#58a6ff]">Terms</a></p>
      </footer>
    </main>
  );
}
