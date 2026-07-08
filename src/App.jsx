import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout.jsx'

// Home is loaded eagerly (first paint); everything else is code-split
// so the initial JS bundle stays small and the site loads faster.
import Home from './pages/Home.jsx'

const About = lazy(() => import('./pages/About.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const ProductListing = lazy(() => import('./pages/ProductListing.jsx'))
const ProductDetails = lazy(() => import('./pages/ProductDetails.jsx'))
const CartPage = lazy(() => import('./pages/CartPage.jsx'))
const Login = lazy(() => import('./pages/Login.jsx'))
const Register = lazy(() => import('./pages/Register.jsx'))
const StaticPage = lazy(() => import('./pages/StaticPage.jsx'))

function PageFallback() {
  return (
    <div className="grid min-h-[50vh] place-items-center">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-gold border-t-transparent" />
    </div>
  )
}

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/products" element={<ProductListing />} />
          <Route path="/products/:category" element={<ProductListing />} />
          <Route path="/product/:slug" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/faq" element={<StaticPage title="FAQ" />} />
          <Route path="/privacy-policy" element={<StaticPage title="Privacy Policy" />} />
          <Route path="/refund-policy" element={<StaticPage title="Refund Policy" />} />
          <Route path="/terms" element={<StaticPage title="Terms & Conditions" />} />
          <Route path="/shipping-policy" element={<StaticPage title="Shipping Policy" />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Suspense>
  )
}
