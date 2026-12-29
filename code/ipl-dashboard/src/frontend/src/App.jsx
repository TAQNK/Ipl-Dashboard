import { lazy, Suspense } from "react";
import {HashRouter, Routes, Route, Navigate, useParams } from "react-router";
import { Shell } from "./layouts/Shell";
import { DiscoveryPage } from "./pages/DiscoveryPage";

const TeamPage = lazy(() => import("./pages/TeamPage"));
const MatchesPage = lazy(() => import("./pages/MatchesPage"));

function LegacyMatches() {
  const { teamName, year } = useParams();
  return <Navigate replace to={"/teams/" + encodeURIComponent(teamName) + "?season=" + encodeURIComponent(year)}/>;
}

export default function App() {
  return <HashRouter><Suspense fallback={<div className="page-wrap notice" role="status">Loading page…</div>}>
    <Routes><Route element={<Shell/>}>
      <Route index element={<DiscoveryPage/>}/>
      <Route path="teams" element={<DiscoveryPage directoryOnly/>}/>
      <Route path="teams/:teamName" element={<TeamPage/>}/>
      <Route path="teams/:teamName/matches/:year" element={<LegacyMatches/>}/>
      <Route path="matches" element={<MatchesPage/>}/>
      <Route path="*" element={<div className="page-wrap notice">Page not found. <a href="/">Return home</a></div>}/>
    </Route></Routes>
  </Suspense></HashRouter>;
}

