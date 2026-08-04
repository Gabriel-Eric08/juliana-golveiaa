import { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import Home from './routes/Home'

const Sobre = lazy(() => import('./routes/Sobre'))
const Propostas = lazy(() => import('./routes/Propostas'))
const Agenda = lazy(() => import('./routes/Agenda'))
const Noticias = lazy(() => import('./routes/Noticias'))
const Contato = lazy(() => import('./routes/Contato'))
const NotFound = lazy(() => import('./routes/NotFound'))

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre" element={<Sobre />} />
          <Route path="propostas" element={<Propostas />} />
          <Route path="agenda" element={<Agenda />} />
          <Route path="noticias" element={<Noticias />} />
          <Route path="contato" element={<Contato />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
