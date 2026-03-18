import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Rocket, BookOpen, Zap, ChevronRight, AlertCircle } from "lucide-react";
import { weeklyUpdates } from "../data/blogData";

const itemTypeConfig = {
  shipped: {
    icon: Rocket,
    label: "已发布",
    color: "text-[#ADFF2F]",
    bg: "bg-[#ADFF2F]/10",
    border: "border-[#ADFF2F]/30",
  },
  learned: {
    icon: BookOpen,
    label: "学到了",
    color: "text-blue-500",
    bg: "bg-blue-50",
    border: "border-blue-200",
  },
  next: {
    icon: ChevronRight,
    label: "下周计划",
    color: "text-purple-500",
    bg: "bg-purple-50",
    border: "border-purple-200",
  },
  struggle: {
    icon: AlertCircle,
    label: "遇到困难",
    color: "text-orange-500",
    bg: "bg-orange-50",
    border: "border-orange-200",
  },
};

const WeeklyUpdates = () => {
  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2c2c2c]">
      {/* Header */}
      <header className="border-b border-[#e8e4dc] bg-[#FAF9F6] sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center gap-2 text-[#666] hover:text-[#2c2c2c] transition-colors font-mono text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            构建日志
          </Link>
          <span className="font-mono text-xs text-[#999]">每周更新</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Page Title */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-5 h-5 text-[#ADFF2F]" />
            <span className="font-mono text-sm text-[#999] uppercase tracking-wider">更新日志</span>
          </div>
          <h1 className="text-4xl font-bold text-[#1a1a1a] mb-3">每周更新</h1>
          <p className="text-[#666] text-lg max-w-xl">
            每周记录构建进展、学到的东西和遇到的挑战。公开构建，公开学习。
          </p>
        </div>

        {/* Updates List */}
        <div className="space-y-10">
          {weeklyUpdates.map((update, index) => (
            <article
              key={update.id}
              className="relative pl-8 border-l-2 border-[#e8e4dc] hover:border-[#ADFF2F] transition-colors group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#FAF9F6] border-2 border-[#e8e4dc] group-hover:border-[#ADFF2F] transition-colors"></div>

              {/* Week badge */}
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-xs font-bold text-[#ADFF2F] bg-[#ADFF2F]/10 px-2 py-0.5 rounded">
                  {update.week}
                </span>
                <span className="font-mono text-xs text-[#999]">{update.date}</span>
                <span className="flex items-center gap-1 font-mono text-xs text-[#bbb]">
                  <Clock className="w-3 h-3" />
                  {update.readTime}
                </span>
              </div>

              <h2 className="text-xl font-bold text-[#1a1a1a] mb-2 group-hover:text-[#333] transition-colors">
                {update.title}
              </h2>
              <p className="text-[#666] text-sm leading-relaxed mb-5">{update.summary}</p>

              {/* Update Items */}
              <div className="space-y-2">
                {update.items.map((item, i) => {
                  const config = itemTypeConfig[item.type] || itemTypeConfig.learned;
                  const Icon = config.icon;
                  return (
                    <div
                      key={i}
                      className={`flex items-start gap-3 px-3 py-2 rounded-lg border ${config.bg} ${config.border}`}
                    >
                      <Icon className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${config.color}`} />
                      <div className="flex items-center gap-2 min-w-0">
                        <span className={`text-xs font-mono font-semibold ${config.color} flex-shrink-0`}>
                          {config.label}
                        </span>
                        <span className="text-xs text-[#444] leading-relaxed">{item.text}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {index < weeklyUpdates.length - 1 && (
                <div className="mt-6 h-px bg-transparent"></div>
              )}
            </article>
          ))}
        </div>

        {/* Subscribe CTA */}
        <div className="mt-16 p-8 bg-[#1a1a1a] rounded-2xl text-center">
          <h3 className="text-white text-xl font-bold mb-2">不想错过每周更新？</h3>
          <p className="text-[#999] text-sm mb-6">订阅简报，每周一直接发到你的邮箱。</p>
          <div className="flex items-center gap-3 max-w-sm mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-2.5 bg-[#2a2a2a] border border-[#444] rounded-lg text-white text-sm font-mono placeholder-[#666] focus:outline-none focus:border-[#ADFF2F]"
            />
            <button className="px-4 py-2.5 bg-[#ADFF2F] text-[#1a1a1a] rounded-lg text-sm font-mono font-bold hover:bg-[#9ef020] transition-colors whitespace-nowrap">
              订阅
            </button>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-10 pt-8 border-t border-[#e8e4dc]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#666] hover:text-[#ADFF2F] transition-colors font-mono text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            返回首页
          </Link>
        </div>
      </main>
    </div>
  );
};

export default WeeklyUpdates;
