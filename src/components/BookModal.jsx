import { MessageSquare, Star, X } from 'lucide-react'

import React from 'react'

export default function BookModal({ selectedBook, setSelectedBook, userRatings, rateBook, userReviews, reviewText, setReviewText, addReview, isInReadingList, toggleReadingList }){
  if (!selectedBook) return null
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50" onClick={()=>setSelectedBook(null)}>
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e)=>e.stopPropagation()}>
        <div className="relative">
          <img src={selectedBook.cover} alt={selectedBook.title} className="w-full h-80 object-cover" />
          <button onClick={()=>setSelectedBook(null)} className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 shadow-lg"><X className="w-6 h-6"/></button>
        </div>
        <div className="p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedBook.title}</h2>
          <p className="text-lg text-gray-600 mb-4">{selectedBook.author}</p>
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center"><span className="text-2xl font-bold text-orange-600 mr-2">{Math.round(selectedBook.score||0)}%</span><span className="text-sm text-gray-500">match</span></div>
            <div className="flex items-center"><Star className="w-5 h-5 fill-yellow-400 text-yellow-400 mr-1"/><span className="font-semibold">{selectedBook.averageRating}</span></div>
            <div className="flex gap-1">{[1,2,3,4,5].map(star=> <Star key={star} className={`w-5 h-5 cursor-pointer ${userRatings[selectedBook.id]>=star ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} onClick={()=>rateBook(selectedBook.id, star)} />)}</div>
          </div>
          <p className="text-gray-700 mb-6">{selectedBook.synopsis}</p>
          <p className="text-sm text-gray-500 italic mb-6">{selectedBook.reason}</p>

          <div className="mb-6">
            <h3 className="font-bold text-lg mb-3 flex items-center"><MessageSquare className="w-5 h-5 mr-2"/>Your Review</h3>
            {userReviews[selectedBook.id] ? (
              <div className="bg-gray-50 rounded-lg p-4"><p className="text-gray-700">{userReviews[selectedBook.id].text}</p></div>
            ) : (
              <div>
                <textarea value={reviewText} onChange={(e)=>setReviewText(e.target.value)} placeholder="Write your review..." rows={4} className="w-full px-4 py-2 border rounded-lg mb-2" />
                <button onClick={()=>addReview(selectedBook.id)} disabled={!reviewText.trim()} className="px-4 py-2 bg-orange-600 text-white rounded-lg">Submit Review</button>
              </div>
            )}
          </div>

          <button onClick={()=>toggleReadingList(selectedBook)} className={`w-full py-3 rounded-lg font-semibold ${isInReadingList(selectedBook.id)?'bg-orange-600 text-white':'bg-gray-100 text-gray-700'}`}>{isInReadingList(selectedBook.id)?'Remove from Reading List':'Add to Reading List'}</button>
        </div>
      </div>
    </div>
  )
}
