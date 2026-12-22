import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import { RootLayout } from './layouts'
import './index.css'
import {
  HomePage,
  CarsPage,
  CarPage,
  BookingsPage,
  LoginPage,
  RegisterPage
} from './pages'

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="cars">
          <Route index element={<CarsPage />} />
          <Route path=":car" element={<CarPage />} />
        </Route>
        <Route path="cars" element={<CarsPage />} />
        <Route path="bookings" element={<BookingsPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
    </Routes>
  </BrowserRouter>
)
