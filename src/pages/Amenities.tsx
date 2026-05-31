import { Link } from 'react-router-dom';
import {
  Wifi,
  UtensilsCrossed,
  Shirt,
  Tv,
  Car,
  Camera,
  Wind,
  Droplets,
  Battery,
  Sofa,
  Dumbbell,
  BookOpen,
  Coffee,
  HeartPulse,
  Refrigerator,
  Lock,
  ArrowRight,
} from 'lucide-react';

const Amenities = () => {
  const amenities = [
    {
      icon: Wifi,
      title: 'High-Speed WiFi',
      description: '100 Mbps fiber internet connection throughout the premises',
      category: 'Essential',
    },
    {
      icon: UtensilsCrossed,
      title: 'Nutritious Meals',
      description: '3 homely meals daily with both North and South Indian options',
      category: 'Essential',
    },
    {
      icon: Shirt,
      title: 'Laundry Service',
      description: 'Weekly laundry and ironing service for all residents',
      category: 'Essential',
    },
    {
      icon: Camera,
      title: 'CCTV Surveillance',
      description: '24/7 security cameras at all entry points and common areas',
      category: 'Safety',
    },
    {
      icon: Lock,
      title: 'Biometric Entry',
      description: 'Secure biometric access system for main entrance',
      category: 'Safety',
    },
    {
      icon: HeartPulse,
      title: 'First Aid',
      description: 'Fully stocked first aid kit available round the clock',
      category: 'Safety',
    },
    {
      icon: Car,
      title: 'Parking Space',
      description: 'Dedicated parking area for two-wheelers and four-wheelers',
      category: 'Facility',
    },
    {
      icon: Tv,
      title: 'TV in Common Area',
      description: 'Large screen TV with DTH connection in the lounge',
      category: 'Facility',
    },
    {
      icon: Sofa,
      title: 'Lounge Area',
      description: 'Comfortable seating area for relaxation and socializing',
      category: 'Facility',
    },
    {
      icon: Wind,
      title: 'Air Conditioning',
      description: 'AC in all rooms with climate control feature',
      category: 'Room',
    },
    {
      icon: Droplets,
      title: '24/7 Water Supply',
      description: 'Uninterrupted hot and cold water supply with RO purification',
      category: 'Essential',
    },
    {
      icon: Battery,
      title: 'Power Backup',
      description: 'Generator backup for uninterrupted electricity supply',
      category: 'Essential',
    },
    {
      icon: Dumbbell,
      title: 'Fitness Corner',
      description: 'Basic gym equipment for daily workouts',
      category: 'Wellness',
    },
    {
      icon: BookOpen,
      title: 'Study Room',
      description: 'Quiet study space with individual desks and lighting',
      category: 'Wellness',
    },
    {
      icon: Coffee,
      title: 'Kitchen Access',
      description: 'Shared kitchen for personal cooking needs',
      category: 'Facility',
    },
    {
      icon: Refrigerator,
      title: 'Refrigerator',
      description: 'Common refrigerator for storing personal food items',
      category: 'Facility',
    },
  ];

  const categories = ['Essential', 'Safety', 'Facility', 'Room', 'Wellness'];
  const categoryColors: Record<string, string> = {
    Essential: 'bg-green-50 text-green-600',
    Safety: 'bg-red-50 text-red-600',
    Facility: 'bg-blue-50 text-blue-600',
    Room: 'bg-purple-50 text-purple-600',
    Wellness: 'bg-amber-50 text-amber-600',
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-primary-500">Amenities</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Everything you need for a comfortable stay, all included in your rent.
          </p>
        </div>
      </section>

      {/* Amenities Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Legend */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <span
                key={category}
                className={`text-sm px-4 py-1.5 rounded-full font-medium ${categoryColors[category]}`}
              >
                {category}
              </span>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="group p-6 bg-white border border-gray-100 rounded-2xl hover:border-primary-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-100 transition-colors">
                  <amenity.icon className="w-7 h-7 text-primary-500" />
                </div>
                <span
                  className={`inline-block text-xs font-medium px-2.5 py-1 rounded-full mb-3 ${categoryColors[amenity.category]}`}
                >
                  {amenity.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {amenity.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Feature */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                More Than Just a Room
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                At Sunrise PG, we believe in providing a complete living
                experience. Our amenities are thoughtfully designed to make your
                daily life convenient, comfortable, and enjoyable. From
                high-speed internet for your work to a fitness corner for your
                health - everything is taken care of.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'All amenities included - no extra charges',
                  'Regular maintenance and upgrades',
                  'Feedback-driven improvements',
                  'New amenities added regularly',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                      <svg
                        className="w-3.5 h-3.5 text-green-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300"
              >
                Book a Tour
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community living"
                className="rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Want to See All Amenities in Person?
          </h2>
          <p className="text-primary-100 mb-8">
            Schedule a visit and explore our facilities firsthand. Our team will
            be happy to show you around.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-500 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
          >
            Schedule Visit
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Amenities;
