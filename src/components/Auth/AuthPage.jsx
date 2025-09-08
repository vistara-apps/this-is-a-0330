import React, { useState } from 'react'
import { LoginForm } from './LoginForm'
import { SignUpForm } from './SignUpForm'
import { Lightbulb } from 'lucide-react'

export function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg to-surface flex items-center justify-center p-4">
      <div className="w-full max-w-4xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left side - Branding */}
        <div className="hidden md:block">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-text-primary mb-4">IdeaSpark</h1>
            <p className="text-xl text-text-secondary mb-8">Ignite your imagination, manifest your ideas</p>
            
            <div className="space-y-4 text-left">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <div>
                  <h3 className="font-semibold text-text-primary">AI-Powered Idea Expansion</h3>
                  <p className="text-text-secondary text-sm">Transform vague concepts into detailed, actionable ideas</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                <div>
                  <h3 className="font-semibold text-text-primary">Visual Concept Creation</h3>
                  <p className="text-text-secondary text-sm">Generate mockups and prototypes with AI assistance</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent rounded-full mt-2"></div>
                <div>
                  <h3 className="font-semibold text-text-primary">Interactive Scenarios</h3>
                  <p className="text-text-secondary text-sm">Test user journeys and validate your concepts</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right side - Auth Form */}
        <div className="bg-surface rounded-2xl shadow-card p-8">
          {isLogin ? (
            <LoginForm onToggleMode={() => setIsLogin(false)} />
          ) : (
            <SignUpForm onToggleMode={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    </div>
  )
}
