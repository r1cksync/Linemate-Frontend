import { Link } from 'react-router-dom';
import { Ticket, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Ticket className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold gradient-text">Linemate</span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Your intelligent event booking platform. Discover, book, and experience amazing events powered by AI.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Quick Links</h4>
            <div className="space-y-2">
              <Link to="/events" className="block text-sm text-gray-500 hover:text-primary-600 transition-colors">Browse Events</Link>
              <Link to="/register" className="block text-sm text-gray-500 hover:text-primary-600 transition-colors">Create Account</Link>
              <Link to="/login" className="block text-sm text-gray-500 hover:text-primary-600 transition-colors">Sign In</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
            <div className="space-y-2">
              <span className="block text-sm text-gray-500">AI-Powered Recommendations</span>
              <span className="block text-sm text-gray-500">Smart Event Search</span>
              <span className="block text-sm text-gray-500">Instant Booking & Cancellation</span>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-100 text-center">
          <p className="text-sm text-gray-400 flex items-center justify-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" /> by Linemate Team &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
