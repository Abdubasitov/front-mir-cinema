import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import AfishaPage from './pages/AfishaPage'
import SchedulePage from './pages/SchedulePage'
import PromoPage from './pages/PromoPage'
import ContactsPage from './pages/ContactsPage'
import FilmPage from './pages/FilmPage'
import SeatsPage from './pages/SeatsPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/afisha" element={<Layout><AfishaPage /></Layout>} />
        <Route path="/schedule" element={<Layout><SchedulePage /></Layout>} />
        <Route path="/promo" element={<Layout><PromoPage /></Layout>} />
        <Route path="/contacts" element={<Layout><ContactsPage /></Layout>} />
        <Route path="/film/:slug" element={<Layout><FilmPage /></Layout>} />
        <Route path="/seats" element={<Layout><SeatsPage /></Layout>} />
      </Routes>
    </BrowserRouter>
  )
}
