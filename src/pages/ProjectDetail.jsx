import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Github, ExternalLink, Calendar, Tag, CheckCircle2 } from "lucide-react";
import { projects } from "../data/blogData";

const statusConfig = {
  "已上线": { color: "bg-[#ADFF2F] text-[#1a1a1a]", dot: "bg-[#ADFF2F]" },
  "开发中": { color: "bg-blue-100 text-blue-800", dot: "bg-blue-500" },
  "实验中": { color: "bg-yellow-100 text-yellow-800", dot: "bg-yellow-500" },
  "已归档": { color: "bg-gray-200 text-gray-600", dot: "bg-gray-400" },
};

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#3d3d3d] text-xl mb-4">项目未找到</p>
          <Link to="/" className="text-[#ADFF2F] hover:underline font-mono">
            ← 返回首页
          </Link>
        </div>
      </div>
    );
  }

  const status = statusConfig[project.status] || statusConfig["实验中"];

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
          <span className="font-mono text-xs text-[#999]">项目详情</span>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Project Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold ${status.color}`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`}></span>
              {project.status}
            </span>
            <span className="flex items-center gap-1.5 text-[#999] text-xs font-mono">
              <Calendar className="w-3.5 h-3.5" />
              {project.date}
            </span>
          </div>

          <h1 className="text-4xl font-bold text-[#1a1a1a] mb-4 leading-tight">
            {project.title}
          </h1>
          <p className="text-lg text-[#555] leading-relaxed max-w-2xl">
            {project.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 mt-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] text-white rounded-lg text-sm font-mono hover:bg-[#333] transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-[#ADFF2F] text-[#1a1a1a] rounded-lg text-sm font-mono hover:bg-[#ADFF2F] transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                在线演示
              </a>
            )}
          </div>
        </div>

        {/* Screenshot */}
        <div className="mb-10 rounded-xl overflow-hidden border border-[#e8e4dc] shadow-sm">
          <img
            src={project.screenshot}
            alt={project.title}
            className="mx-auto object-cover w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Tech Stack */}
          <div className="md:col-span-1">
            <h2 className="text-sm font-mono font-semibold text-[#999] uppercase tracking-wider mb-4 flex items-center gap-2">
              <Tag className="w-3.5 h-3.5" />
              技术栈
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 bg-[#f0ede6] text-[#3d3d3d] rounded-md text-xs font-mono border border-[#e8e4dc]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div className="md:col-span-2">
            <h2 className="text-sm font-mono font-semibold text-[#999] uppercase tracking-wider mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              核心功能
            </h2>
            <ul className="space-y-3">
              {project.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="mt-1 w-4 h-4 rounded-full bg-[#ADFF2F] flex-shrink-0 flex items-center justify-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]"></span>
                  </span>
                  <span className="text-[#3d3d3d] text-sm leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Back Link */}
        <div className="mt-16 pt-8 border-t border-[#e8e4dc]">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#666] hover:text-[#ADFF2F] transition-colors font-mono text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            返回所有项目
          </Link>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetail;
