import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bed, Wifi, Coffee, Bath, Tv, Star } from 'lucide-react';
import { Navbar, Footer } from '../components';
import { rooms, facilities, reviews } from '../data/mockData';

function Home() {
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.querySelector(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  const amenityIcons = {
    'King Bed': Bed,
    'Free Wi-Fi': Wifi,
    'Coffee': Coffee,
    'Tea': Coffee,
    'Bath Tub': Bath,
    'Hot Tub': Bath,
    'Jacuzzi': Bath,
    'Smart TV': Tv,
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section - Full Screen, No Borders */}
      <section 
        className="w-screen h-screen flex items-center justify-center"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(/images/Home.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div className="text-center text-white px-4 pt-20">
          <h1 className="text-xl md:text-2xl text-[#DDB984] mb-4 tracking-widest">RELAX YOUR MIND</h1>
          <h2 className="text-4xl md:text-6xl lg:text-7xl mb-6 font-light">Unwind, Refocus, Unpack</h2>
          <p className="text-base md:text-lg text-[#FFF0BF] mb-10 max-w-lg mx-auto leading-relaxed">
            Done with the old? Good.<br />
            We built this escape just for you.<br />
            So, just kick back and enjoy your stay.
          </p>
          <Link 
            to="/booking" 
            className="inline-block bg-[#FFF0BF] text-[#b48458] px-10 py-4 text-sm font-medium tracking-wider hover:bg-[#DDB984] hover:text-white transition-all duration-300"
          >
            GET STARTED
          </Link>
        </div>
      </section>

      {/* Accommodation Section - Full Width Images */}
      <section id="accommodation" className="py-20 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#b48458] font-serif mb-4">Accommodation</h2>
            <p className="text-gray-600 max-w-xl mx-auto">
              We all live in an age that belongs to the young at heart. Life that is becoming extremely fast.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {rooms.map((room) => (
              <div key={room.id} className="bg-white shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="h-56">
                  <img 
                    src={room.image} 
                    alt={room.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl text-[#b48458] font-serif mb-2">{room.name}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{room.description}</p>
                  <div className="text-lg font-semibold text-[#d4af37] mb-3">
                    ${room.price.toLocaleString()} / night
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {room.amenities.slice(0, 3).map((amenity, idx) => {
                      const Icon = amenityIcons[amenity] || Bed;
                      return (
                        <span key={idx} className="bg-gray-100 px-2 py-1 text-xs text-gray-600 flex items-center gap-1">
                          <Icon size={12} className="text-[#b48458]" />
                          {amenity}
                        </span>
                      );
                    })}
                  </div>
                  <Link 
                    to={`/booking?room=${encodeURIComponent(room.name)}`}
                    className="block w-full text-center bg-[#b48458] text-white py-3 hover:bg-[#8c6239] transition-colors text-sm"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section - Full Width Images */}
      <section id="facilities" className="py-20 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#b48458] font-serif mb-4">FACILITIES</h2>
            <p className="text-[#DFBB73] max-w-xl mx-auto">
              We all live in an age that belongs to the young at heart. Life that is becoming extremely fast.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {facilities.map((facility) => (
              <div key={facility.id} className="bg-[#EED1A6] shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="h-64">
                  <img 
                    src={facility.image} 
                    alt={facility.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-[#b48458] font-serif mb-2">{facility.name}</h3>
                  <p className="text-gray-700 text-sm">{facility.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section - No Borders */}
      <section id="reviews" className="py-20 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl text-[#b48458] font-serif mb-4">Guest Reviews</h2>
            <p className="text-[#8c6239]">See what our happy guests have to say about their stay at Cozy Nest.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white p-8 shadow-lg text-center">
                <div className="w-20 h-20 mx-auto mb-4 overflow-hidden">
                  <img 
                    src={review.image} 
                    alt={review.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-lg text-[#b48458] font-serif mb-2">{review.name}</h3>
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < review.rating ? 'text-[#DFBB73] fill-[#DFBB73]' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">"{review.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section - Full Width Image */}
      <section id="about" className="py-20 bg-[#f5f5f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="/images/HI.jpg" 
                alt="Hotel Interior" 
                className="w-full h-96 object-cover shadow-xl"
              />
            </div>
            <div className="text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl text-[#b48458] font-serif mb-6">About COZY NEST</h2>
              <p className="text-[#8c6239] mb-4 leading-relaxed">
                Welcome to Cozy Nest, your premier destination for discovering and reserving the finest hotels across the globe. We believe every journey deserves a perfect stay, and we are committed to making your booking experience seamless and enjoyable.
              </p>
              <p className="text-[#8c6239] leading-relaxed">
                With an extensive selection of luxurious resorts, cozy boutique hotels, and budget-friendly accommodations, we cater to every traveler's unique needs. Our platform offers detailed descriptions, high-quality images, and authentic guest reviews to help you make an informed decision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 bg-[#8c6239]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl text-[#DFBB73] font-serif mb-4">
            Ready to Book Your Dream Vacation?
          </h2>
          <p className="text-[#FFF0BF] mb-8">
            Don't miss out on incredible experiences. Find and reserve your ideal room today!
          </p>
          <Link 
            to="/booking" 
            className="inline-block bg-[#FFF0BF] text-[#b48458] px-10 py-4 text-sm font-medium tracking-wider hover:bg-[#DDB984] hover:text-white transition-all duration-300"
          >
            BOOK NOW
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
