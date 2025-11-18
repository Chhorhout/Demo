import { SignIn } from '@clerk/react-router'
import Navbar from '../components/Navbar'
import { ThemeProvider } from '../hooks/useTheme'

export default function SignInPage() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <Navbar />
        
        <div className="flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          <div className="w-full max-w-md">
            {/* Welcome Section */}
            <div className="text-center mb-8">
              <div className="flex justify-center mb-4">
                <div className="bg-blue-600 p-3 rounded-full">
                  <svg 
                    className="w-10 h-10 text-white" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Welcome to FinTrack
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Sign in to manage your finances and track your spending
              </p>
            </div>

            {/* Sign In Card */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700">
              <SignIn 
                appearance={{
                  elements: {
                    rootBox: "w-full",
                    card: "shadow-none",
                    headerTitle: "text-2xl font-bold",
                    headerSubtitle: "text-gray-600",
                    socialButtonsBlockButton: "border-2 hover:bg-gray-50 transition-colors",
                    formButtonPrimary: "bg-blue-600 hover:bg-blue-700 transition-colors",
                    footerActionLink: "text-blue-600 hover:text-blue-700",
                    formFieldInput: "border-2 focus:border-blue-600 rounded-lg",
                    dividerLine: "bg-gray-300",
                    dividerText: "text-gray-500"
                  }
                }}
              />
            </div>

            {/* Additional Info */}
            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Don't have an account?{' '}
                <a href="/sign-up" className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
                  Sign up for free
                </a>
              </p>
            </div>

            {/* Features */}
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50 dark:border-gray-700/50">
                <div className="text-2xl mb-1">📊</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Track Expenses</p>
              </div>
              <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50 dark:border-gray-700/50">
                <div className="text-2xl mb-1">💰</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Manage Budget</p>
              </div>
              <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-lg p-3 border border-gray-200/50 dark:border-gray-700/50">
                <div className="text-2xl mb-1">📈</div>
                <p className="text-xs text-gray-600 dark:text-gray-400">View Analytics</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  )
}