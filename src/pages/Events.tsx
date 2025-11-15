import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export default function Events() {
  const events = [
    {
      id: 1,
      title: 'Class of 1990 35th Reunion',
      type: 'reunion',
      date: '2025-06-15',
      time: '6:00 PM',
      location: 'Hyde Park Community Center',
      attendees: 45,
      maxAttendees: 100,
    },
    {
      id: 2,
      title: 'Career Development Workshop',
      type: 'career_talk',
      date: '2025-05-20',
      time: '7:00 PM',
      location: 'Virtual Event',
      attendees: 78,
      maxAttendees: 150,
    },
    {
      id: 3,
      title: 'Alumni Mentorship Kickoff',
      type: 'mentorship',
      date: '2025-04-10',
      time: '5:30 PM',
      location: 'Hyde Park High School',
      attendees: 32,
      maxAttendees: 50,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Upcoming Events</h1>

        <div className="grid gap-6">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{event.title}</h3>
                  <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                    {event.type.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <button className="px-6 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-lg font-semibold transition-colors">
                  Register
                </button>
              </div>

              <div className="grid md:grid-cols-4 gap-4 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <span>{new Date(event.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <span>{event.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span>{event.attendees}/{event.maxAttendees} registered</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
