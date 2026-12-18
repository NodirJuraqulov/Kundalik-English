import { lazy, Suspense } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { CelebrationHost, ConfettiHost, Toaster } from '../ui/Hosts'
import { AchievementsWatcher } from './AchievementsWatcher'
import { AppShell } from './AppShell'
import { Splash, RouteFallback } from './Splash'
import { UpdatePrompt } from './UpdatePrompt'
import { useBootstrap } from './useBootstrap'

const TodayPage = lazy(() => import('../features/today/TodayPage'))
const LearnPage = lazy(() => import('../features/learn/LearnPage'))
const TopicPage = lazy(() => import('../features/learn/TopicPage'))
const PatternsPage = lazy(() => import('../features/patterns/PatternsPage'))
const StudioPage = lazy(() => import('../features/patterns/StudioPage'))
const NotebookPage = lazy(() => import('../features/patterns/NotebookPage'))
const KinoPage = lazy(() => import('../features/kino/KinoPage'))
const ScenePage = lazy(() => import('../features/kino/ScenePage'))
const MePage = lazy(() => import('../features/me/MePage'))
const SettingsPage = lazy(() => import('../features/me/SettingsPage'))
const SessionPage = lazy(() => import('../features/session/SessionPage'))

export function App() {
  const ready = useBootstrap()
  if (!ready) return <Splash />
  return (
    <BrowserRouter>
      <Suspense fallback={<Splash />}>
        <Routes>
          <Route path="/session" element={<SessionPage />} />
          <Route element={<AppShell />}>
            <Route index element={<Lazy><TodayPage /></Lazy>} />
            <Route path="learn" element={<Lazy><LearnPage /></Lazy>} />
            <Route path="learn/lesson/:n" element={<Lazy><LearnPage /></Lazy>} />
            <Route path="learn/topic/:topic" element={<Lazy><TopicPage /></Lazy>} />
            <Route path="patterns" element={<Lazy><PatternsPage /></Lazy>} />
            <Route path="patterns/:id" element={<Lazy><PatternsPage /></Lazy>} />
            <Route path="studio" element={<Lazy><StudioPage /></Lazy>} />
            <Route path="notebook" element={<Lazy><NotebookPage /></Lazy>} />
            <Route path="kino" element={<Lazy><KinoPage /></Lazy>} />
            <Route path="kino/:id" element={<Lazy><ScenePage /></Lazy>} />
            <Route path="me" element={<Lazy><MePage /></Lazy>} />
            <Route path="settings" element={<Lazy><SettingsPage /></Lazy>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
      <Toaster />
      <ConfettiHost />
      <CelebrationHost />
      <UpdatePrompt />
      <AchievementsWatcher />
    </BrowserRouter>
  )
}

function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<RouteFallback />}>{children}</Suspense>
}
