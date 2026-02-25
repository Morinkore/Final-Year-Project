import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { Navbar } from '../components';

function Confirmation() {
  const [searchParams] = useSearchParams();

  const bookingDetails = {
    room: searchParams.get('room') || '',
    rooms: searchParams.get('rooms') || '',
    checkin: searchParams.get('checkin') || '',
    checkout: searchParams.get('checkout') || '',
    guests: searchParams.get('guests') || '',
    nights: searchParams.get('nights') || '',
    total: searchParams.get('total') || '',
    fullname: searchParams.get('fullname') || '',
    email: searchParams.get('email') || '',
  };

  const formattedTotal = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(Number(bookingDetails.total));

  return (
    <div className="min-h-screen">
      <Navbar />

      <section 
        className="min-h-screen flex items-center justify-center px-4 py-24"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(/images/Home.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      >
        <div className="bg-white p-8 md:p-12 w-full max-w-lg shadow-2xl text-center">
          <div className="w-20 h-20 bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={40} className="text-green-600" />
          </div>

          <h2 className="text-3xl text-[#b48458] font-serif mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for your booking. A confirmation email has been sent to {bookingDetails.email}.
          </p>

          <div className="bg-[#f5f5f0] p-6 mb-8 text-left">
            <h3 className="text-[#b48458] font-semibold mb-4">Booking Details</h3>
            <div className="space-y-2 text-gray-700 text-sm">
              <p><span className="font-medium">Guest:</span> {bookingDetails.fullname}</p>
              <p><span className="font-medium">Room:</span> {bookingDetails.room}</p>
              <p><span className="font-medium">Number of Rooms:</span> {bookingDetails.rooms}</p>
              <p><span className="font-medium">Check-in:</span> {bookingDetails.checkin}</p>
              <p><span className="font-medium">Check-out:</span> {bookingDetails.checkout}</p>
              <p><span className="font-medium">Guests:</span> {bookingDetails.guests}</p>
              <p><span className="font-medium">Nights:</span> {bookingDetails.nights}</p>
              <p className="text-lg font-bold text-[#b48458] mt-3 pt-3 border-t border-gray-300">
                Total Paid: {formattedTotal}
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-block bg-[#b48458] text-white px-8 py-3 font-medium hover:bg-[#8c6239] transition-colors"
          >
            Return to Home
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Confirmation;
