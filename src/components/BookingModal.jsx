import { useState } from 'react';
import { X, Minus, Plus, Ticket } from 'lucide-react';

export default function BookingModal({ event, onClose, onConfirm, loading }) {
  const [seats, setSeats] = useState(1);

  const increment = () => seats < Math.min(10, event.availableSeats) && setSeats(s => s + 1);
  const decrement = () => seats > 1 && setSeats(s => s - 1);

  const totalPrice = seats * (event.price || 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-[fadeIn_200ms_ease-out]">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-[scaleIn_200ms_ease-out]">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Book Tickets</h3>
            <p className="text-sm text-gray-500 mt-0.5">{event.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-5">
          {/* Venue & Date */}
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Venue</span>
              <span className="font-medium text-gray-900">{event.venue}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Date</span>
              <span className="font-medium text-gray-900">
                {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Time</span>
              <span className="font-medium text-gray-900">{event.time}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Price</span>
              <span className="font-bold text-primary-600">
                {event.price === 0 ? 'FREE' : `$${event.price} per seat`}
              </span>
            </div>
          </div>

          {/* Seat selector */}
          <div>
            <label className="text-sm font-semibold text-gray-700 mb-3 block">
              Number of Seats <span className="text-gray-400 font-normal">(max 10 per booking)</span>
            </label>
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={decrement}
                disabled={seats <= 1}
                className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <Minus className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3">
                <Ticket className="w-5 h-5 text-primary-500" />
                <span className="text-3xl font-bold text-gray-900 w-8 text-center">{seats}</span>
              </div>
              <button
                onClick={increment}
                disabled={seats >= Math.min(10, event.availableSeats)}
                className="w-12 h-12 rounded-xl bg-gray-100 hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
            <p className="text-center text-xs text-gray-400 mt-2">
              {event.availableSeats} seats available
            </p>
          </div>

          {/* Total */}
          <div className="bg-primary-50 rounded-xl p-4 flex justify-between items-center">
            <span className="font-semibold text-primary-700">Total</span>
            <span className="text-2xl font-bold text-primary-700">
              {totalPrice === 0 ? 'FREE' : `$${totalPrice}`}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t border-gray-100 flex gap-3">
          <button onClick={onClose} className="btn-secondary flex-1" disabled={loading}>
            Cancel
          </button>
          <button
            onClick={() => onConfirm(seats)}
            disabled={loading}
            className="btn-primary flex-1"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Booking...
              </span>
            ) : (
              'Confirm Booking'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
