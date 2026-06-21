import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, Tag, Ticket, ArrowLeft, Loader2, Sparkles, TrendingUp } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import BookingModal from '../components/BookingModal';
import AIAssistant from '../components/AIAssistant';

export default function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const { data } = await api.get(`/events/${id}`);
        setEvent(data.data);
      } catch (error) {
        toast.error('Event not found');
        navigate('/events');
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id, navigate]);

  useEffect(() => {
    const fetchInsight = async () => {
      setAiLoading(true);
      try {
        const { data } = await api.get(`/ai/insights/${id}`);
        setAiInsight(data.data);
      } catch {
        // Fallback insight
        setAiInsight({ insight: 'Check out this event and book your spot!', stats: null });
      } finally {
        setAiLoading(false);
      }
    };
    if (id) fetchInsight();
  }, [id]);

  const handleBook = async (seats) => {
    if (!isAuthenticated) {
      toast.error('Please log in to book tickets');
      navigate('/login');
      return;
    }

    setBookingLoading(true);
    try {
      await api.post('/bookings', { eventId: id, seats });
      toast.success(`Booked ${seats} seat(s) successfully! 🎉`);
      setShowBooking(false);
      // Refresh event data
      const { data } = await api.get(`/events/${id}`);
      setEvent(data.data);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Booking failed');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
      </div>
    );
  }

  if (!event) return null;

  const isPast = new Date(event.date) < new Date();
  const isFullyBooked = event.availableSeats === 0;
  const fillPercent = event.totalSeats > 0 
    ? Math.round(((event.totalSeats - event.availableSeats) / event.totalSeats) * 100) 
    : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back link */}
      <Link to="/events" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to Events
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-gray-200">
            <img
              src={event.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200'}
              alt={event.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-xl text-sm font-semibold text-primary-700">
                {event.category}
              </span>
              {isPast && (
                <span className="px-3 py-1.5 bg-red-500/90 text-white rounded-xl text-sm font-semibold">
                  Past Event
                </span>
              )}
            </div>
          </div>

          {/* Event Info */}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{event.name}</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              <div className="flex items-center gap-3 text-gray-600">
                <Calendar className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span>{new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Clock className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span>{event.venue}</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Tag className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span>{event.category} &bull; By {event.organizer}</span>
              </div>
            </div>

            {/* Description */}
            <div className="prose max-w-none">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">About This Event</h3>
              <p className="text-gray-600 leading-relaxed whitespace-pre-line">{event.description}</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Booking Card */}
          <div className="card p-6 sticky top-24">
            <div className="text-center mb-5">
              <span className="text-4xl font-extrabold text-primary-600">
                {event.price === 0 ? 'FREE' : `$${event.price}`}
              </span>
              {event.price > 0 && <span className="text-sm text-gray-500 ml-1">/ seat</span>}
            </div>

            {/* Seat bar */}
            <div className="space-y-2 mb-5">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-gray-600">
                  <Users className="w-4 h-4" />
                  Availability
                </span>
                <span className="font-semibold">
                  {event.availableSeats} / {event.totalSeats} seats
                </span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${
                    fillPercent > 90 ? 'bg-red-500' : fillPercent > 70 ? 'bg-orange-500' : fillPercent > 50 ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${fillPercent}%` }}
                />
              </div>
              {fillPercent > 70 && !isFullyBooked && (
                <p className="text-xs text-orange-500 font-medium">🔥 Selling fast! Book now.</p>
              )}
            </div>

            {isPast ? (
              <div className="btn-secondary w-full text-center cursor-not-allowed opacity-70">
                Event Ended
              </div>
            ) : isFullyBooked ? (
              <div className="btn-danger w-full text-center cursor-not-allowed opacity-80">
                Sold Out
              </div>
            ) : (
              <button
                onClick={() => {
                  if (!isAuthenticated) { navigate('/login'); return; }
                  setShowBooking(true);
                }}
                className="btn-primary w-full flex items-center justify-center gap-2"
              >
                <Ticket className="w-5 h-5" />
                {isAuthenticated ? 'Book Now' : 'Login to Book'}
              </button>
            )}

            {/* AI Insight */}
            <div className="mt-5 pt-5 border-t border-gray-100">
              {aiLoading ? (
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  AI analyzing event...
                </div>
              ) : aiInsight ? (
                <div className="flex gap-3">
                  <div className="w-8 h-8 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-primary-500" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-primary-700 mb-1 flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" /> AI Insight
                    </p>
                    <p className="text-sm text-gray-600 leading-relaxed">{aiInsight.insight}</p>
                    {aiInsight.stats && (
                      <div className="flex gap-4 mt-2 text-xs text-gray-500">
                        <span>📊 {aiInsight.stats.fillRate}% full</span>
                        <span>📋 {aiInsight.stats.bookingCount} bookings</span>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBooking && (
        <BookingModal
          event={event}
          onClose={() => setShowBooking(false)}
          onConfirm={handleBook}
          loading={bookingLoading}
        />
      )}

      <AIAssistant />
    </div>
  );
}
