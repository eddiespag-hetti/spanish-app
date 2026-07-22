import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import { BottomNav } from './components/ui/BottomNav'
import { PathScreen } from './components/path/PathScreen'
import { LessonScreen } from './components/lesson/LessonScreen'
import { LessonSummaryScreen } from './components/summary/LessonSummaryScreen'
import { ReviewScreen } from './components/review/ReviewScreen'
import { ProfileScreen } from './components/profile/ProfileScreen'
import { ProgressProvider } from './context/ProgressContext'
import { SettingsProvider } from './context/SettingsContext'

function Shell() {
  const location = useLocation()
  const isInLesson = /^\/lesson\/[^/]+$/.test(location.pathname)

  return (
    <>
      <div className={isInLesson ? 'min-h-full' : 'min-h-full pb-16'}>
        <Routes>
          <Route path="/" element={<PathScreen />} />
          <Route path="/lesson/:lessonId" element={<LessonScreen />} />
          <Route path="/lesson/:lessonId/summary" element={<LessonSummaryScreen />} />
          <Route path="/review" element={<ReviewScreen />} />
          <Route path="/profile" element={<ProfileScreen />} />
        </Routes>
      </div>
      {!isInLesson && <BottomNav />}
    </>
  )
}

function App() {
  return (
    <SettingsProvider>
      <ProgressProvider>
        <HashRouter>
          <Shell />
        </HashRouter>
      </ProgressProvider>
    </SettingsProvider>
  )
}

export default App
