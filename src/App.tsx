import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import { Favorites, MyAppointments, NotFound } from './pages/Account'
import Dashboard from './pages/Dashboard'
import Events from './pages/Events'
import ForPros from './pages/ForPros'
import Home from './pages/Home'
import Profile from './pages/Profile'
import Quiz from './pages/Quiz'
import Resources from './pages/Resources'
import SearchPage from './pages/SearchPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="buscar" element={<SearchPage />} />
        <Route path="psicologo/:id" element={<Profile />} />
        <Route path="test" element={<Quiz />} />
        <Route path="recursos" element={<Resources />} />
        <Route path="eventos" element={<Events />} />
        <Route path="profesionales" element={<ForPros />} />
        <Route path="panel" element={<Dashboard />} />
        <Route path="mis-citas" element={<MyAppointments />} />
        <Route path="favoritos" element={<Favorites />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
