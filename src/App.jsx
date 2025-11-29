import { useState } from 'react'
import "./App.css"
import { Sidebar } from './components/Sidebar'
import { ThemeProvider } from './hooks/useTheme'
import Analytics from './pages/Analytics'
import Budget from './pages/Budget'
import Calendar from './pages/Calendar'
import Dashboard from './pages/Dashboard'
import Insights from './pages/Insights'
import Savings from './pages/Savings'
import Transactions from './pages/Transactions'

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />
      case 'transactions':
        return <Transactions />
      case 'budget':
        return <Budget />
      case 'savings':
        return <Savings />
      case 'analytics':
        return <Analytics />
      case 'calendar':
        return <Calendar />
      case 'insights':
        return <Insights />
      default:
        return <Dashboard onNavigate={setCurrentPage} />
    }
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
        
        <main className="lg:pl-64">
          <div className="h-screen overflow-y-auto">
            {renderPage()}
          </div>
        </main>
      </div>
    </ThemeProvider>
  )
}