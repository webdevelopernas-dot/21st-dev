/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainLayout } from "./components/layout/MainLayout";
import { HomePage } from "./pages/HomePage";
import { ComponentsPage } from "./pages/ComponentsPage";
import { CategoryPage } from "./pages/CategoryPage";
import { ThemesPage } from "./pages/ThemesPage";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function App() {
  return (
    <TooltipProvider>
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/components" element={<ComponentsPage />} />
            <Route path="/components/s/:categoryId" element={<CategoryPage />} />
            <Route path="/themes" element={<ThemesPage />} />
            <Route path="/templates" element={<HomePage />} /> {/* Placeholder */}
            <Route path="/agents" element={<HomePage />} /> {/* Placeholder */}
          </Routes>
        </MainLayout>
      </Router>
    </TooltipProvider>
  );
}

