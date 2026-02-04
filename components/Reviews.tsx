import React, { useState } from 'react';
import { Star, MessageSquarePlus, User } from 'lucide-react';
import { Review } from '../types';

const INITIAL_REVIEWS: Review[] = [
  { id: 1, author: "Alaska Local", rating: 5, text: "Finally found a place that makes a proper Shot in the Dark! The espresso is rich and not bitter. The atmosphere is perfect for a rainy Anchorage day.", date: "2 days ago" },
  { id: 2, author: "UAA Student", rating: 4, text: "Great study spot with reliable wifi. The Italian Cream Sodas are a nice change of pace from coffee when I've had too much caffeine.", date: "1 week ago" },
  { id: 3, author: "Coffee Lover", rating: 5, text: "Hidden gem near Lake Otis. The prices are unbeatable compared to the big chains, and the quality is superior.", date: "2 weeks ago" },
];

export const Reviews: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [hoverRating, setHoverRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [authorName, setAuthorName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRating === 0 || !reviewText.trim()) return;

    const newReview: Review = {
      id: Date.now(),
      author: authorName || "Anonymous",
      rating: selectedRating,
      text: reviewText,
      date: "Just now"
    };

    setReviews([newReview, ...reviews]);
    setReviewText('');
    setAuthorName('');
    setSelectedRating(0);
  };

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-stone-100 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-900 font-serif mb-4">Customer Love</h2>
          <p className="text-stone-600">See what our community is saying about us.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Review List - Spans 7 cols */}
          <div className="lg:col-span-7 space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-stone-100">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-orange-100 p-2 rounded-full">
                      <User className="text-orange-600 w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-coffee-900 leading-tight">{review.author}</h4>
                      <span className="text-sm text-stone-400">{review.date}</span>
                    </div>
                  </div>
                  <div className="flex bg-stone-50 px-3 py-1 rounded-full border border-stone-100">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        size={16} 
                        className={`${star <= review.rating ? "fill-orange-400 text-orange-400" : "text-stone-200"} ml-0.5 first:ml-0`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-stone-600 italic border-l-4 border-orange-200 pl-4">"{review.text}"</p>
              </div>
            ))}
          </div>

          {/* Review Form - Spans 5 cols */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-stone-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-orange-600"></div>
              
              <div className="flex items-center gap-3 mb-6">
                <MessageSquarePlus className="text-orange-600 w-8 h-8" />
                <h3 className="text-2xl font-bold font-serif text-coffee-900">Leave a Review</h3>
              </div>
              
              <p className="text-stone-500 mb-8 text-sm leading-relaxed">
                Did you enjoy your visit? Share your experience with us! Your feedback helps us brew better coffee.
              </p>
              
              <form onSubmit={handleSubmit}>
                <div className="mb-8">
                  <label className="block text-sm font-semibold text-stone-700 mb-3 uppercase tracking-wider">Your Rating</label>
                  <div className="flex justify-between max-w-[280px]">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setSelectedRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="transition-transform hover:scale-110 focus:outline-none p-1"
                      >
                        <Star 
                          size={36} 
                          className={`${
                            star <= (hoverRating || selectedRating) 
                              ? "fill-orange-500 text-orange-500 drop-shadow-sm" 
                              : "text-stone-200 hover:text-orange-200"
                          }`} 
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Name</label>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none transition-all placeholder:text-stone-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-xs font-bold text-stone-500 uppercase mb-2">Review</label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your experience..."
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                      className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none resize-none transition-all placeholder:text-stone-300"
                      required
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={selectedRating === 0 || !reviewText}
                    className="w-full bg-coffee-800 hover:bg-coffee-900 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};