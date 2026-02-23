"use client";
import VideoHero from "../../components/Home/VideoHero";
import Link from "next/link";
import { motion } from "framer-motion";
import { FaGraduationCap, FaChalkboardTeacher, FaInfinity } from "react-icons/fa";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center text-center space-y-24 md:space-y-32 py-12 md:py-20">

      {/* 🎬 Hero Section */}
      <section className="w-full flex flex-col items-center space-y-12">
        <VideoHero />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h2 className="text-3xl md:text-4xl font-semibold">
            Learn. Build. Transform.
          </h2>
          <p className="text-gray-600 mt-4 leading-relaxed">
            Discover curated lessons, structured learning paths, and expert insights —
            all in one futuristic platform built for the next generation of learners.
          </p>
          <Link
            href="/lessons"
            className="inline-block mt-8 bg-[var(--color-primary)] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-[0_0_25px_var(--color-primary)] hover:scale-105 transition duration-300"
          >
            <span className="text-white">Start Learning</span>
          </Link>
        </motion.div>
      </section>

      {/* 💡 Features Section */}
      <section className="w-full max-w-6xl text-center space-y-12">
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold"
        >
          Why Choose <span className="text-[var(--color-primary)]">LearnTopGoal</span>?
        </motion.h3>
        <div className="grid md:grid-cols-3 gap-10">
          {[
            {
              icon: <FaGraduationCap size={40} className="text-[var(--color-primary)]" />,
              title: "Structured Learning",
              desc: "Lessons organized into easy-to-follow units that help you learn progressively.",
            },
            {
              icon: <FaChalkboardTeacher size={40} className="text-[var(--color-primary)]" />,
              title: "Expert Instructors",
              desc: "Learn from passionate professionals who make each concept engaging and practical.",
            },
            {
              icon: <FaInfinity size={40} className="text-[var(--color-primary)]" />,
              title: "Unlimited Access",
              desc: "Learn anytime, anywhere with access to all content across devices.",
            },
          ].map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 border border-gray-200 p-8 rounded-2xl shadow-sm hover:shadow-[0_0_20px_rgba(235,52,150,0.2)]"
            >
              <div className="mb-4 flex justify-center">{item.icon}</div>
              <h4 className="text-xl font-semibold mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 📚 Units Preview */}
      <section className="max-w-6xl w-full text-center space-y-10">
        <h3 className="text-3xl md:text-4xl font-bold">
          Explore Our <span className="text-[var(--color-primary)]">Learning Units</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Unit 1: Family Events", desc: "Teaching of  aunt, cousin, daughter, granddaughter, grandson, grown-up, parent, son, uncle, chatty, helpful, kind, lazy, strong, tired, weak" },
            { title: "Unit 2: Chores", desc: " Teaching of catch (the bus), comic book, get dressed, get undressed, get off / get on (a bus), grandparents • get up, leaf" },
            { title: "Unit 3: Stories", desc: "Teaching of • call, carry, climb, cry, dream, drop, laugh, prefer, score, shout, wait; e-mail, fix, invite, need, plant, rob, stop, water" },
          ].map((unit) => (
            <motion.div
              key={unit.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
              className="border border-gray-200 bg-white p-6 rounded-2xl shadow-sm hover:shadow-[0_0_20px_rgba(235,52,150,0.2)]"
            >
              <h4 className="text-xl font-semibold text-[var(--color-foreground)] mb-2">
                {unit.title}
              </h4>
              <p className="text-gray-600">{unit.desc}</p>
            </motion.div>
          ))}
        </div>
        <Link
          href="/lessons"
          className="inline-block mt-8 bg-[var(--color-primary)] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-[0_0_25px_var(--color-primary)] hover:scale-105 transition"
        >
          <span className="text-white">View All Lessons</span>
        </Link>
      </section>

      {/* 👩‍🏫 Testimonials */}
      <section className="w-full max-w-5xl text-center space-y-10">
        <h3 className="text-3xl md:text-4xl font-bold">
          What Our <span className="text-[var(--color-primary)]">Learners</span> Say
        </h3>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              name: "Alice W.",
              quote:
                "LearnTopGoal has completely changed how I study — the lessons are interactive and futuristic!",
            },
            {
              name: "David K.",
              quote:
                "The visuals and flow make learning addictive. I’ve completed 3 units already!",
            },
            {
              name: "Sarah M.",
              quote:
                "Perfect for students like me who love technology and creativity combined.",
            },
          ].map((testimonial) => (
            <motion.div
              key={testimonial.name}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="bg-gray-50 border border-gray-200 p-6 rounded-2xl shadow-sm hover:shadow-[0_0_20px_rgba(235,52,150,0.15)]"
            >
              <p className="italic text-gray-700">“{testimonial.quote}”</p>
              <p className="mt-4 font-semibold text-[var(--color-primary)]">{testimonial.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 💎 CTA Section */}
      <section className="text-center space-y-6">
        <h3 className="text-3xl md:text-4xl font-bold">
          Ready to <span className="text-[var(--color-primary)]">Start Learning?</span>
        </h3>
        <p className="text-gray-600 max-w-xl mx-auto">
          Join thousands of learners who are shaping the future. Whether you’re a beginner or an expert — LearnTopGoal has something for you.
        </p>
        <Link
          href="/membership"
          className="inline-block mt-4 bg-[var(--color-primary)] text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:shadow-[0_0_25px_var(--color-primary)] hover:scale-105 transition"
        >
          <span className="text-white">Join Now</span>
        </Link>
      </section>
      {/* 🌍 Beautiful Footer */}
<footer className="w-full bg-gradient-to-b from-gray-50 to-white border-t mt-20">
  <div className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-8 text-left">
    {/* Logo & Description */}
    <div className="col-span-1">
      <h2 className="text-2xl font-bold text-[var(--color-primary)]">LearnTopGoal</h2>
      <p className="text-gray-600 mt-3 leading-relaxed">
        Empowering minds through structured, creative, and futuristic learning experiences.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-600">
        <li><Link href="/" className="hover:text-[var(--color-primary)] transition">Home</Link></li>
        <li><Link href="/about" className="hover:text-[var(--color-primary)] transition">About</Link></li>
        <li><Link href="/lessons" className="hover:text-[var(--color-primary)] transition">Lessons</Link></li>
        <li><Link href="/membership" className="hover:text-[var(--color-primary)] transition">Membership</Link></li>
        <li><Link href="/contact" className="hover:text-[var(--color-primary)] transition">Contact</Link></li>
      </ul>
    </div>

    {/* Resources */}
    <div>
      <h3 className="font-semibold text-lg mb-4">Resources</h3>
      <ul className="space-y-2 text-gray-600">
        <li><Link href="#" className="hover:text-[var(--color-primary)] transition">FAQs</Link></li>
        <li><Link href="#" className="hover:text-[var(--color-primary)] transition">Blog</Link></li>
        <li><Link href="#" className="hover:text-[var(--color-primary)] transition">Help Center</Link></li>
        <li><Link href="#" className="hover:text-[var(--color-primary)] transition">Community</Link></li>
      </ul>
    </div>

    {/* Newsletter & Social */}
    <div>
      <h3 className="font-semibold text-lg mb-4">Stay Updated</h3>
      <p className="text-gray-600 mb-4">Subscribe to our newsletter for updates and new learning paths.</p>
      <form className="flex">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:border-[var(--color-primary)]"
        />
        <button
          type="submit"
          className="bg-[var(--color-primary)] text-white px-4 rounded-r-md hover:opacity-90 transition"
        >
          Subscribe
        </button>
      </form>

      {/* Socials */}
      <div className="flex space-x-4 mt-6 text-gray-600">
        <Link href="#" className="hover:text-[var(--color-primary)] transition"><i className="fab fa-facebook-f"></i></Link>
        <Link href="#" className="hover:text-[var(--color-primary)] transition"><i className="fab fa-twitter"></i></Link>
        <Link href="#" className="hover:text-[var(--color-primary)] transition"><i className="fab fa-linkedin-in"></i></Link>
        <Link href="#" className="hover:text-[var(--color-primary)] transition"><i className="fab fa-instagram"></i></Link>
      </div>
    </div>
  </div>

  {/* Bottom bar */}
  <div className="border-t mt-8 pt-6 text-center text-gray-500 text-sm">
    © {new Date().getFullYear()} LearnTopGoal. All rights reserved.
  </div>
</footer>


    </main>
  );
}
