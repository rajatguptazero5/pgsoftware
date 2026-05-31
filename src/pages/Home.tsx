import { Link } from 'react-router-dom';
import {
  Shield,
  Wifi,
  UtensilsCrossed,
  Users,
  Award,
  Clock,
  Star,
  ArrowRight,
  Home as HomeIcon,
  MapPin,
  Sparkles,
} from 'lucide-react';

const Home = () => {
  const uspItems = [
    { icon: Shield, label: '24/7 Security', desc: 'Safe & Secure' },
    { icon: Wifi, label: 'High-Speed WiFi', desc: '100 Mbps' },
    { icon: UtensilsCrossed, label: 'Home Food', desc: '3 Meals Daily' },
    { icon: Users, label: '200+ Residents', desc: 'Happy Staying' },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Software Engineer',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150',
      text: 'Sunrise PG feels like home. The staff is caring, food is amazing, and the location is perfect for my office commute.',
      rating: 5,
    },
    {
      name: 'Rahul Verma',
      role: 'MBA Student',
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      text: 'Best decision I made for my stay in Noida. Clean rooms, great amenities, and wonderful community of residents.',
      rating: 5,
    },
    {
      name: 'Anita Patel',
      role: 'Marketing Professional',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      text: 'From day one, I felt welcomed. The management is responsive and genuinely cares about residents well-being.',
      rating: 5,
    },
  ];

  const whyChooseUs = [
    {
      icon: HomeIcon,
      title: 'Prime Location',
      desc: 'Located in the heart of Sector 15, Noida with easy access to metro, markets, and corporate offices.',
    },
    {
      icon: Shield,
      title: 'Safe Environment',
      desc: 'Biometric entry, CCTV surveillance, and 24/7 security personnel ensure your safety at all times.',
    },
    {
      icon: Sparkles,
      title: 'Clean & Hygienic',
      desc: 'Daily housekeeping, sanitized common areas, and regular pest control for a healthy living space.',
    },
    {
      icon: Award,
      title: 'Transparent Pricing',
      desc: 'No hidden charges. Everything included in the rent - WiFi, meals, laundry, and utilities.',
    },
    {
      icon: Clock,
      title: '24/7 Support',
      desc: 'Our dedicated staff is always available to assist you with any needs or concerns.',
    },
    {
      icon: Star,
      title: 'Community Living',
      desc: 'Join a vibrant community of like-minded professionals and students from across India.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Modern PG accommodation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/40"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-primary-500/20 backdrop-blur-sm border border-primary-400/30 text-primary-300 px-4 py-2 rounded-full text-sm mb-6 animate-fade-in">
              <MapPin className="w-4 h-4" />
              <span>Sector 15, Noida</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in">
              Your Home Away{' '}
              <span className="text-primary-400">From Home</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 leading-relaxed animate-fade-in-delay">
              Experience comfortable, safe, and affordable PG accommodation with
              premium amenities. Perfect for working professionals and students.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delay">
              <Link
                to="/rooms"
                className="inline-flex items-center justify-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/25"
              >
                View Rooms
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all duration-300"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Element */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* USP Strip */}
      <section className="bg-white py-8 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
            {uspItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center shrink-0">
                  <item.icon className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{item.label}</p>
                  <p className="text-sm text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-primary-500">Sunrise PG</span>?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We go beyond just providing a room. We create a comfortable,
              secure, and enriching living experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-14 h-14 bg-primary-50 rounded-xl flex items-center justify-center mb-4">
                  <item.icon className="w-7 h-7 text-primary-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our <span className="text-primary-500">Residents</span> Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it. Hear from the people who call
              Sunrise PG their home.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-2xl relative"
              >
                <div className="absolute -top-4 left-8">
                  <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                    <Star className="w-4 h-4 text-white fill-current" />
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-4 mt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current"
                    />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 leading-relaxed italic">
                  "{testimonial.text}"
                </p>

                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Make Sunrise PG Your Home?
          </h2>
          <p className="text-primary-100 max-w-2xl mx-auto mb-8">
            Book a visit today and experience our hospitality firsthand. Limited
            rooms available!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary-500 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
            >
              Schedule a Visit
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
            >
              Call Us: +91 98765 43210
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
