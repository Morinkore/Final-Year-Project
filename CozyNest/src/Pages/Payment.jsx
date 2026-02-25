import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components';

function Payment() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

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

  const [paymentData, setPaymentData] = useState({
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
  });

  const handleChange = (e) => {
    setPaymentData({
      ...paymentData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!paymentData.cardName || !paymentData.cardNumber || 
        !paymentData.expiry || !paymentData.cvv) {
      alert('Please fill in all payment details');
      return;
    }

    const queryParams = new URLSearchParams({
      ...bookingDetails,
      cardName: paymentData.cardName,
    });

    navigate(`/confirmation?${queryParams.toString()}`);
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
        <div className="bg-[#b48458] p-8 md:p-10 w-full max-w-md shadow-2xl">
          <h2 className="text-center text-[#FFF0BF] text-2xl font-serif mb-6">
            Complete Your Booking
          </h2>

          {/* Booking Summary */}
          <div className="bg-black/20 p-5 mb-6">
            <h3 className="text-[#DDB984] font-semibold mb-3">Booking Summary</h3>
            <div className="space-y-2 text-[#FFF0BF] text-sm">
              <p><span className="font-medium">Room:</span> {bookingDetails.room}</p>
              <p><span className="font-medium">Number of Rooms:</span> {bookingDetails.rooms}</p>
              <p><span className="font-medium">Check-in:</span> {bookingDetails.checkin}</p>
              <p><span className="font-medium">Check-out:</span> {bookingDetails.checkout}</p>
              <p><span className="font-medium">Guests:</span> {bookingDetails.guests}</p>
              <p><span className="font-medium">Nights:</span> {bookingDetails.nights}</p>
              <p className="text-lg font-bold text-[#DDB984] mt-3 pt-3 border-t border-white/20">
                Total: {formattedTotal}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[#FFF0BF] text-sm mb-1">Name on Card</label>
              <input
                type="text"
                name="cardName"
                value={paymentData.cardName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
              />
            </div>

            <div>
              <label className="block text-[#FFF0BF] text-sm mb-1">Card Number</label>
              <input
                type="text"
                name="cardNumber"
                value={paymentData.cardNumber}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[#FFF0BF] text-sm mb-1">Expiry Date</label>
                <input
                  type="text"
                  name="expiry"
                  value={paymentData.expiry}
                  onChange={handleChange}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                />
              </div>
              <div>
                <label className="block text-[#FFF0BF] text-sm mb-1">CVV</label>
                <input
                  type="text"
                  name="cvv"
                  value={paymentData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  maxLength={3}
                  className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#DDB984]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#DFBB73] text-white py-4 font-medium hover:bg-[#d4a85c] transition-colors mt-6"
            >
              Pay Now
            </button>

            <p className="text-center text-[#FFF0BF] text-sm mt-4">
              You can also make a transfer to our account.
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Payment;
