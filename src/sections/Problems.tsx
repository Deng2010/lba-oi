import { useEffect, useRef, useState } from 'react';
import { FileCode, Hash, BarChart3 } from 'lucide-react';

const problemSets = [
  {
    round: 'LBA-OI Round 1',
    problems: [
      { id: 'A', name: '数据交锋', tags: ['数据结构', '模拟'], difficulty: '入门' },
      { id: 'B', name: '战术突破', tags: ['贪心', '策略'], difficulty: '普及' },
      { id: 'C', name: '策定乾坤', tags: ['动态规划'], difficulty: '提高' },
      { id: 'D', name: '单挑风云', tags: ['图论', '高级算法'], difficulty: '省选' },
    ],
  },
  {
    round: 'LBA-OI Round 3',
    problems: [
      { id: 'A', name: 'A_Step_Back', tags: ['基础算法'], difficulty: '入门' },
      { id: 'B', name: '回去！', tags: ['字符串'], difficulty: '普及' },
      { id: 'C', name: 'wywmrfz', tags: ['数学'], difficulty: '提高' },
      { id: 'D', name: '阵列之弈', tags: ['矩阵运算'], difficulty: '省选' },
    ],
  },
];

const difficultyColors: Record<string, string> = {
  入门: '#22c55e',
  普及: '#3b82f6',
  提高: '#f59e0b',
  省选: '#ef4444',
};

export function Problems() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="problems"
      ref={sectionRef}
      className="relative py-24 bg-[#020617]"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-radial from-[#38bdf8]/5 via-transparent to-transparent" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <span className="text-[#38bdf8] text-sm font-medium uppercase tracking-wider">
            Problems
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold text-white">
            原创<span className="text-gradient">题目</span>
          </h2>
          <p className="mt-4 text-[#94a3b8] max-w-2xl mx-auto">
            涵盖多种算法知识点，难度分布合理
          </p>
        </div>

        {/* Code Editor Style Container */}
        <div
          className={`rounded-xl overflow-hidden bg-[#0f172a] border border-[#1e293b] shadow-2xl transition-all duration-700 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
          }`}
        >
          {/* Window Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#1e293b]/50 border-b border-[#1e293b]">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ef4444]" />
              <div className="w-3 h-3 rounded-full bg-[#f59e0b]" />
              <div className="w-3 h-3 rounded-full bg-[#22c55e]" />
            </div>
            <div className="flex items-center gap-2 text-xs text-[#64748b]">
              <FileCode className="w-3 h-3" />
              <span>problems.cpp</span>
            </div>
            <div className="w-16" />
          </div>

          {/* Tabs */}
          <div className="flex border-b border-[#1e293b]">
            {problemSets.map((set, index) => (
              <button
                key={set.round}
                onClick={() => setActiveTab(index)}
                className={`px-4 py-2 text-sm font-medium transition-all ${
                  activeTab === index
                    ? 'text-white bg-[#6366f1]/10 border-b-2 border-[#6366f1]'
                    : 'text-[#64748b] hover:text-[#94a3b8]'
                }`}
              >
                {set.round}
              </button>
            ))}
          </div>

          {/* Problem List */}
          <div className="p-6 font-mono text-sm">
            <div className="mb-4 text-[#5c6370]">
              {'// '}题目列表 - {problemSets[activeTab].round}
            </div>
            <div className="space-y-3">
              {problemSets[activeTab].problems.map((problem) => (
                <div
                  key={problem.id}
                  className="group flex items-center gap-4 p-3 rounded-lg bg-[#1e293b]/30 hover:bg-[#1e293b]/50 transition-all cursor-pointer"
                >
                  {/* Problem ID */}
                  <span className="w-8 h-8 rounded bg-[#6366f1]/20 flex items-center justify-center text-[#6366f1] font-bold">
                    {problem.id}
                  </span>

                  {/* Problem Name */}
                  <span className="flex-1 text-[#e06c75]">{problem.name}</span>

                  {/* Tags */}
                  <div className="hidden sm:flex items-center gap-2">
                    {problem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-xs bg-[#1e293b] text-[#98c379]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Difficulty */}
                  <div
                    className="flex items-center gap-1 px-2 py-1 rounded text-xs"
                    style={{
                      backgroundColor: `${difficultyColors[problem.difficulty]}20`,
                      color: difficultyColors[problem.difficulty],
                    }}
                  >
                    <BarChart3 className="w-3 h-3" />
                    <span>{problem.difficulty}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Comment */}
            <div className="mt-6 text-[#5c6370]">
              {'/*'}
              <br />
              &nbsp;* 所有题目均已加入洛谷主题库
              <br />
              &nbsp;* 题解将在赛后公开
              <br />
              {' */'}
            </div>
          </div>
        </div>

        {/* Algorithm Tags */}
        <div
          className={`mt-8 flex flex-wrap justify-center gap-2 transition-all duration-700 delay-400 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {[
            '数据结构',
            '动态规划',
            '图论',
            '贪心',
            '字符串',
            '数学',
            '模拟',
            '矩阵运算',
          ].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-sm bg-[#0f172a] border border-[#1e293b] text-[#94a3b8] hover:border-[#6366f1]/50 hover:text-white transition-all"
            >
              <Hash className="w-3 h-3 inline mr-1" />
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
