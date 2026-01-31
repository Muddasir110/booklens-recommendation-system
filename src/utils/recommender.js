import { BOOKS_DATABASE } from '../data/books'

export const initAnalytics = () => ({ totalViews:0, totalClicks:0, bookViews:{}, bookClicks:{}, searchQueries:[], filterUsage:{ genre:0, author:0, rating:0 } })

export const calculateBookScore = (book, userPreferences, userRatings) => {
  let score = 0
  const genreMatches = book.genres.filter(g => userPreferences.genres.includes(g)).length
  score += genreMatches * 30
  const moodMatches = book.mood ? book.mood.filter(m => userPreferences.moods.includes(m)).length : 0
  score += moodMatches * 20
  if (userPreferences.favoriteAuthors.some(a => a.toLowerCase() === (book.author || '').toLowerCase())) score += 40
  const existingRating = userRatings[book.id]
  if (existingRating) score += existingRating * 10
  const authorBooks = BOOKS_DATABASE.filter(b => b.author === book.author)
  const authorRatings = authorBooks.map(b => userRatings[b.id]).filter(r => r)
  if (authorRatings.length > 0) { const avg = authorRatings.reduce((a,b)=>a+b,0)/authorRatings.length; score += avg * 8 }
  const ratedBooks = Object.keys(userRatings).map(id => ({ book: BOOKS_DATABASE.find(b => b.id === parseInt(id)), rating: userRatings[id]})).filter(item => item.book && item.rating >= 4)
  ratedBooks.forEach(({book:rb}) => { const sharedGenres = book.genres.filter(g => rb.genres.includes(g)).length; score += sharedGenres * 5 })
  score += (book.averageRating || 0) * 3
  score += Math.random() * 10
  return Math.min(score, 100)
}

export const getRecommendationReason = (book, userPreferences, userRatings) => {
  const reasons = []
  const genreMatches = book.genres.filter(g => userPreferences.genres.includes(g))
  if (genreMatches.length) reasons.push(`Matches your interest in ${genreMatches.join(', ')}`)
  const moodMatches = book.mood ? book.mood.filter(m => userPreferences.moods.includes(m)) : []
  if (moodMatches.length) reasons.push(`Perfect for a ${moodMatches[0].toLowerCase()} read`)
  if (userPreferences.favoriteAuthors.some(a => a.toLowerCase() === (book.author||'').toLowerCase())) reasons.push(`By your favorite author ${book.author}`)
  const similarRatedBooks = Object.keys(userRatings).map(id => BOOKS_DATABASE.find(b => b.id === parseInt(id))).filter(b => b && userRatings[b.id] >=4 && b.genres.some(g => book.genres.includes(g)) && b.id !== book.id)
  if (similarRatedBooks.length) reasons.push(`Similar to "${similarRatedBooks[0].title}" which you loved`)
  if ((book.averageRating || 0) >= 4.5) reasons.push(`Highly rated (${book.averageRating}★)`)
  return reasons.length > 0 ? reasons[0] : 'Trending in your preferred genres'
}
