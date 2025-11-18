import { useState } from 'react'
import { ThemeProvider } from './hooks/useTheme'
import { Sidebar } from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Budget from './pages/Budget'
import Savings from './pages/Savings'
import Analytics from './pages/Analytics'
import Calendar from './pages/Calendar'
import Insights from './pages/Insights'
import "./App.css"

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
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
        return <Dashboard />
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