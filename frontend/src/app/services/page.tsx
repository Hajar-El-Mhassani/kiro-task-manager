'use client';

import Link from 'next/link';

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold text-blue-600">TaskFlow</span>
            </Link>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition font-medium">
                Home
              </Link>
              <Link href="/about" className="text-gray-700 hover:text-blue-600 transition font-medium">
                About
              </Link>
              <Link href="/services" className="text-blue-600 font-medium">
                Services
              </Link>
              <Link href="/login" className="text-gray-700 hover:text-blue-600 transition font-medium">
                Login
              </Link>
              <Link 
                href="/signup" 
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-md hover:shadow-lg"
              >
                Sign Up
              </Link>
            </div>

            <div className="md:hidden">
              <Link href="/login" className="text-gray-700 hover:text-blue-600 transition font-medium mr-4">
                Login
              </Link>
              <Link href="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium text-sm">
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[350px] flex items-start justify-center pt-24 md:pt-32">
        <div className="absolute inset-0 z-0">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015')",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/85 to-purple-900/75" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
            Powerful features designed to boost your productivity
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-8 md:px-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Everything you need to manage your tasks efficiently
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-blue-600 text-3xl mb-2">📋</div>
              <h3 className="text-lg font-semibold mb-1">Task Tracking</h3>
              <p className="text-gray-600 text-sm">
                Create, update, and organize your tasks with ease.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-blue-600 text-3xl mb-2">⚡</div>
              <h3 className="text-lg font-semibold mb-1">Priority Management</h3>
              <p className="text-gray-600 text-sm">
                Set priorities to focus on what matters most.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-blue-600 text-3xl mb-2">📅</div>
              <h3 className="text-lg font-semibold mb-1">Deadline Tracking</h3>
              <p className="text-gray-600 text-sm">
                Never miss a deadline with visual indicators.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-blue-600 text-3xl mb-2">🎯</div>
              <h3 className="text-lg font-semibold mb-1">Status Updates</h3>
              <p className="text-gray-600 text-sm">
                Track progress with To Do, In Progress, and Done.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-blue-600 text-3xl mb-2">🔒</div>
              <h3 className="text-lg font-semibold mb-1">Secure & Private</h3>
              <p className="text-gray-600 text-sm">
                Your data is secure with authentication and encryption.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
              <div className="text-blue-600 text-3xl mb-2">📱</div>
              <h3 className="text-lg font-semibold mb-1">Responsive Design</h3>
              <p className="text-gray-600 text-sm">
                Access your tasks from any device, anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of professionals who trust TaskFlow for their task management
          </p>
          <Link 
            href="/signup" 
            className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition shadow-2xl transform hover:scale-105"
          >
            Create Free Account
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">TaskFlow</h3>
              <p className="text-gray-400">
                Professional task management for modern teams and individuals.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-400 hover:text-white transition">Home</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-white transition">About Us</Link></li>
                <li><Link href="/services" className="text-gray-400 hover:text-white transition">Services</Link></li>
                <li><Link href="/login" className="text-gray-400 hover:text-white transition">Login</Link></li>
                <li><Link href="/signup" className="text-gray-400 hover:text-white transition">Sign Up</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400">
                Email: info@taskflow.com<br />
                Phone: +1 (555) 123-4567
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2024 TaskFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
