"use client";
import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for reaching out! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="max-w-3xl mx-auto px-6 py-16 text-center">
      <h1 className="text-4xl font-bold text-primary mb-6">Join Us</h1>
      <p className="text-gray-500 mb-10">
        Are you a teacher, parent, or school interested in collaborating? Let’s work together to empower learners.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <input
          type="text"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full bg-card text-card-foreground border border-gray-300 p-4 rounded-lg focus:border-primary outline-none shadow-sm transition"
          required
        />
        <input
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full bg-card text-card-foreground border border-gray-300 p-4 rounded-lg focus:border-primary outline-none shadow-sm transition"
          required
        />
        <textarea
          placeholder="Your Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full bg-card text-card-foreground border border-gray-300 p-4 rounded-lg focus:border-primary outline-none h-32 resize-none shadow-sm transition"
          required
        />
        <button
          type="submit"
          className="bg-primary text-white font-semibold px-8 py-3 rounded-full shadow hover:scale-105 hover:shadow-lg transition-transform duration-300"
        >
          Send Message
        </button>
      </form>
    </section>
  );
}
