import { HomeIcon, CalendarIcon, FolderIcon } from "lucide-react";
import Index from "./pages/Index.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import WeeklyUpdates from "./pages/WeeklyUpdates.jsx";

/**
 * Central place for defining the navigation items. Used for navigation components and routing.
 */
export const navItems = [
  {
    title: "Home",
    to: "/",
    icon: <HomeIcon className="h-4 w-4" />,
    page: <Index />,
  },
  {
    title: "Project Detail",
    to: "/project/:id",
    icon: <FolderIcon className="h-4 w-4" />,
    page: <ProjectDetail />,
  },
  {
    title: "Weekly Updates",
    to: "/weekly",
    icon: <CalendarIcon className="h-4 w-4" />,
    page: <WeeklyUpdates />,
  },
];
