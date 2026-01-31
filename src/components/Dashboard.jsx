import { Filter, Search, TrendingUp } from 'lucide-react'
import React, { useMemo } from 'react'

import BookCard from './BookCard'

export default function Dashboard({ currentView, searchQuery, setSearchQuery, showFilters, setShowFilters, ALL_GENRES, filterGenre, filterAuthor, filterMinRating, applyFilter, clearFilters, filteredBooks, trackBookView, trackBookClick, userRatings, rateBook, toggleReadingList, isInReadingList, setSelectedBook }){
  return (
    <>
      <div className="mb-6">
        <form className="flex gap-4 mb-4" onSubmit={(e)=>e.preventDefault()}>
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} placeholder="Search by title, author, or genre..." className="w-full pl-10 pr-4 py-3 border rounded-lg" />
          </div>
          <button type="button" onClick={()=>setShowFilters(!showFilters)} className="px-6 py-3 bg-gray-100 rounded-lg flex items-center gap-2"><Filter className="w-5 h-5"/>Filters</button>
        </form>

        {showFilters && (<div className="bg-white rounded-xl p-6 shadow-md mb-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div><label className="block text-sm font-medium text-gray-700 mb-2">Genre</label><select value={filterGenre} onChange={(e)=>applyFilter('genre', e.target.value)} className="w-full px-4 py-2 border rounded-lg"><option value="">All Genres</option>{ALL_GENRES.map(g=><option key={g} value={g}>{g}</option>)}</select></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-2">Author</label><input value={filterAuthor} onChange={(e)=>applyFilter('author', e.target.value)} className="w-full px-4 py-2 border rounded-lg"/></div>
            <div><label className="block text-sm font-medium text-gray-700 mb-2">Min Rating</label><select value={filterMinRating} onChange={(e)=>applyFilter('rating', parseFloat(e.target.value))} className="w-full px-4 py-2 border rounded-lg"><option value="0">Any Rating</option><option value="4.0">4.0★ and above</option><option value="4.5">4.5★ and above</option></select></div>
          </div>
          <button onClick={clearFilters} className="text-sm text-orange-600">Clear all filters</button>
        </div>)}
      </div>

      <div className="mb-8 bg-white rounded-xl p-6 shadow-md">
        <div className="flex items-center mb-3"><TrendingUp className="w-6 h-6 text-orange-600 mr-2"/><h2 className="text-2xl font-bold text-gray-900">{searchQuery || filterGenre || filterAuthor || filterMinRating > 0 ? `Search Results (${filteredBooks.length})` : 'Recommended For You'}</h2></div>
        <p className="text-gray-600">{searchQuery || filterGenre || filterAuthor || filterMinRating > 0 ? 'Filtered results based on your criteria' : 'Recommendations based on your preferences'}</p>
      </div>

      {filteredBooks.length === 0 ? (
        <div className="bg-white rounded-xl p-12 text-center shadow-md"><Search className="w-16 h-16 text-gray-300 mx-auto mb-4"/><p className="text-gray-600 text-lg">No books found matching your criteria</p><button onClick={clearFilters} className="mt-4 px-6 py-2 bg-orange-600 text-white rounded-lg">Clear Filters</button></div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map(book => { trackBookView(book.id); return (<BookCard key={book.id} book={book} userRatings={userRatings} rateBook={rateBook} toggleReadingList={toggleReadingList} isInReadingList={isInReadingList} onSelect={setSelectedBook} />) })}
        </div>
      )}
    </>
  )
}
