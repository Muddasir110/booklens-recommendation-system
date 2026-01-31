import { ALL_GENRES, ALL_MOODS, BOOKS_DATABASE } from './data/books'
import React, { useEffect, useState } from 'react'
import { calculateBookScore, getRecommendationReason, initAnalytics } from './utils/recommender'
import { clearSession, getCurrentSession, getUsersDB, saveSession, saveUsersDB } from './utils/auth'

import Auth from './components/Auth'
import BookModal from './components/BookModal'
import Dashboard from './components/Dashboard'
import Nav from './components/Nav'
import Onboarding from './components/Onboarding'

const BookLensApp = () => {
  // Auth
  const [currentUser, setCurrentUser] = useState(null)
  const [authView, setAuthView] = useState('login')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [registerEmail, setRegisterEmail] = useState('')
  const [registerPassword, setRegisterPassword] = useState('')
  const [registerName, setRegisterName] = useState('')
  const [authError, setAuthError] = useState('')

  // App state
  const [currentView, setCurrentView] = useState('onboarding')
  const [userPreferences, setUserPreferences] = useState({ genres: [], favoriteAuthors: [], moods: [], readingPace: 'moderate' })
  const [userRatings, setUserRatings] = useState({})
  const [userReviews, setUserReviews] = useState({})
  const [readingList, setReadingList] = useState([])
  const [selectedBook, setSelectedBook] = useState(null)
  const [authorInput, setAuthorInput] = useState('')
  const [recommendations, setRecommendations] = useState([])
  const [reviewText, setReviewText] = useState('')

  // Search & filters
  const [searchQuery, setSearchQuery] = useState('')
  const [filterGenre, setFilterGenre] = useState('')
  const [filterAuthor, setFilterAuthor] = useState('')
  const [filterMinRating, setFilterMinRating] = useState(0)
  const [showFilters, setShowFilters] = useState(false)

  const [analytics, setAnalytics] = useState(initAnalytics())

  // session load
  useEffect(()=>{
    const session = getCurrentSession()
    if (session){
      const usersDB = getUsersDB()
      const user = usersDB[session.email]
      if (user){
        setCurrentUser(user)
        setUserPreferences(user.preferences || { genres: [], favoriteAuthors: [], moods: [], readingPace:'moderate'})
        setUserRatings(user.ratings || {})
        setUserReviews(user.reviews || {})
        setReadingList(user.readingList || [])
        setAnalytics(user.analytics || initAnalytics())
        setCurrentView((user.preferences && user.preferences.genres && user.preferences.genres.length>0)?'dashboard':'onboarding')
      } else { clearSession() }
    }
  }, [])

  useEffect(()=>{
    if (currentUser){
      const usersDB = getUsersDB()
      usersDB[currentUser.email] = { ...currentUser, preferences: userPreferences, ratings: userRatings, reviews: userReviews, readingList, analytics }
      saveUsersDB(usersDB)
    }
  }, [currentUser, userPreferences, userRatings, userReviews, readingList, analytics])

  // analytics trackers
  const trackBookView = (bookId) => setAnalytics(prev=>({ ...prev, totalViews: prev.totalViews+1, bookViews: {...prev.bookViews, [bookId]: (prev.bookViews[bookId]||0)+1 }}))
  const trackBookClick = (bookId) => setAnalytics(prev=>({ ...prev, totalClicks: prev.totalClicks+1, bookClicks: {...prev.bookClicks, [bookId]: (prev.bookClicks[bookId]||0)+1 }}))
  const trackSearch = (query)=> setAnalytics(prev=>({ ...prev, searchQueries: [...prev.searchQueries, { query, timestamp: Date.now() }] }))
  const trackFilter = (filterType) => setAnalytics(prev=>({ ...prev, filterUsage: { ...prev.filterUsage, [filterType]: prev.filterUsage[filterType]+1 }}))

  // auth handlers
  const handleLogin = (e) => { e.preventDefault(); setAuthError(''); const usersDB=getUsersDB(); const user=usersDB[loginEmail]; if(!user||user.password!==loginPassword){ setAuthError('Incorrect email or password'); return } setCurrentUser(user); setUserPreferences(user.preferences||userPreferences); setUserRatings(user.ratings||{}); setUserReviews(user.reviews||{}); setReadingList(user.readingList||[]); setAnalytics(user.analytics||initAnalytics()); saveSession(user); setCurrentView((user.preferences && user.preferences.genres && user.preferences.genres.length>0)?'dashboard':'onboarding') }

  const handleRegister = (e)=>{ e.preventDefault(); setAuthError(''); const usersDB=getUsersDB(); if (usersDB[registerEmail]){ setAuthError('Email already registered'); return } if (registerPassword.length<6){ setAuthError('Password must be at least 6 characters'); return } const newUser = { email: registerEmail, password: registerPassword, name: registerName, preferences: { genres:[], favoriteAuthors:[], moods:[], readingPace:'moderate' }, ratings:{}, reviews:{}, readingList:[], analytics: initAnalytics() }; usersDB[registerEmail]=newUser; saveUsersDB(usersDB); setCurrentUser(newUser); saveSession(newUser); setCurrentView('onboarding') }

  const handleLogout = ()=>{
    if (currentUser){ const usersDB=getUsersDB(); usersDB[currentUser.email] = { ...currentUser, preferences: userPreferences, ratings: userRatings, reviews: userReviews, readingList, analytics }; saveUsersDB(usersDB) }
    clearSession(); setCurrentUser(null); setCurrentView('onboarding'); setUserPreferences({ genres:[], favoriteAuthors:[], moods:[], readingPace:'moderate' }); setUserRatings({}); setUserReviews({}); setReadingList([]); setAnalytics(initAnalytics()); setLoginEmail(''); setLoginPassword('')
  }

  // recommendations
  useEffect(()=>{
    if (userPreferences.genres.length>0){
      const scored = BOOKS_DATABASE.map(book=>({ ...book, score: calculateBookScore(book, userPreferences, userRatings), reason: getRecommendationReason(book, userPreferences, userRatings) }))
      scored.sort((a,b)=>b.score-a.score)
      setRecommendations(scored)
    }
  }, [userPreferences, userRatings])

  // onboarding helpers
  const addAuthor = ()=>{ if (authorInput.trim() && !userPreferences.favoriteAuthors.includes(authorInput.trim())){ setUserPreferences(prev=>({...prev, favoriteAuthors: [...prev.favoriteAuthors, authorInput.trim()]})); setAuthorInput('') } }
  const removeAuthor = (author)=> setUserPreferences(prev=>({...prev, favoriteAuthors: prev.favoriteAuthors.filter(a=>a!==author)}))
  const completeOnboarding = ()=> { if (userPreferences.genres.length>0) setCurrentView('dashboard') }

  const rateBook = (bookId, rating) => setUserRatings(prev=>({...prev, [bookId]: rating}))
  const addReview = (bookId) => { if (reviewText.trim()){ setUserReviews(prev=>({...prev, [bookId]: { text: reviewText, timestamp: Date.now() }})); setReviewText('') } }
  const toggleReadingList = (book)=> setReadingList(prev=>{ const exists = prev.find(b=>b.id===book.id); if (exists) return prev.filter(b=>b.id!==book.id); return [...prev, book] })
  const isInReadingList = (bookId) => readingList.some(b=>b.id===bookId)

  const getFilteredBooks = ()=>{
    let filtered = [...recommendations]
    if (searchQuery){ const q = searchQuery.toLowerCase(); filtered = filtered.filter(book => book.title.toLowerCase().includes(q) || book.author.toLowerCase().includes(q) || book.genres.some(g=>g.toLowerCase().includes(q))) }
    if (filterGenre) filtered = filtered.filter(book=>book.genres.includes(filterGenre))
    if (filterAuthor) filtered = filtered.filter(book=>book.author.toLowerCase().includes(filterAuthor.toLowerCase()))
    if (filterMinRating>0) filtered = filtered.filter(book=>book.averageRating>=filterMinRating)
    return filtered
  }

  const applyFilter = (type, value) => { trackFilter(type); switch(type){ case 'genre': setFilterGenre(value); break; case 'author': setFilterAuthor(value); break; case 'rating': setFilterMinRating(value); break } }
  const clearFilters = ()=>{ setSearchQuery(''); setFilterGenre(''); setFilterAuthor(''); setFilterMinRating(0) }

  if (!currentUser) return <Auth authView={authView} setAuthView={setAuthView} authError={authError} loginEmail={loginEmail} setLoginEmail={setLoginEmail} loginPassword={loginPassword} setLoginPassword={setLoginPassword} handleLogin={handleLogin} registerEmail={registerEmail} setRegisterEmail={setRegisterEmail} registerPassword={registerPassword} setRegisterPassword={setRegisterPassword} registerName={registerName} setRegisterName={setRegisterName} handleRegister={handleRegister} />

  if (currentView === 'onboarding') return <Onboarding currentUser={currentUser} userPreferences={userPreferences} setUserPreferences={setUserPreferences} authorInput={authorInput} setAuthorInput={setAuthorInput} addAuthor={addAuthor} removeAuthor={removeAuthor} completeOnboarding={completeOnboarding} ALL_GENRES={ALL_GENRES} ALL_MOODS={ALL_MOODS} />

  const filteredBooks = getFilteredBooks()

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50">
      <Nav currentView={currentView} setCurrentView={setCurrentView} readingListCount={readingList.length} onLogout={handleLogout} />
      <div className="max-w-7xl mx-auto px-6 py-8">
        {currentView === 'dashboard' && <Dashboard currentView={currentView} searchQuery={searchQuery} setSearchQuery={setSearchQuery} showFilters={showFilters} setShowFilters={setShowFilters} ALL_GENRES={ALL_GENRES} filterGenre={filterGenre} filterAuthor={filterAuthor} filterMinRating={filterMinRating} applyFilter={applyFilter} clearFilters={clearFilters} filteredBooks={filteredBooks} trackBookView={trackBookView} trackBookClick={trackBookClick} userRatings={userRatings} rateBook={rateBook} toggleReadingList={toggleReadingList} isInReadingList={isInReadingList} setSelectedBook={setSelectedBook} />}

        {currentView === 'reading-list' && (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">My Reading List</h2>
            {readingList.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center shadow-md"><p className="text-gray-600 text-lg">Your reading list is empty</p><button onClick={()=>setCurrentView('dashboard')} className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-lg">Discover Books</button></div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">{readingList.map(book=> (<div key={book.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer" onClick={()=>setSelectedBook(book)}><img src={book.cover} alt={book.title} className="w-full h-64 object-cover"/><div className="p-4"><h3 className="font-bold text-lg text-gray-900 mb-1">{book.title}</h3><p className="text-sm text-gray-600 mb-2">{book.author}</p><button onClick={(e)=>{e.stopPropagation(); toggleReadingList(book)}} className="w-full py-2 bg-red-100 text-red-700 rounded-lg">Remove</button></div></div>))}</div>
            )}
          </>
        )}

        {currentView === 'analytics' && (
          <>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Analytics Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl p-6 shadow-md"><h3>Total Views</h3><p className="text-3xl font-bold">{analytics.totalViews}</p></div>
              <div className="bg-white rounded-xl p-6 shadow-md"><h3>Total Clicks</h3><p className="text-3xl font-bold">{analytics.totalClicks}</p></div>
              <div className="bg-white rounded-xl p-6 shadow-md"><h3>Overall CTR</h3><p className="text-3xl font-bold">{analytics.totalViews>0?((analytics.totalClicks/analytics.totalViews)*100).toFixed(1):0}%</p></div>
            </div>
          </>
        )}
      </div>

      <BookModal selectedBook={selectedBook} setSelectedBook={setSelectedBook} userRatings={userRatings} rateBook={rateBook} userReviews={userReviews} reviewText={reviewText} setReviewText={setReviewText} addReview={addReview} isInReadingList={isInReadingList} toggleReadingList={toggleReadingList} />
    </div>
  )
}

export default BookLensApp
