import { useEffect, useRef, useState } from 'react';
import { Terminal, Target, Lightbulb, Rocket } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: '精准定位',
    description: '题目难度覆盖入门到省选，满足不同水平选手需求',
  },
  {
    icon: Lightbulb,
    title: '原创设计',
    description: '每道题目都经过精心构思，确保质量与创意并存',
  },
  {
    icon: Rocket,
    title: '持续成长',
    description: '从创立起不断积累经验，持续提升出题水平',
  },
];

const codeContent = `const team = {
  name: "LBA-OI",
  id: 112044,
  platform: "Luogu",
  founded: "2025",
  mission: "设计高质量算法竞赛题目",
  difficulty: ["入门", "普及", "提高", "省选"]
};`;

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [typedCode, setTypedCode] = useState('');
  const [codeIndex, setCodeIndex] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible && codeIndex < codeContent.length) {
      const timer = setTimeout(() => {
        setTypedCode((prev) => prev + codeContent[codeIndex]);
        setCodeIndex((prev) => prev + 1);
      }, 30);
      return () => clearTimeout(timer);
    }
  }, [isVisible, codeIndex]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-24 bg-[#020617]"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-radial from-[#4f46e5]/10 via-transparent to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#6366f1] text-sm font-medium uppercase tracking-wider">
            About Us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            关于 <span className="text-gradient">LBA-OI</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <p className="text-lg text-[#94a3b8] leading-relaxed">
              LBA-OI 成立于 2025 年，是一支专注于算法竞赛题目设计的洛谷团队。
            </p>
            <p className="text-[#64748b] leading-relaxed">
              我们的使命是为广大 OIer 提供高质量、有挑战性的竞赛题目，帮助选手在算法竞赛的道路上不断成长。
            </p>
            <p className="text-[#64748b] leading-relaxed">
              从团队创立之初，我们就开始谋划系列公开赛，经过数月的精心准备，终于与大家在洛谷见面。
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-3 gap-6 pt-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group p-4 rounded-xl bg-[#0f172a] border border-[#1e293b] hover:border-[#6366f1]/50 transition-all duration-300 hover:-translate-y-1"
                >
                  <feature.icon className="w-8 h-8 text-[#6366f1] mb-3 group-hover:scale-110 transition-transform" />
                  <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-[#64748b]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Code Block */}
          <div
            className={`transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <div className="rounded-xl overflow-hidden bg-[#0f172a] border border-[#1e293b] shadow-2xl">
              {/* Window Header */}
              <div className="flex items-center gap-2 px-4 py-3 bg-[#1e293b]/50 border-b border-[#1e293b]">
                <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
                <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
                <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
                <div className="ml-4 flex items-center gap-2 text-xs text-[#64748b]">
                  <Terminal className="w-3 h-3" />
                  <span>team-info.js</span>
                </div>
              </div>

              {/* Code Content */}
              <div className="p-6 font-mono text-sm">
                <pre className="text-[#94a3b8]">
                  <code>
                    {typedCode.split('\n').map((line, i) => (
                      <div key={i} className="flex">
                        <span className="text-[#475569] w-8 select-none">{i + 1}</span>
                        <span
                          dangerouslySetInnerHTML={{
                            __html: highlightCode(line),
                          }}
                        />
                      </div>
                    ))}
                    <span className="animate-blink text-[#6366f1]">|</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function highlightCode(line: string): string {
  return line
    .replace(/const|var|let/g, '<span class="text-[#c678dd]">$&</span>')
    .replace(/team|name|id|platform|founded|mission|difficulty/g, '<span class="text-[#e06c75]">$&</span>')
    .replace(/"[^"]*"/g, '<span class="text-[#98c379]">$&</span>')
    .replace(/\[|\]/g, '<span class="text-[#e5c07b]">$&</span>')
    .replace(/\/\/.*$/g, '<span class="text-[#5c6370]">$&</span>');
}
