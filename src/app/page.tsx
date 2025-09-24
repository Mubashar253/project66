"use client";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-blue-600 text-white shadow-md z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold">Mubashar Hassan</h1>
          <div className="flex gap-8">
            <a href="#home" className="hover:text-gray-200">Home</a>
            <a href="#services" className="hover:text-gray-200">Services</a>
            <a href="#portfolio" className="hover:text-gray-200">Portfolio</a>
            <a href="#contact" className="hover:text-gray-200">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6">
        <h2 className="text-5xl font-extrabold mb-4">Welcome to My Agency</h2>
        <p className="text-lg max-w-2xl">
          Hi, I’m <span className="font-bold">Mubashar Hassan</span>.  
          This is my professional agency-style website created with Next.js 15 + Tailwind CSS.
        </p>
        <div className="mt-8 flex gap-4">
          <a href="#services" className="bg-white text-blue-600 px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition">
            Our Services
          </a>
          <a href="#contact" className="border border-white px-6 py-3 rounded-lg hover:bg-white hover:text-blue-600 transition">
            Contact Me
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 px-6 bg-gray-100">
        <h3 className="text-4xl font-bold text-center text-blue-600 mb-12">Services</h3>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-bold mb-3">Web Development</h4>
            <p>I build responsive and professional websites using Next.js & Tailwind.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-bold mb-3">UI/UX Design</h4>
            <p>Modern and user-friendly interface designs with smooth experience.</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition">
            <h4 className="text-xl font-bold mb-3">AI Integration</h4>
            <p>Smart AI-powered solutions for businesses and startups.</p>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 px-6">
        <h3 className="text-4xl font-bold text-center text-blue-600 mb-12">Portfolio</h3>
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-xl transition">
            <Image src="/project1.jpg" alt="Project 1" width={600} height={400} className="rounded-lg mb-4" />
            <h4 className="text-xl font-bold">Corporate Website</h4>
            <p>A clean and modern business website.</p>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-xl transition">
            <Image src="/project2.jpg" alt="Project 2" width={600} height={400} className="rounded-lg mb-4" />
            <h4 className="text-xl font-bold">E-commerce Store</h4>
            <p>A stylish and user-friendly online store.</p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 bg-blue-600 text-white text-center">
        <h3 className="text-4xl font-bold mb-6">Get in Touch</h3>
        <p className="mb-4">
          📧 Email: <span className="font-bold">hassanmubashar101@gmail.com</span> <br />
          📱 WhatsApp: <span className="font-bold">03472750600</span>
        </p>
        <a href="mailto:hassanmubashar101@gmail.com" className="bg-white text-blue-600 px-8 py-3 rounded-lg shadow hover:bg-gray-200 transition">
          Send Email
        </a>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center bg-gray-900 text-gray-300">
        © {new Date().getFullYear()} Mubashar Hassan | All Rights Reserved
      </footer>
    </div>
  );
}
