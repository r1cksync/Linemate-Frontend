import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Ticket, XCircle, Clock, ArrowLeft, Loader2, ExternalLink } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import AIAssistant from '../components/AIAssistant';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const { data } = await api.get('/bookings');
      setBookings(data.data);
    } catch (error) {
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (bookingId) => {
    if (!confirm('Are you sure you want to cancel this booking? The seats will be released.')) return;
    
    setCancellingId(bookingId);
    try {
      await api.put(`/bookings/${bookingId}/cancel`);
      toast.success('Booking cancelled successfully');
      fetchBookings();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Cancellation failed');
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-primary-500 animate-spin" />
      </div>
    );
  }

  const activeBookings = bookings.filter(b => b.status === 'confirmed');
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled');

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/dashboard" className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-500" />
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Bookings</h1>
          <p className="text-gray-500">{bookings.length} total booking(s)</p>
        </div>
      </div>

      {bookings.length === 0 ? (
        <div className="text-center py-16">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Ticket className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">No bookings yet</h3>
          <p className="text-gray-500 mb-4">Start exploring events and book your seats!</p>
          <Link to="/events" className="btn-primary inline-flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Browse Events
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Active Bookings */}
          {activeBookings.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Ticket className="w-5 h-5 text-green-500" />
                Active Bookings ({activeBookings.length})
              </h2>
              <div className="space-y-4">
                {activeBookings.map(booking => {
                  const isPast = booking.event && new Date(booking.event.date) < new Date();
                  return (
                    <div key={booking._id} className="card p-5">
                      <div className="flex flex-col sm:flex-row gap-4">
                        {booking.event?.imageUrl && (
                          <img
                            src={booking.event.imageUrl}
                            alt={booking.event.name}
                            className="w-full sm:w-32 h-24 object-cover rounded-xl flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                to={`/events/${booking.event?._id}`}
                                className="text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors inline-flex items-center gap-1"
                              >
                                {booking.event?.name || 'Event Unavailable'}
                                <ExternalLink className="w-4 h-4" />
                              </Link>
                              <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-gray-500">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {booking.event?.date ? new Date(booking.event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'N/A'}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {booking.event?.time || 'N/A'}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MapPin className="w-4 h-4" />
                                  {booking.event?.venue || 'N/A'}
                                </span>
                              </div>
                            </div>
                            {/* Status badge */}
                            <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-xs font-semibold flex-shrink-0">
                              {booking.status}
                            </span>
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-4 text-sm">
                              <span className="flex items-center gap-1 text-gray-600">
                                <Users className="w-4 h-4" />
                                {booking.seats} seat(s)
                              </span>
                              <span className="font-semibold text-primary-600">
                                {booking.totalPrice === 0 ? 'FREE' : `$${booking.totalPrice}`}
                              </span>
                              <span className="text-xs text-gray-400">
                                Booked {new Date(booking.bookingDate).toLocaleDateString()}
                              </span>
                            </div>
                            {!isPast && (
                              <button
                                onClick={() => handleCancel(booking._id)}
                                disabled={cancellingId === booking._id}
                                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
                              >
                                {cancellingId === booking._id ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <XCircle className="w-4 h-4" />
                                )}
                                Cancel
                              </button>
                            )}
                            {isPast && (
                              <span className="text-xs text-gray-400">Past event</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cancelled Bookings */}
          {cancelledBookings.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-gray-400" />
                Cancelled Bookings ({cancelledBookings.length})
              </h2>
              <div className="space-y-3">
                {cancelledBookings.map(booking => (
                  <div key={booking._id} className="card p-4 opacity-70 hover:opacity-100 transition-opacity">
                    <div className="flex items-center justify-between">
                      <div>
                        <Link to={`/events/${booking.event?._id}`} className="font-medium text-gray-700 hover:text-primary-600">
                          {booking.event?.name || 'Event Unavailable'}
                        </Link>
                        <div className="text-sm text-gray-400 mt-1">
                          {booking.seats} seat(s) &bull; Cancelled
                        </div>
                      </div>
                      <span className="px-3 py-1 bg-gray-100 text-gray-500 rounded-full text-xs font-medium">
                        Cancelled
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      <AIAssistant />
    </div>
  );
}
