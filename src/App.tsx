import { Routes, Route } from "react-router";
import {
  LoginPage,
  SignupPage,
  ProjectsListPage,
  ProjectRoadmapPage,
  ProjectBoardPage,
  ProjectBacklogPage,
  ProjectOverview,
  LandingPage,
} from "./pages";
import AppLayout from "./components/layouts/AppLayout";
import RequireAuth from "./components/auth/RequireAuth";
import { Toaster } from "sonner";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<SignupPage />} />
        <Route
          path="/app"
          element={
            <RequireAuth>
              <AppLayout />
            </RequireAuth>
          }
        >
          <Route index element={<ProjectsListPage />} />
          <Route path=":projectId/roadmap" element={<ProjectRoadmapPage />} />
          <Route path=":projectId/backlog" element={<ProjectBacklogPage />} />
          <Route path=":projectId/board" element={<ProjectBoardPage />} />
          <Route path=":projectId" element={<ProjectOverview />} />
        </Route>
      </Routes>
      <Toaster richColors />
    </>
  );
};

export default App;
