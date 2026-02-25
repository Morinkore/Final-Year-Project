import { useState } from 'react';
import { Search, Star, Trash2, CheckCircle } from 'lucide-react';
import { AdminSidebar } from '../../components';
import { reviews } from '../../data/mockData';

function Reviews() {
  const [searchQuery, setSearchQuery] = useState('');
  const [reviewsList, setReviewsList] = useState(reviews.map((r, i) => ({ ...r, id: i + 1, approved: true })));

  const filteredReviews = reviewsList.filter(review => 
    review.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleApprove = (id) => {
    setReviewsList(reviewsList.map(r => 
      r.id === id ? { ...r, approved: !r.approved } : r
    ));
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this review?')) {
      setReviewsList(reviewsList.filter(r => r.id !== id));
    }
  };

  const averageRating = reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length;

  return (
    <div 
      className="min-h-screen flex"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url(/images/Admin.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <AdminSidebar />

      <main className="flex-1 p-6 md:p-8 overflow-auto">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
          <div>
            <h2 className="text-white text-2xl font-semibold">Reviews</h2>
            <p className="text-white/80 text-sm mt-1">Manage guest reviews</p>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Total Reviews</p>
            <h3 className="text-2xl font-bold text-[#b48458]">{reviewsList.length}</h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Average Rating</p>
            <h3 className="text-2xl font-bold text-[#DFBB73]">
              {averageRating.toFixed(1)} / 5
            </h3>
          </div>
          <div className="bg-white/95 backdrop-blur-sm p-5 shadow-lg">
            <p className="text-gray-500 text-sm">Approved</p>
            <h3 className="text-2xl font-bold text-green-600">
              {reviewsList.filter(r => r.approved).length}
            </h3>
          </div>
        </div>

        {/* Reviews List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredReviews.map((review) => (
            <div key={review.id} className="bg-white/95 backdrop-blur-sm p-6 shadow-lg">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-12 h-12 object-cover"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{review.name}</h3>
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={i < review.rating ? 'text-[#DFBB73] fill-[#DFBB73]' : 'text-gray-300'}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleApprove(review.id)}
                    className={`p-2 ${review.approved ? 'text-green-600 bg-green-100' : 'text-gray-400 bg-gray-100'}`}
                  >
                    <CheckCircle size={18} />
                  </button>
                  <button 
                    onClick={() => handleDelete(review.id)}
                    className="p-2 text-red-600 bg-red-100 hover:bg-red-200"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
              <p className="text-gray-600 text-sm">"{review.text}"</p>
              {!review.approved && (
                <span className="inline-block mt-3 px-2 py-1 bg-yellow-100 text-yellow-800 text-xs">
                  Pending Approval
                </span>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Reviews;
