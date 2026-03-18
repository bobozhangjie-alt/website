import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Github,
  Mail,
  Users,
  Eye,
  FolderOpen,
  Star,
  ArrowRight,
  Rocket,
  BookOpen,
  ChevronRight,
  AlertCircle,
  Zap,
  Clock,
  ExternalLink,
  TrendingUp,
} from "lucide-react";
import { projects, weeklyUpdates, metrics } from "../data/blogData";

const statusConfig = {
  已上线: { color: "bg-[#ADFF2F] text-[#1a1a1a]", dot: "bg-[#1a1a1a]" },
  开发中: { color: "bg-blue-100 text-blue-800", dot: "bg-blue-500" },
  实验中: { color: "bg-yellow-100 text-yellow-800", dot: "bg-yellow-500" },
  已归档: { color: "bg-gray-200 text-gray-500", dot: "bg-gray-400" },
};

const itemTypeConfig = {
  shipped: { icon: Rocket, color: "text-[#ADFF2F]", label: "发布" },
  learned: { icon: BookOpen, color: "text-blue-500", label: "学习" },
  next: { icon: ChevronRight, color: "text-purple-500", label: "计划" },
  struggle: { icon: AlertCircle, color: "text-orange-500", label: "挑战" },
};

const MetricCard = ({ icon: Icon, label, value, sub, growth }) => (
  <div className="bg-white border border-[#e8e4dc] rounded-xl p-5 hover:border-[#ADFF2F] transition-colors group">
    <div className="flex items-start justify-between mb-3">
      <div className="w-8 h-8 rounded-lg bg-[#f0ede6] flex items-center justify-center group-hover:bg-[#ADFF2F]/20 transition-colors">
        <Icon className="w-4 h-4 text-[#555]" />
      </div>
      {growth && (
        <span className="flex items-center gap-1 text-xs font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
          <TrendingUp className="w-3 h-3" />
          {growth}
        </span>
      )}
    </div>
    <div className="text-2xl font-bold text-[#1a1a1a] font-mono mb-0.5">
      {typeof value === "number" ? value.toLocaleString() : value}
    </div>
    <div className="text-xs text-[#999] font-mono">{label}</div>
    {sub && <div className="text-xs text-[#bbb] mt-1">{sub}</div>}
  </div>
);

