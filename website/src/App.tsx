import { Suspense, lazy } from 'react'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Seo } from '@/components/layout/Seo'
import { Hero } from '@/components/sections/Hero'
import { Sobre } from '@/components/sections/Sobre'
import { Especialidades } from '@/components/sections/Especialidades'
import { siteConfig } from '@/data/site'

const Trajetoria = lazy(() =>
  import('@/components/sections/Trajetoria').then((m) => ({ default: m.Trajetoria })),
)
const Resultados = lazy(() =>
  import('@/components/sections/Resultados').then((m) => ({ default: m.Resultados })),
)
const Clientes = lazy(() =>
  import('@/components/sections/Clientes').then((m) => ({ default: m.Clientes })),
)
const Formacao = lazy(() =>
  import('@/components/sections/Formacao').then((m) => ({ default: m.Formacao })),
)
const Contato = lazy(() =>
  import('@/components/sections/Contato').then((m) => ({ default: m.Contato })),
)

function SectionFallback() {
  return (
    <div className="py-32" aria-hidden="true">
      <div className="container-editorial">
        <div className="h-4 w-24 bg-line/60 animate-pulse" />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Seo config={siteConfig} />
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Sobre />
        <Especialidades />
        <Suspense fallback={<SectionFallback />}>
          <Trajetoria />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Resultados />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Clientes />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Formacao />
        </Suspense>
        <Suspense fallback={<SectionFallback />}>
          <Contato />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}