import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { HomePage } from "@/pages/HomePage";
import { ContentPage } from "@/pages/ContentPage";
import { FormazioneHubPage } from "@/pages/FormazioneHubPage";
import {
  TargetHubPage,
  TargetLandingPage,
} from "@/pages/TargetLandingPage";
import { PAGE_PATHS } from "@/data/pages";

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="formazione-e-risorse" element={<FormazioneHubPage />} />
          <Route
            path="gestione-documentale-per"
            element={<TargetHubPage />}
          />
          <Route
            path="gestione-documentale-per/:slug"
            element={<TargetLandingPage />}
          />
          {PAGE_PATHS.map((path) => {
            const clean = path.replace(/^\//, "").replace(/\/$/, "");
            return (
              <Route key={path} path={clean} element={<ContentPage />} />
            );
          })}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