const Index = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  // Combine and sort timeline items
  const timelineItems = [
    ...projects.map((p) => ({ ...p, _type: "project" })),
    ...weeklyUpdates.map((w) => ({ ...w, _type: "weekly" })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#2c2c2c]">
      {/* Navigation */}
      <header className="border-b border-[#e8e4dc] bg-[#FAF9F6] sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#ADFF2F] rounded flex items-center justify-center">
              <span className="text-[#1a1a1a] text-xs font-black">B</span>
            </div>
            <span className="font-mono font-bold text-[#1a1a1a] text-sm">构建日志</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="font-mono text-sm text-[#555] hover:text-[#1a1a1a] transition-colors">
              首页
            </Link>
            <Link to="/weekly" className="font-mono text-sm text-[#555] hover:text-[#1a1a1a] transition-colors">
              每周更新
            </Link>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-mono text-sm text-[#555] hover:text-[#1a1a1a] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          </nav>
          <button className="px-4 py-1.5 bg-[#ADFF2F] text-[#1a1a1a] rounded-lg text-xs font-mono font-bold hover:bg-[#9ef020] transition-colors">
            订阅简报
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ADFF2F] animate-pulse"></span>
            <span className="font-mono text-xs text-[#999] uppercase tracking-wider">公开构建中</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-[#1a1a1a] leading-tight mb-5">
            构建日志
          </h1>
          <p className="text-lg text-[#555] max-w-xl leading-relaxed mb-8">
            公开记录产品开发过程中的项目、实验和经验教训。
            每周更新，真实记录创客之路上的每一步。
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#1a1a1a] text-white rounded-xl text-sm font-mono font-semibold hover:bg-[#333] transition-colors"
            >
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <Link
              to="/weekly"
              className="flex items-center gap-2 px-5 py-2.5 border-2 border-[#ADFF2F] text-[#1a1a1a] rounded-xl text-sm font-mono font-semibold hover:bg-[#ADFF2F] transition-colors"
            >
              <Zap className="w-4 h-4" />
              每周更新
            </Link>
            <button
              onClick={() => document.getElementById("subscribe-section").scrollIntoView({ behavior: "smooth" })}
              className="flex items-center gap-2 px-5 py-2.5 border border-[#e8e4dc] text-[#555] rounded-xl text-sm font-mono hover:border-[#ccc] transition-colors"
            >
              <Mail className="w-4 h-4" />
              订阅简报
            </button>
          </div>
        </section>

        {/* Metrics Dashboard */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-5">
            <h2 className="font-mono text-sm font-semibold text-[#999] uppercase tracking-wider">
              公开指标
            </h2>
            <div className="flex-1 h-px bg-[#e8e4dc]"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              icon={Eye}
              label="总访客数"
              value={metrics.visitors.total}
              sub={`本月 +${metrics.visitors.thisMonth}`}
              growth={metrics.visitors.growth}
            />
            <MetricCard
              icon={Users}
              label="订阅者"
              value={metrics.subscribers.total}
              sub={`本月 +${metrics.subscribers.thisMonth}`}
              growth={metrics.subscribers.growth}
            />
            <MetricCard
              icon={FolderOpen}
              label="项目总数"
              value={metrics.projects.total}
              sub={`${metrics.projects.shipped} 已上线 · ${metrics.projects.inProgress} 进行中`}
            />
            <MetricCard
              icon={Star}
              label="GitHub Stars"
              value={metrics.githubStars.total}
              sub={`本月 +${metrics.githubStars.thisMonth}`}
              growth={metrics.githubStars.growth}
            />
          </div>
        </section>

        {/* Timeline */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <h2 className="font-mono text-sm font-semibold text-[#999] uppercase tracking-wider">
              时间轴
            </h2>
            <div className="flex-1 h-px bg-[#e8e4dc]"></div>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-[#e8e4dc]"></div>

            <div className="space-y-8">
              {timelineItems.map((item) => {
                if (item._type === "project") {
                  const status = statusConfig[item.status] || statusConfig["实验中"];
                  return (
                    <div key={item.id} className="relative pl-12 group">
                      {/* Timeline dot */}
                      <div className="absolute left-2 top-1.5 w-4 h-4 rounded-full bg-[#FAF9F6] border-2 border-[#e8e4dc] group-hover:border-[#ADFF2F] transition-colors z-10"></div>

                      <Link to={`/project/${item.id}`} className="block">
                        <div className="bg-white border border-[#e8e4dc] rounded-xl p-5 hover:border-[#ADFF2F] hover:shadow-sm transition-all">
                          <div className="flex items-start justify-between gap-4 mb-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-mono text-xs text-[#bbb]">{item.date}</span>
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono font-semibold ${status.color}`}
                              >
                                <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
                                {item.status}
                              </span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#ccc] group-hover:text-[#ADFF2F] transition-colors flex-shrink-0 mt-0.5" />
                          </div>
                          <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">{item.title}</h3>
                          <p className="text-sm text-[#666] leading-relaxed mb-4">{item.description}</p>
                          <div className="flex flex-wrap gap-1.5">
                            {item.stack.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 bg-[#f0ede6] text-[#555] rounded text-xs font-mono border border-[#e8e4dc]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                } else {
                  // Weekly update
                  return (
                    <div key={item.id} className="relative pl-12 group">
                      {/* Timeline dot - smaller for weekly */}
                      <div className="absolute left-2.5 top-2 w-3 h-3 rounded-full bg-[#ADFF2F]/30 border border-[#ADFF2F] z-10"></div>

                      <Link to="/weekly" className="block">
                        <div className="border-l-2 border-[#f0ede6] pl-4 hover:border-[#ADFF2F] transition-colors py-1">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="font-mono text-xs font-bold text-[#ADFF2F]">{item.week}</span>
                            <span className="font-mono text-xs text-[#bbb]">{item.date}</span>
                            <span className="flex items-center gap-1 font-mono text-xs text-[#ccc]">
                              <Clock className="w-3 h-3" />
                              {item.readTime}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-[#333] mb-1 group-hover:text-[#1a1a1a] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-xs text-[#888] leading-relaxed line-clamp-2">{item.summary}</p>
                          <div className="flex items-center gap-3 mt-2">
                            {item.items.slice(0, 3).map((entry, i) => {
                              const config = itemTypeConfig[entry.type] || itemTypeConfig.learned;
                              const Icon = config.icon;
                              return (
                                <span key={i} className={`flex items-center gap-1 text-xs font-mono ${config.color}`}>
                                  <Icon className="w-3 h-3" />
                                  {config.label}
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      </Link>
                    </div>
                  );
                }
              })}
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="mb-16">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <h2 className="font-mono text-sm font-semibold text-[#999] uppercase tracking-wider">
                所有项目
              </h2>
              <div className="h-px w-16 bg-[#e8e4dc]"></div>
            </div>
            <Link
              to="/weekly"
              className="flex items-center gap-1 text-xs font-mono text-[#999] hover:text-[#ADFF2F] transition-colors"
            >
              查看更新日志
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((project) => {
              const status = statusConfig[project.status] || statusConfig["实验中"];
              return (
                <Link key={project.id} to={`/project/${project.id}`} className="group block">
                  <div className="bg-white border border-[#e8e4dc] rounded-xl overflow-hidden hover:border-[#ADFF2F] hover:shadow-md transition-all h-full">
                    <div className="relative overflow-hidden h-40">
                      <img
                        src={project.screenshot}
                        alt={project.title}
                        className="mx-auto object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      <div className="absolute bottom-3 left-3">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono font-semibold ${status.color}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
                          {project.status}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-bold text-[#1a1a1a] group-hover:text-[#333] transition-colors">
                          {project.title}
                        </h3>
                        <ExternalLink className="w-3.5 h-3.5 text-[#ccc] group-hover:text-[#ADFF2F] transition-colors flex-shrink-0 mt-0.5" />
                      </div>
                      <p className="text-xs text-[#777] leading-relaxed mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-[#f0ede6] text-[#666] rounded text-xs font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.stack.length > 3 && (
                          <span className="px-2 py-0.5 text-[#bbb] text-xs font-mono">
                            +{project.stack.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Newsletter Subscribe */}
        <section id="subscribe-section" className="mb-16">
          <div className="bg-[#1a1a1a] rounded-2xl p-8 md:p-10">
            <div className="max-w-lg mx-auto text-center">
              <div className="w-10 h-10 bg-[#ADFF2F] rounded-xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-5 h-5 text-[#1a1a1a]" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">订阅简报</h2>
              <p className="text-[#888] text-sm mb-6 leading-relaxed">
                每周一封邮件，包含最新项目进展、学到的东西和值得分享的资源。
                无垃圾邮件，随时可退订。
              </p>
              {subscribed ? (
                <div className="flex items-center justify-center gap-2 text-[#ADFF2F] font-mono text-sm">
                  <span className="w-5 h-5 rounded-full bg-[#ADFF2F] flex items-center justify-center">
                    <span className="text-[#1a1a1a] text-xs font-bold">✓</span>
                  </span>
                  订阅成功！感谢你的关注 🎉
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex items-center gap-3 max-w-sm mx-auto">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="flex-1 px-4 py-2.5 bg-[#2a2a2a] border border-[#444] rounded-xl text-white text-sm font-mono placeholder-[#555] focus:outline-none focus:border-[#ADFF2F] transition-colors"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#ADFF2F] text-[#1a1a1a] rounded-xl text-sm font-mono font-bold hover:bg-[#9ef020] transition-colors whitespace-nowrap"
                  >
                    订阅
                  </button>
                </form>
              )}
              <p className="text-[#555] text-xs mt-4 font-mono">
                已有 {metrics.subscribers.total} 位订阅者
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#e8e4dc] bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-[#ADFF2F] rounded flex items-center justify-center">
                <span className="text-[#1a1a1a] text-xs font-black">B</span>
              </div>
              <span className="font-mono text-sm text-[#555]">构建日志</span>
            </div>
            <div className="flex items-center gap-6">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono text-[#999] hover:text-[#1a1a1a] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href="mailto:hello@example.com"
                className="flex items-center gap-1.5 text-xs font-mono text-[#999] hover:text-[#1a1a1a] transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                联系我
              </a>
            </div>
            <div className="text-xs font-mono text-[#bbb]">
              © 2024 构建日志 · CC BY 4.0 许可
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
