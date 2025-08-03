"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
      {/* Hero Section */}
      <section className="px-6">
        <div className="max-w-4xl w-full">
          <div className={`transition-all duration-1000 ease-out ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <h1 className="text-6xl md:text-8xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-zinc-300 to-zinc-500 bg-clip-text text-transparent">
                Hi, I'm Conner
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed max-w-3xl">
              Founder. 2 Exits. Building AI-native team collaboration that makes Slack obsolete.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}