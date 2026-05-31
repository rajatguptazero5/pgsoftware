import { Link } from 'react-router-dom';
import {
  Clock,
  Users,
  Volume2,
  Cigarette,
  Wine,
  Key,
  Shield,
  Utensils,
  Ban,
  AlertTriangle,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';

const Rules = () => {
  const rulesCategories = [
    {
      icon: Clock,
      title: 'Timings & Entry',
      rules: [
        {
          text: 'Gate closing time is 11:00 PM. Late entry is allowed with prior intimation.',
          allowed: true,
        },
        {
          text: 'Visitors are allowed only between 9:00 AM and 8:00 PM.',
          allowed: true,
        },
        {
          text: 'Overnight guests are not permitted without prior management approval.',
          allowed: false,
        },
        {
          text: 'Residents must inform about their late arrival before 10:00 PM.',
          allowed: true,
        },
      ],
    },
    {
      icon: Volume2,
      title: 'Noise & Conduct',
      rules: [
        {
          text: 'Maintain silence after 10:00 PM in all areas.',
          allowed: true,
        },
        {
          text: 'Loud music or parties are not allowed in rooms.',
          allowed: false,
        },
        {
          text: 'Respect other residents\' privacy and sleep schedules.',
          allowed: true,
        },
        {
          text: 'Arguments or conflicts should be reported to management.',
          allowed: true,
        },
      ],
    },
    {
      icon: Utensils,
      title: 'Dining & Kitchen',
      rules: [
        {
          text: 'Meals are served: Breakfast (8-9:30 AM), Lunch (12:30-2 PM), Dinner (8-9:30 PM).',
          allowed: true,
        },
        {
          text: 'Non-veg food is allowed only in designated dining area.',
          allowed: true,
        },
        {
          text: 'Cooking in rooms is strictly prohibited.',
          allowed: false,
        },
        {
          text: 'Clean up after using common kitchen facilities.',
          allowed: true,
        },
      ],
    },
    {
      icon: Shield,
      title: 'Safety & Security',
      rules: [
        {
          text: 'Biometric registration is mandatory for all residents.',
          allowed: true,
        },
        {
          text: 'Do not share access codes or keys with outsiders.',
          allowed: false,
        },
        {
          text: 'Report any suspicious activity immediately to security.',
          allowed: true,
        },
        {
          text: 'Keep valuables secured in your personal locker.',
          allowed: true,
        },
      ],
    },
    {
      icon: Cigarette,
      title: 'Substances & Habits',
      rules: [
        {
          text: 'Smoking is prohibited inside the building and rooms.',
          allowed: false,
        },
        {
          text: 'Alcohol consumption is not permitted on premises.',
          allowed: false,
        },
        {
          text: 'Any form of drug consumption is strictly prohibited.',
          allowed: false,
        },
        {
          text: 'Designated smoking area is available in parking zone.',
          allowed: true,
        },
      ],
    },
    {
      icon: Key,
      title: 'Room & Property',
      rules: [
        {
          text: 'Keep your room clean and clutter-free.',
          allowed: true,
        },
        {
          text: 'Do not damage walls, furniture, or fixtures.',
          allowed: false,
        },
        {
          text: 'Housekeeping staff enter rooms only for cleaning with notice.',
          allowed: true,
        },
        {
          text: 'Room must be vacated in original condition at checkout.',
          allowed: true,
        },
      ],
    },
  ];

  const importantNotes = [
    'Security deposit refund takes 7-10 working days after checkout.',
    'One month notice is required for early termination of stay.',
    'ID proof and address proof are mandatory for registration.',
    'Electricity beyond fair usage limit is charged separately.',
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rules & <span className="text-primary-500">Policies</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Clear guidelines help us maintain a safe, peaceful, and comfortable
            living environment for everyone.
          </p>
        </div>
      </section>

      {/* Rules Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <span className="text-sm text-gray-600">Allowed</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                <Ban className="w-4 h-4 text-red-600" />
              </div>
              <span className="text-sm text-gray-600">Not Allowed</span>
            </div>
          </div>

          {/* Categories */}
          <div className="space-y-8">
            {rulesCategories.map((category, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-6 lg:p-8"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                    <category.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {category.title}
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {category.rules.map((rule, i) => (
                    <div
                      key={i}
                      className={`flex items-start gap-3 p-4 rounded-xl ${
                        rule.allowed ? 'bg-white' : 'bg-red-50'
                      }`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          rule.allowed
                            ? 'bg-green-100'
                            : 'bg-red-100'
                        }`}
                      >
                        {rule.allowed ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <Ban className="w-4 h-4 text-red-600" />
                        )}
                      </div>
                      <p
                        className={`text-sm leading-relaxed ${
                          rule.allowed ? 'text-gray-700' : 'text-red-700'
                        }`}
                      >
                        {rule.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-16 bg-amber-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-amber-200 rounded-xl flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6 text-amber-700" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Important Notes</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {importantNotes.map((note, index) => (
              <div
                key={index}
                className="flex items-start gap-3 bg-white p-4 rounded-xl border border-amber-200"
              >
                <div className="w-6 h-6 bg-amber-100 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-amber-700 font-bold text-sm">
                  {index + 1}
                </div>
                <p className="text-sm text-gray-700">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agreement Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Agreement Process
            </h2>
            <p className="text-gray-600">
              Our simple and transparent booking process
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Enquire', desc: 'Fill enquiry form or call us' },
              { step: '2', title: 'Visit', desc: 'Tour our facilities' },
              { step: '3', title: 'Verify', desc: 'Submit ID & address proof' },
              { step: '4', title: 'Move In', desc: 'Pay deposit & get keys' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-14 h-14 bg-primary-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Have Questions About Our Policies?
          </h2>
          <p className="text-primary-100 mb-8">
            Our team is happy to clarify any concerns you may have about our
            rules and policies.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white text-primary-500 hover:bg-gray-100 px-8 py-4 rounded-xl font-semibold transition-all duration-300"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Rules;
