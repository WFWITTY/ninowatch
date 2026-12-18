import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DemoErrorGate from './components/DemoErrorGate'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import MapPage from './pages/MapPage'
import Alerts from './pages/Alerts'
import AlertDetail from './pages/AlertDetail'
import Community from './pages/Community'
import PostDetail from './pages/PostDetail'
import AskAI from './pages/AskAI'
import Learn from './pages/Learn'
import LessonDetail from './pages/LessonDetail'
import Style from './pages/Style'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import Profile from './pages/Profile'
import NotFound from './pages/NotFound'
import About from './pages/info/About'
import DataSources from './pages/info/DataSources'
import Help from './pages/info/Help'
import Contact from './pages/info/Contact'
import Privacy from './pages/info/Privacy'
import Terms from './pages/info/Terms'
import Disclaimer from './pages/info/Disclaimer'

const gated = (page) => <DemoErrorGate>{page}</DemoErrorGate>

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/dashboard" element={gated(<Dashboard />)} />
        <Route path="/map" element={gated(<MapPage />)} />
        <Route path="/alerts" element={gated(<Alerts />)} />
        <Route path="/alerts/:id" element={<AlertDetail />} />
        <Route path="/community" element={gated(<Community />)} />
        <Route path="/community/:id" element={<PostDetail />} />
        <Route path="/ask-ai" element={<AskAI />} />
        <Route path="/learn" element={gated(<Learn />)} />
        <Route path="/learn/:id" element={<LessonDetail />} />
        <Route path="/style" element={gated(<Style />)} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/data-sources" element={<DataSources />} />
        <Route path="/help" element={<Help />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}