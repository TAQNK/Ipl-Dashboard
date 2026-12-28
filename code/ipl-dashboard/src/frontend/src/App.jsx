import MainLayout from "./layouts/MainLayout";
import { TeamPage } from "./pages/TeamPage";
import { Index } from "./pages/Index";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router";
import MatchPage from "./pages/MatchPage";
const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Index />} />
          <Route path="/teams/:teamName" element={<TeamPage />} />
          <Route
            path="/teams/:teamName/matches/:year"
            element={<MatchPage />}
          />
        </Route> 
      </Routes>
    </BrowserRouter>
  );
};

export default App;
