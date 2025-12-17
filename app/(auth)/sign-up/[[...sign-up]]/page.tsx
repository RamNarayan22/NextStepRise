import { SignUp } from '@clerk/nextjs'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign Up - NextStepRise',
  description: 'Create your NextStepRise account',
}

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-900 dark:to-gray-800 p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2" style={{ fontFamily: 'Prague, serif' }}>Welcome to NextStepRise</h1>
          <p className="text-gray-600 dark:text-gray-300">Create your account to get started</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg w-full border dark:border-gray-700">
          <SignUp 
            appearance={{
              elements: {
                rootBox: 'w-full',
                card: 'shadow-none w-full mx-auto',
                headerTitle: 'text-xl font-bold text-gray-900 text-center',
                headerSubtitle: 'text-gray-600 text-center',
                socialButtonsBlockButton: 'border-gray-300 hover:bg-gray-50',
                dividerText: 'text-gray-400',
                formFieldLabel: 'text-gray-700 font-medium',
                formFieldInput: 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
                footerActionText: 'text-gray-600 text-center',
                footerActionLink: 'text-blue-600 hover:text-blue-800',
                form: 'w-full',
                formButtonPrimary: 'w-full',
              },
              variables: {
                colorPrimary: '#3b82f6',
              },
              layout: {
                socialButtonsPlacement: 'bottom',
                socialButtonsVariant: 'blockButton',
              },
            }}
          />
        </div>
      </div>
    </div>
  )
}