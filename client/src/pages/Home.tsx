import { Button } from "@/components/ui/button";
import { ChevronDown, Check, MessageCircle, Users, BookOpen } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", { firstName, email });
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5]">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-[#FFFDF5]/95 backdrop-blur-sm border-b border-yellow-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-indigo-900">Eunice's Cantonese Academy</div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#features" className="text-indigo-900 hover:text-indigo-700 transition">Features</a>
            <a href="#faq" className="text-indigo-900 hover:text-indigo-700 transition">FAQ</a>
            <a href="#lead" className="text-indigo-900 hover:text-indigo-700 transition">Get Started</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-12 md:pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:items-center">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-yellow-100 text-indigo-900 font-semibold rounded-full text-sm">
              👋 Hi, I'm Eunice!
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-indigo-900 leading-tight">
              Speak Cantonese Naturally with Your
              <span className="relative inline-block ml-2">
                Partner and Family
                <span className="absolute bottom-2 left-0 w-full h-3 bg-yellow-300 -z-10"></span>
              </span>
            </h1>
            <p className="text-lg text-gray-700 leading-relaxed max-w-md">
              Real conversations with partners and family. Personal feedback from a native speaker, and a supportive community cheering you on.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => document.getElementById("lead")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-6 bg-yellow-300 text-indigo-900 font-bold rounded-xl hover:bg-yellow-400 transition-all shadow-lg text-base"
              >
                Join the Founding Member Phase
              </Button>
              <Button
                onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                variant="outline"
                className="px-8 py-6 border-2 border-indigo-900 text-indigo-900 font-bold rounded-xl hover:bg-indigo-50 transition-all text-base"
              >
                See How It Works
              </Button>
            </div>
            <p className="text-sm text-indigo-900 italic">
              * Founding Member Phase opens May 1st, 2026!
            </p>
          </div>

          {/* Hero Image Placeholder */}
            <div className="relative flex justify-center h-full">
            <div className="absolute w-[150%] h-[150%] bg-gradient-to-br from-yellow-100/60 via-indigo-100/40 to-yellow-50/50 rounded-full blur-3xl"></div>
            <div className="relative z-10 w-full h-96 bg-gradient-to-br from-indigo-200 via-yellow-100 to-indigo-100 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white overflow-hidden">
              <div className="text-center space-y-6">
                <div className="text-8xl">👨‍👩‍👧‍👦</div>
                <div>
                  <p className="text-2xl font-bold text-indigo-900">Connect with Family</p>
                  <p className="text-indigo-700 font-semibold">Real conversations, real relationships</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-12 text-center">
            Why Learning Cantonese Feels So Hard
          </h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <p className="text-lg text-gray-700 leading-relaxed">
                You've tried apps. You've watched YouTube videos. But when you sit down at the dinner table with your partner's family, you freeze.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                The words don't come. The tones feel impossible. And you're left nodding and smiling, wishing you could actually join the conversation.
              </p>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-indigo-50 p-8 rounded-2xl border-2 border-yellow-200">
              <h3 className="text-xl font-bold text-indigo-900 mb-6">Here's What Makes This Different</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <Check className="w-6 h-6 text-indigo-900 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-indigo-900">Structured Video Courses</p>
                    <p className="text-sm text-gray-700">Learn how Cantonese is actually spoken, not textbook rules</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Check className="w-6 h-6 text-indigo-900 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-indigo-900">Live Sessions with Personal Feedback</p>
                    <p className="text-sm text-gray-700">Practice real conversations and get direct feedback from a native speaker</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Check className="w-6 h-6 text-indigo-900 flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-indigo-900">A Real Community</p>
                    <p className="text-sm text-gray-700">Learn alongside people on the same journey as you</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-16 text-center">
            What You Get in the Academy
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-yellow-300">
              <BookOpen className="w-12 h-12 text-indigo-900 mb-4" />
              <h3 className="text-xl font-bold text-indigo-900 mb-3">Structured Video Courses</h3>
              <p className="text-gray-700 mb-4">Learn at your own pace with carefully designed modules covering everything from survival phrases to advanced conversations.</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ From beginner to real conversations</li>
                <li>✓ Real-life scenarios and applications</li>
                <li>✓ Growing library of content</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-indigo-900">
              <MessageCircle className="w-12 h-12 text-indigo-900 mb-4" />
              <h3 className="text-xl font-bold text-indigo-900 mb-3">Live Practice Sessions</h3>
              <p className="text-gray-700 mb-4">Practice real conversations with personal feedback from a native speaker. Sessions are recorded so you can learn at your own pace.</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Real conversation practice</li>
                <li>✓ Global-friendly time zones</li>
                <li>✓ Recorded for later viewing</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-yellow-300">
              <Users className="w-12 h-12 text-indigo-900 mb-4" />
              <h3 className="text-xl font-bold text-indigo-900 mb-3">A Supportive Community</h3>
              <p className="text-gray-700 mb-4">Connect with people on the same journey. Share progress, celebrate wins, and get encouragement from like-minded learners.</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✓ Share your progress</li>
                <li>✓ Celebrate small wins</li>
                <li>✓ Real human connection</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-16 text-center">
            What Our Students Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "I was so nervous about meeting my partner's family. After Eunice's classes, I could actually have a conversation at dinner. They were so impressed!",
                author: "Sarah, UK"
              },
              {
                quote: "The video courses are so well-structured and easy to follow. I can learn at my own pace and actually understand how Cantonese works, not just memorize phrases.",
                author: "Michael, USA"
              },
              {
                quote: "What I love most is how practical and handy everything is. The lessons are useful for real conversations, and I can revisit them anytime I need a refresher.",
                author: "Jessica, Canada"
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-300">
                <p className="text-gray-700 mb-4 italic">&quot;{testimonial.quote}&quot;</p>
                <p className="font-semibold text-indigo-900">— {testimonial.author}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-12 text-center">
            Common Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Do I need to already know some Cantonese?",
                a: "Absolutely not. This course is designed for complete beginners. We start from the very basics."
              },
              {
                q: "Is this self-paced or do I have to follow a schedule?",
                a: "The video courses are completely self-paced. Live Sessions are scheduled but recorded so you can watch later."
              },
              {
                q: "How is this different from apps like Duolingo?",
                a: "Apps teach words, but we teach real conversations. You get feedback from a native speaker and a supportive community."
              },
              {
                q: "How long does it take to see results?",
                a: "Most students have basic conversations within 2-3 months. Everyone's different, but consistency is key."
              }
            ].map((faq, idx) => (
              <details key={idx} className="group bg-white p-6 rounded-xl shadow-md cursor-pointer hover:shadow-lg transition-shadow">
                <summary className="flex justify-between items-center font-bold text-indigo-900">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
                </summary>
                <p className="text-gray-700 mt-4">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Lead Magnet */}
      <section id="lead" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-yellow-50 to-indigo-50">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-indigo-900 mb-4 text-center">
            Ready to Join the Founding Member Phase?
          </h2>
          <p className="text-lg text-gray-700 text-center mb-8">
            Be part of something special. Limited founding members with lifetime grandfather pricing.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg space-y-4">
              <div>
                <label className="block text-sm font-semibold text-indigo-900 mb-2">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border-2 border-yellow-200 rounded-lg focus:outline-none focus:border-indigo-900 transition"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-indigo-900 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full px-4 py-3 border-2 border-yellow-200 rounded-lg focus:outline-none focus:border-indigo-900 transition"
                  required
                />
              </div>
              <Button
                type="submit"
                className="w-full px-6 py-4 bg-yellow-300 text-indigo-900 font-bold rounded-lg hover:bg-yellow-400 transition-all text-base"
              >
                Join the Community
              </Button>
              <p className="text-xs text-gray-600 text-center">
                We'll add you to our community and keep you updated.
              </p>
            </form>
          ) : (
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center space-y-4">
              <div className="text-5xl">✓</div>
              <h3 className="text-2xl font-bold text-indigo-900">Thanks for Joining!</h3>
              <p className="text-gray-700 mb-6">
                We've sent you a confirmation email. Join our Skool community now to connect with other learners and stay updated on new courses.
              </p>
              <Button
                onClick={() => window.open("https://www.skool.com", "_blank")}
                className="w-full px-8 py-4 bg-indigo-900 text-white font-bold rounded-lg hover:bg-indigo-800 transition-all text-base"
              >
                Go to Skool Community →
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-indigo-900 text-white">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Join the Founding Member Phase</h2>
          <p className="text-lg text-yellow-100">
            Be part of building something special. $59/month with lifetime grandfather pricing.
          </p>
          <Button
            onClick={() => window.open("https://www.skool.com", "_blank")}
            className="px-10 py-6 bg-yellow-300 text-indigo-900 font-bold rounded-xl hover:bg-yellow-400 transition-all text-lg"
          >
            Become a Founding Member
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-950 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center text-sm text-gray-300">
          <p>© 2026 Eunice's Cantonese Academy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
