import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export default function EventCard({ event }) {
  const isFullyBooked = event.availableSeats === 0;
  const pastEvent = new Date(event.date) < new Date();
  const fillPercent = event.totalSeats > 0 
    ? Math.round(((event.totalSeats - event.availableSeats) / event.totalSeats) * 100) 
    : 0;

  return (
    <Link to={`/events/${event._id}`} className="card group block">
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={event.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800'}
          alt={event.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-primary-700">
          {event.category}
        </span>

        {/* Price badge */}
        <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold rounded-full text-gray-900">
          {event.price === 0 ? 'FREE' : `$${event.price}`}
        </span>

        {/* Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="font-bold text-lg leading-tight mb-1 line-clamp-2">{event.name}</h3>
          <div className="flex items-center gap-3 text-xs text-white/80">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {event.time}
            </span>
          </div>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-2">
          <MapPin className="w-4 h-4 flex-shrink-0" />
          <span className="truncate">{event.venue}</span>
        </div>

        <p className="text-sm text-gray-600 line-clamp-2 mb-3">{event.description}</p>

        {/* Seat availability bar */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-gray-500">
              <Users className="w-3.5 h-3.5" />
              {event.availableSeats} / {event.totalSeats} seats
            </span>
            {isFullyBooked ? (
              <span className="text-red-500 font-semibold">Sold Out</span>
            ) : fillPercent > 70 ? (
              <span className="text-orange-500 font-semibold">Selling Fast</span>
            ) : (
              <span className="text-green-600 font-semibold">Available</span>
            )}
          </div>
          <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                fillPercent > 90 ? 'bg-red-500' : fillPercent > 70 ? 'bg-orange-500' : fillPercent > 50 ? 'bg-yellow-500' : 'bg-green-500'
              }`}
              style={{ width: `${fillPercent}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
