import { BookOpen, X } from 'lucide-react'

import React from 'react'

export default function Onboarding({ currentUser, userPreferences, setUserPreferences, authorInput, setAuthorInput, addAuthor, removeAuthor, completeOnboarding, ALL_GENRES, ALL_MOODS }){
  const toggleGenre = (genre) => setUserPreferences(prev => ({ ...prev, genres: prev.genres.includes(genre) ? prev.genres.filter(g=>g!==genre) : [...prev.genres, genre] }))
  const toggleMood = (mood) => setUserPreferences(prev => ({ ...prev, moods: prev.moods.includes(mood) ? prev.moods.filter(m=>m!==mood) : [...prev.moods, mood] }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <BookOpen className="w-12 h-12 text-orange-600" />
            <h1 className="text-5xl font-bold text-gray-900 ml-3">Welcome, {currentUser.name}!</h1>
          </div>
          <p className="text-xl text-gray-600">Let's personalize your reading experience</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">What genres do you enjoy?</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {ALL_GENRES.map(genre => (
              <button key={genre} onClick={()=>toggleGenre(genre)} className={`px-4 py-2 rounded-full ${userPreferences.genres.includes(genre)?'bg-orange-600 text-white':'bg-gray-100'}`}>{genre}</button>
            ))}
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">What moods do you read for?</h2>
          <div className="flex flex-wrap gap-3 mb-8">
            {ALL_MOODS.map(mood => (
              <button key={mood} onClick={()=>toggleMood(mood)} className={`px-4 py-2 rounded-full ${userPreferences.moods.includes(mood)?'bg-purple-600 text-white':'bg-gray-100'}`}>{mood}</button>
            ))}
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Favorite Authors</h2>
          <div className="flex gap-2 mb-4">
            <input type="text" value={authorInput} onChange={(e)=>setAuthorInput(e.target.value)} onKeyPress={(e)=>e.key==='Enter'&&addAuthor()} placeholder="Enter author name..." className="flex-1 px-4 py-2 border rounded-lg" />
            <button onClick={addAuthor} className="px-6 py-2 bg-orange-600 text-white rounded-lg">Add</button>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {userPreferences.favoriteAuthors.map(author => (
              <span key={author} className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-800 rounded-full">{author}<button onClick={()=>removeAuthor(author)} className="ml-2"><X className="w-4 h-4"/></button></span>
            ))}
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 mb-4">Reading Pace</h2>
          <div className="grid grid-cols-3 gap-4 mb-8">
            {['casual','moderate','avid'].map(pace=> (
              <button key={pace} onClick={()=>setUserPreferences(prev=>({...prev, readingPace: pace}))} className={`p-4 rounded-lg border-2 capitalize ${userPreferences.readingPace===pace?'border-orange-600 bg-orange-50':'border-gray-200'}`}>{pace} Reader</button>
            ))}
          </div>

          <button onClick={completeOnboarding} disabled={userPreferences.genres.length===0} className="w-full py-3 bg-orange-600 text-white rounded-lg">Start Discovering Books</button>
        </div>
      </div>
    </div>
  )
}
