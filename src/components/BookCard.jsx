import React from 'react'
import { Star } from 'lucide-react'

export default function BookCard({ book, userRatings, rateBook, toggleReadingList, isInReadingList, onSelect }){
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all cursor-pointer" onClick={()=>onSelect(book)}>
      <img src={book.cover} alt={book.title} className="w-full h-64 object-cover" />
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-900 mb-1">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">{book.author}</p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <span className="text-sm font-semibold text-orange-600 mr-1">{Math.round(book.score||0)}%</span>
            <span className="text-xs text-gray-500">match</span>
          </div>
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
            <span className="text-sm font-medium">{book.averageRating}</span>
          </div>
        </div>
        <div className="flex gap-1 mb-3">
          {[1,2,3,4,5].map(star => (
            <Star key={star} className={`w-4 h-4 cursor-pointer ${userRatings[book.id] >= star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} onClick={(e)=>{e.stopPropagation(); rateBook(book.id, star)}} />
          ))}
        </div>
        <p className="text-xs text-gray-500 italic mb-3">{book.reason}</p>
        <button onClick={(e)=>{e.stopPropagation(); toggleReadingList(book)}} className={`w-full py-2 rounded-lg font-medium ${isInReadingList(book.id)?'bg-orange-600 text-white':'bg-gray-100 text-gray-700'}`}>{isInReadingList(book.id)?'In Reading List':'Add to List'}</button>
      </div>
    </div>
  )
}
