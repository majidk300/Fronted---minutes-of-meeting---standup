import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import { ThemeProvider } from './context/ThemeProvider'
import MainLayout from './layouts/MainLayout'
import MainPageRoute from './routes/MainPageRoute'
import DashboardRoutes from './routes/DashboardRoutes'

function App() {

  return (
    <>
       <BrowserRouter>
       <ThemeProvider>
         <MainPageRoute />
         <DashboardRoutes />
       </ThemeProvider>
       </BrowserRouter>
    </>
  )
}

export default App
