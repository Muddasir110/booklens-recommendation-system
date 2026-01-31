import React from 'react'
import { BookOpen, Heart, BarChart3, LogOut } from 'lucide-react'

export default function Nav({ currentView, setCurrentView, readingListCount, onLogout }){
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <BookOpen className="w-8 h-8 text-orange-600" />
          <h1 className="text-2xl font-bold text-gray-900 ml-2">BookLens</h1>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={() => setCurrentView('dashboard')} className={`font-medium ${currentView === 'dashboard' ? 'text-orange-600' : 'text-gray-600'}`}>Recommendations</button>
          <button onClick={() => setCurrentView('reading-list')} className={`font-medium flex items-center ${currentView === 'reading-list' ? 'text-orange-600' : 'text-gray-600'}`}><Heart className="w-4 h-4 mr-1"/>Reading List ({readingListCount})</button>
          <button onClick={() => setCurrentView('analytics')} className={`font-medium flex items-center ${currentView === 'analytics' ? 'text-orange-600' : 'text-gray-600'}`}><BarChart3 className="w-4 h-4 mr-1"/>Analytics</button>
          <button onClick={() => setCurrentView('onboarding')} className="text-gray-600 hover:text-gray-900 font-medium">Preferences</button>
          <button onClick={onLogout} className="flex items-center text-gray-600 hover:text-gray-900 font-medium"><LogOut className="w-4 h-4 mr-1"/>Logout</button>
        </div>
      </div>
    </nav>
  )
}
