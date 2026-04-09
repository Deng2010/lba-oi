import { useEffect, useRef } from 'react';
import { ArrowRight, Users, Trophy, Code } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { icon: Trophy, value: '3+', label: '场公开赛' },
  { icon: Code, value: '10+', label: '道原创题目' },
  { icon: Users, value: '5+', label: '名核心成员' },
];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const children = hero.querySelectorAll('.animate-in');
    children.forEach((child, index) => {
      (child as HTMLElement).style.animationDelay = `${index * 100 + 300}ms`;
      (child as HTMLElement).classList.add('animate-fade-in-up');
    });
  }, []);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#020617]"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40"
        style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/50 via-transparent to-[#020617]" />

      {/* Decorative Elements */}
      <div className="absolute top-1/4 left-10 w-20 h-20 border border-[#6366f1]/30 rounded-lg animate-rotate-slow opacity-30" />
      <div className="absolute bottom-1/4 right-10 w-32 h-32 border border-[#8b5cf6]/30 rounded-full animate-rotate-slow opacity-30" style={{ animationDirection: 'reverse' }} />
      <div className="absolute top-1/3 right-1/4 w-4 h-4 bg-[#6366f1] rounded-full animate-float opacity-50" />
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-[#8b5cf6] rounded-full animate-float opacity-50" style={{ animationDelay: '1s' }} />

      {/* Code Snippets Decoration */}
      <div className="absolute top-32 left-8 hidden lg:block text-[#1e293b] text-sm font-mono animate-float">
        <pre>{`#include <bits/stdc++.h>
using namespace std;`}</pre>
      </div>
      <div className="absolute bottom-32 right-8 hidden lg:block text-[#1e293b] text-sm font-mono animate-float" style={{ animationDelay: '1.5s' }}>
        <pre>{`int main() {
  ios::sync_with_stdio(false);
  return 0;
}`}</pre>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="animate-in opacity-0 translate-y-8 transition-all duration-700">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#6366f1]/10 border border-[#6366f1]/30 text-[#6366f1] text-sm">
            <span className="w-2 h-2 rounded-full bg-[#6366f1] animate-pulse" />
            洛谷算法竞赛出题团队
          </span>
        </div>

        {/* Title */}
        <h1 className="animate-in opacity-0 translate-y-8 transition-all duration-700 mt-8 text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight">
          <span className="text-gradient">LBA-OI</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-in opacity-0 translate-y-8 transition-all duration-700 mt-6 text-xl sm:text-2xl text-[#94a3b8]">
          专注高质量竞赛题目设计
        </p>

        {/* Description */}
        <p className="animate-in opacity-0 translate-y-8 transition-all duration-700 mt-4 max-w-2xl mx-auto text-[#64748b]">
          我们是一支热爱算法竞赛的团队，致力于设计从入门到省选难度的优质题目，为OIer提供最佳的比赛体验。
        </p>

        {/* CTA Buttons */}
        <div className="animate-in opacity-0 translate-y-8 transition-all duration-700 mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-gradient-primary hover:opacity-90 text-white glow-primary group"
          >
            <a href="#contests">
              探索比赛
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-[#1e293b] hover:bg-[#1e293b] text-white"
          >
            <a href="#join">加入我们</a>
          </Button>
        </div>

        {/* Stats */}
        <div className="animate-in opacity-0 translate-y-8 transition-all duration-700 mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-2">
                <stat.icon className="w-5 h-5 text-[#6366f1]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-[#64748b]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-[#1e293b] flex justify-center pt-2">
          <div className="w-1 h-2 rounded-full bg-[#6366f1]" />
        </div>
      </div>

      <style>{`
        .animate-fade-in-up {
          animation: fadeInUp 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
