import { Link } from 'react-router-dom';
import {
  BedDouble,
  Users,
  Check,
  ArrowRight,
  Wifi,
  Tv,
  Wind,
  Coffee,
  Bath,
} from 'lucide-react';

const Rooms = () => {
  const rooms = [
    {
      type: 'Single Occupancy',
      price: 8000,
      image:
        'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: [
        'Private room with attached bathroom',
        'King-size bed with premium mattress',
        'Personal study table & chair',
        'Spacious wardrobe',
        'Natural ventilation & lighting',
      ],
      amenities: [
        { icon: Wifi, label: 'High-Speed WiFi' },
        { icon: Tv, label: 'Smart TV' },
        { icon: Wind, label: 'Air Conditioning' },
        { icon: Coffee, label: 'Mini Fridge' },
      ],
      popular: false,
    },
    {
      type: 'Double Sharing',
      price: 6000,
      image:
        'https://images.pexels.com/photos/279746/pexels-photo-279746.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: [
        'Spacious shared room',
        'Two comfortable beds',
        'Individual study areas',
        'Personal storage units',
        'Attached bathroom',
      ],
      amenities: [
        { icon: Wifi, label: 'High-Speed WiFi' },
        { icon: Wind, label: 'Air Conditioning' },
        { icon: Bath, label: 'Attached Bath' },
        { icon: BedDouble, label: 'Comfortable Beds' },
      ],
      popular: true,
    },
    {
      type: 'Triple Sharing',
      price: 4500,
      image:
        'https://images.pexels.com/photos/259950/pexels-photo-259950.jpeg?auto=compress&cs=tinysrgb&w=800',
      highlights: [
        'Economical spacious room',
        'Three comfortable beds',
        'Individual study tables',
        'Personal lockers',
        'Shared bathroom',
      ],
      amenities: [
        { icon: Wifi, label: 'High-Speed WiFi' },
        { icon: Wind, label: 'Ceiling Fans' },
        { icon: Users, label: 'Community Living' },
        { icon: Coffee, label: 'Common Area' },
      ],
      popular: false,
    },
  ];

  const whatIncluded = [
    '3 meals per day (breakfast, lunch, dinner)',
    'High-speed WiFi (100 Mbps)',
    'Daily housekeeping',
    'Laundry service (weekly)',
    '24/7 water supply',
    'Electricity backup',
    'Parking facility',
    'CCTV surveillance',
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rooms & <span className="text-primary-500">Pricing</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Choose the perfect room that suits your lifestyle and budget. All
            prices are per person per month.
          </p>
        </div>
      </section>

      {/* Room Cards */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {rooms.map((room, index) => (
              <div
                key={index}
                className={`relative bg-white rounded-2xl overflow-hidden border-2 transition-all duration-300 hover:shadow-2xl ${
                  room.popular
                    ? 'border-primary-500 shadow-lg'
                    : 'border-gray-100 hover:border-primary-200'
                }`}
              >
                {room.popular && (
                  <div className="absolute top-4 right-4 z-10 bg-primary-500 text-white text-sm font-medium px-3 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={room.image}
                    alt={room.type}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-end gap-2 mb-4">
                    <span className="text-3xl font-bold text-gray-900">
                      ₹{room.price.toLocaleString()}
                    </span>
                    <span className="text-gray-500 pb-1">/month</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {room.type}
                  </h3>

                  <ul className="space-y-2 mb-6">
                    {room.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-600">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {room.amenities.map((amenity, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 bg-gray-50 px-3 py-2 rounded-lg"
                      >
                        <amenity.icon className="w-4 h-4 text-primary-500" />
                        <span className="text-xs text-gray-600">
                          {amenity.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      room.popular
                        ? 'bg-primary-500 text-white hover:bg-primary-600'
                        : 'bg-gray-100 text-gray-900 hover:bg-primary-500 hover:text-white'
                    }`}
                  >
                    Enquire Now
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What's Included in Your Rent?
            </h2>
            <p className="text-gray-600">
              No hidden charges. Everything below is included in your monthly rent.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whatIncluded.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-white p-4 rounded-xl"
              >
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {[
              {
                q: 'What is the minimum stay duration?',
                a: 'The minimum stay duration is 3 months. We offer flexible payment options including monthly, quarterly, and yearly packages with additional discounts.',
              },
              {
                q: 'Is there a security deposit?',
                a: 'Yes, we require a refundable security deposit equal to one month\'s rent. This is fully refunded when you vacate after deducting any dues.',
              },
              {
                q: 'Can I visit before booking?',
                a: 'Absolutely! We encourage all prospective residents to visit and see our facilities. Contact us to schedule a tour at your convenience.',
              },
              {
                q: 'What are the payment options?',
                a: 'We accept UPI, bank transfer, and cash payments. Rent is due by the 5th of each month.',
              },
            ].map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.q}
                </h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Not Sure Which Room to Choose?
          </h2>
          <p className="text-primary-100 mb-8">
            Visit us for a free tour and we'll help you find the perfect room
            that fits your needs and budget.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-500 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
          >
            Schedule a Visit
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Rooms;
