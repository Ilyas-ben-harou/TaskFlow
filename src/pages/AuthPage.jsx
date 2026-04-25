import { useState } from 'react'
import LoginForm from '../components/auth/LoginForm'
import RegisterForm from '../components/auth/RegisterForm'
import ThemeToggle from '../components/ui/ThemeToggle'

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true)

    return (
        <div className="min-h-screen flex flex-col">
            <div className="absolute top-4 right-4">
                <ThemeToggle />
            </div>

            <div className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-md">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-2xl mb-4">
                            <svg className="w-8 h-8 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M4 4h16v2H4V4zm0 6h16v2H4v-2zm0 6h10v2H4v-2zm12 0h4v2h-4v-2z" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                            TaskFlow
                        </h1>
                        <p className="mt-2 text-gray-600 dark:text-gray-400">
                            {isLogin ? 'Welcome back! Sign in to continue.' : 'Create an account to get started.'}
                        </p>
                    </div>

                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 animate-slide-up">
                        <div className="flex mb-6 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                            <button
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${isLogin
                                        ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                    }`}
                                onClick={() => setIsLogin(true)}
                            >
                                Sign In
                            </button>
                            <button
                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${!isLogin
                                        ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow-sm'
                                        : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                                    }`}
                                onClick={() => setIsLogin(false)}
                            >
                                Sign Up
                            </button>
                        </div>

                        {isLogin ? <LoginForm /> : <RegisterForm />}
                    </div>

                    <p className="mt-4 text-center">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                        >
                            {isLogin ? "Don't have an account? Register" : "Already have an account? Sign in"}
                        </button>
                    </p>
                </div>
            </div>
        </div>
    )
}