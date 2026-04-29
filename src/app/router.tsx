import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "./layout/AppLayout";
import { DashboardPage } from "../pages/dashboard/DashboardPage";
import { ProjectListPage } from "../pages/projects/ProjectListPage";
import { ProjectDetailPage } from "../pages/project-detail/ProjectDetailPage";
import { MemberListPage } from "../pages/members/MemberListPage";

export const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: "/dashboard",
        element: <DashboardPage />,
      },
      {
        path: "/projects",
        element: <ProjectListPage />,
      },
      {
        path: "/projects/:projectId",
        element: <ProjectDetailPage />,
      },
      {
        path: "/members",
        element: <MemberListPage />,
      },
    ],
  },
]);
