
import { useEffect, useState } from 'react'
import './style.css'

const API = 'http://localhost:8080/api'

const emptyForm = {
  name: '',
  description: '',
  eventDate: '',
  startTime: '',
  endTime: '',
  location: 'Pune',
  capacity: 50,
  venue: null
}

const eventImages = [
  'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=900&q=85'
]

const venueImage =
  'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=85'

export default function App() {
  const [stats, setStats] = useState({
    events: 0,
    venues: 0,
    participants: 0,
    bookings: 0
  })

  const [events, setEvents] = useState([])
  const [venues, setVenues] = useState([])
  const [participants, setParticipants] = useState([])
  const [bookings, setBookings] = useState([])

  const [form, setForm] = useState(emptyForm)
  const [editing, setEditing] = useState(null)
  const [message, setMessage] = useState('')
  const [tab, setTab] = useState('Dashboard')

  const [venueForm, setVenueForm] = useState({
    name: '',
    address: '',
    capacity: 50
  })

  const [editingVenue, setEditingVenue] = useState(null)

  const [personForm, setPersonForm] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const [bookingForm, setBookingForm] = useState({
    eventId: '',
    participantId: ''
  })

  async function request(path, options = {}) {
    const res = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    })

    if (!res.ok) {
      let msg = `Request failed (${res.status})`

      try {
        const body = await res.json()
        msg = body.message || body.detail || msg
      } catch {}

      throw new Error(msg)
    }

    return res.status === 204 ? null : res.json()
  }

  async function load() {
    try {
      const [s, e, v, p, b] = await Promise.all([
        request('/dashboard'),
        request('/events'),
        request('/venues'),
        request('/participants'),
        request('/bookings')
      ])

      setStats(s)
      setEvents(e)
      setVenues(v)
      setParticipants(p)
      setBookings(b)
    } catch (err) {
      setMessage(
        `Cannot load data: ${err.message}. Check backend and MySQL.`
      )
    }
  }

  useEffect(() => {
    load()
  }, [])

  // EVENT FUNCTIONS

  async function saveEvent(e) {
    e.preventDefault()

    try {
      const payload = {
        ...form,
        capacity: Number(form.capacity),
        venue: form.venue ? { id: Number(form.venue) } : null
      }

      await request(
        editing ? `/events/${editing}` : '/events',
        {
          method: editing ? 'PUT' : 'POST',
          body: JSON.stringify(payload)
        }
      )

      setForm(emptyForm)
      setEditing(null)
      setMessage('Event saved successfully.')
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  function startEdit(event) {
    setEditing(event.id)

    setForm({
      ...event,
      eventDate: event.eventDate || '',
      startTime: event.startTime || '',
      endTime: event.endTime || '',
      venue: event.venue?.id || ''
    })

    setTab('Events')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteEvent(id) {
    if (!window.confirm('Are you sure you want to delete this event?')) return

    try {
      await request(`/events/${id}`, { method: 'DELETE' })
      setMessage('Event deleted successfully.')
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  // VENUE FUNCTIONS

  async function addVenue(e) {
    e.preventDefault()

    try {
      await request(
        editingVenue ? `/venues/${editingVenue}` : '/venues',
        {
          method: editingVenue ? 'PUT' : 'POST',
          body: JSON.stringify({
            ...venueForm,
            capacity: Number(venueForm.capacity)
          })
        }
      )

      setVenueForm({ name: '', address: '', capacity: 50 })
      setEditingVenue(null)

      setMessage(
        editingVenue
          ? 'Venue updated successfully.'
          : 'Venue added successfully.'
      )

      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  function startEditVenue(venue) {
    setEditingVenue(venue.id)

    setVenueForm({
      name: venue.name || '',
      address: venue.address || '',
      capacity: venue.capacity ?? 50
    })

    setTab('Venues')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function deleteVenue(id) {
    if (!window.confirm('Are you sure you want to delete this venue?')) return

    try {
      await request(`/venues/${id}`, { method: 'DELETE' })

      setMessage('Venue deleted successfully.')
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  function cancelVenueEdit() {
    setEditingVenue(null)
    setVenueForm({ name: '', address: '', capacity: 50 })
  }

  // PARTICIPANT FUNCTION

  async function addParticipant(e) {
    e.preventDefault()

    try {
      await request('/participants', {
        method: 'POST',
        body: JSON.stringify(personForm)
      })

      setPersonForm({ name: '', email: '', phone: '' })
      setMessage('Participant added successfully.')
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  // BOOKING FUNCTION

  async function addBooking(e) {
    e.preventDefault()

    try {
      await request('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          eventId: Number(bookingForm.eventId),
          participantId: Number(bookingForm.participantId)
        })
      })

      setBookingForm({ eventId: '', participantId: '' })
      setMessage('Booking confirmed successfully.')
      await load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  const navigation = [
    { name: 'Dashboard', icon: '⌂' },
    { name: 'Events', icon: '✦' },
    { name: 'Venues', icon: '▧' },
    { name: 'Participants', icon: '♙' },
    { name: 'Bookings', icon: '▤' }
  ]

  return (
    <div className="layout">

      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <div>
            evently
            <small>EVENT MANAGEMENT</small>
          </div>
        </div>

        <p className="nav-label">MAIN MENU</p>

        <nav>
          {navigation.map(item => (
            <button
              key={item.name}
              className={`nav-item ${tab === item.name ? 'selected' : ''}`}
              onClick={() => setTab(item.name)}
            >
              <span>{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="avatar">A</div>
          <div>
            Administrator
            <small>Event coordinator</small>
          </div>
        </div>
      </aside>

      <main className="main">

        <header>
          <div>
            <p className="eyebrow">EVENT MANAGEMENT PLATFORM</p>
            <h1>{tab}</h1>
            <p className="sub">
              Plan better events. Create memorable experiences.
            </p>
          </div>

          <div className="date-pill">
            <span>●</span> Workspace
          </div>
        </header>

        {message && (
          <div className="notice">
            <span>{message}</span>
            <button onClick={() => setMessage('')}>×</button>
          </div>
        )}

        <section className="inspiration-card">
          <div className="lotus-decoration">🪷</div>
          <div>
            <span className="quote-label">A LITTLE REMINDER</span>
            <h3>
              "Like a lotus, bloom beautifully wherever life plants you."
            </h3>
            <p>Every new beginning holds a little magic.</p>
          </div>
          <div className="quote-flower">✿</div>
        </section>

        {/* DASHBOARD */}

        {tab === 'Dashboard' && (
          <>
            <section className="welcome">
              <div className="welcome-content">
                <p className="eyebrow light">WELCOME TO EVENTLY</p>
                <h2>Bring your events<br />to life.</h2>
                <p>
                  Everything you need to organize, manage and
                  create unforgettable events.
                </p>
                <button
                  className="white-btn"
                  onClick={() => setTab('Events')}
                >
                  + Create an event
                </button>
              </div>
            </section>

            <section className="stats">
              {[
                ['Total Events', stats.events, '✦', 'event'],
                ['Total Venues', stats.venues, '▧', 'venue'],
                ['Participants', stats.participants, '♙', 'people'],
                ['Bookings', stats.bookings, '▤', 'booking']
              ].map(([label, value, icon, type]) => (
                <div className={`stat ${type}`} key={label}>
                  <div className="stat-top">
                    <span>{label}</span>
                    <b>{icon}</b>
                  </div>
                  <strong>{value}</strong>
                  <small>Available in your workspace</small>
                </div>
              ))}
            </section>

            <section className="section-heading">
              <div>
                <p className="eyebrow">DISCOVER</p>
                <h2>Make something memorable</h2>
                <p>Beautiful events start with great planning.</p>
              </div>
            </section>

            <section className="feature-grid">
              <div className="feature-card">
                <img src={eventImages[0]} alt="Live event" />
                <div>
                  <span>EVENT PLANNING</span>
                  <h3>Organize amazing events</h3>
                  <p>Create and manage your events in one place.</p>
                  <button onClick={() => setTab('Events')}>
                    Explore events →
                  </button>
                </div>
              </div>

              <div className="feature-card">
                <img src={venueImage} alt="Beautiful event venue" />
                <div>
                  <span>VENUE MANAGEMENT</span>
                  <h3>Find your perfect venue</h3>
                  <p>Keep all your event locations organized.</p>
                  <button onClick={() => setTab('Venues')}>
                    Explore venues →
                  </button>
                </div>
              </div>
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <p className="eyebrow">YOUR SCHEDULE</p>
                  <h3>Recently created events</h3>
                </div>
                <button
                  className="text-btn"
                  onClick={() => setTab('Events')}
                >
                  View all →
                </button>
              </div>

              <EventTable
                events={events.slice(0, 5)}
                onEdit={startEdit}
                onDelete={deleteEvent}
              />
            </section>
          </>
        )}

        {/* EVENTS */}

        {tab === 'Events' && (
          <>
            <section className="page-banner event-banner">
              <div>
                <span>EVENT MANAGEMENT</span>
                <h2>Plan your next<br />great experience.</h2>
                <p>Create, update and manage your events.</p>
              </div>
              <img src={eventImages[1]} alt="Event conference" />
            </section>

            <section className="panel form-panel">
              <div className="panel-head">
                <div>
                  <h3>{editing ? 'Update event' : 'Create a new event'}</h3>
                  <p>Fill in the details to add your event.</p>
                </div>
              </div>

              <form className="form-grid" onSubmit={saveEvent}>
                <label>
                  Event name
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Technology Meetup"
                  />
                </label>

                <label>
                  Location
                  <input
                    required
                    value={form.location}
                    onChange={e => setForm({ ...form, location: e.target.value })}
                    placeholder="City or area"
                  />
                </label>

                <label>
                  Event date
                  <input
                    required
                    type="date"
                    value={form.eventDate}
                    onChange={e => setForm({ ...form, eventDate: e.target.value })}
                  />
                </label>

                <label>
                  Capacity
                  <input
                    required
                    min="1"
                    type="number"
                    value={form.capacity}
                    onChange={e => setForm({ ...form, capacity: e.target.value })}
                  />
                </label>

                <label>
                  Start time
                  <input
                    type="time"
                    value={form.startTime || ''}
                    onChange={e => setForm({ ...form, startTime: e.target.value })}
                  />
                </label>

                <label>
                  End time
                  <input
                    type="time"
                    value={form.endTime || ''}
                    onChange={e => setForm({ ...form, endTime: e.target.value })}
                  />
                </label>

                <label>
                  Venue
                  <select
                    value={form.venue || ''}
                    onChange={e => setForm({ ...form, venue: e.target.value })}
                  >
                    <option value="">No venue selected</option>
                    {venues.map(v => (
                      <option key={v.id} value={v.id}>{v.name}</option>
                    ))}
                  </select>
                </label>

                <label className="wide">
                  Description
                  <textarea
                    value={form.description || ''}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                    placeholder="Tell people about your event"
                  />
                </label>

                <div className="wide actions">
                  <button className="primary">
                    {editing ? 'Update event' : '+ Create event'}
                  </button>

                  {editing && (
                    <button
                      type="button"
                      className="secondary"
                      onClick={() => {
                        setEditing(null)
                        setForm(emptyForm)
                      }}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>All events</h3>
                  <p>{events.length} event(s) created</p>
                </div>
              </div>

              <EventTable
                events={events}
                onEdit={startEdit}
                onDelete={deleteEvent}
              />
            </section>
          </>
        )}

        {/* VENUES */}

        {tab === 'Venues' && (
          <>
            <section className="page-banner venue-banner">
              <div>
                <span>VENUE MANAGEMENT</span>
                <h2>Find the perfect<br />place to celebrate.</h2>
                <p>Manage all your event locations.</p>
              </div>
              <img src={venueImage} alt="Event venue" />
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>{editingVenue ? 'Update venue' : 'Add a venue'}</h3>
                  <p>Save a location for your events.</p>
                </div>
              </div>

              <form className="form-grid" onSubmit={addVenue}>
                <label>
                  Venue name
                  <input
                    required
                    value={venueForm.name}
                    onChange={e => setVenueForm({
                      ...venueForm,
                      name: e.target.value
                    })}
                    placeholder="Enter venue name"
                  />
                </label>

                <label>
                  Address
                  <input
                    value={venueForm.address}
                    onChange={e => setVenueForm({
                      ...venueForm,
                      address: e.target.value
                    })}
                    placeholder="Enter venue address"
                  />
                </label>

                <label>
                  Capacity
                  <input
                    type="number"
                    min="0"
                    value={venueForm.capacity}
                    onChange={e => setVenueForm({
                      ...venueForm,
                      capacity: e.target.value
                    })}
                  />
                </label>

                <div className="actions">
                  <button className="primary">
                    {editingVenue ? 'Update venue' : '+ Add venue'}
                  </button>

                  {editingVenue && (
                    <button
                      type="button"
                      className="secondary"
                      onClick={cancelVenueEdit}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>Saved venues</h3>
                  <p>{venues.length} venue(s) available</p>
                </div>
              </div>

              <div className="venue-grid">
                {venues.map(v => (
                  <div className="venue-card" key={v.id}>
                    <img src={venueImage} alt={v.name} />
                    <div>
                      <h3>{v.name}</h3>
                      <p>{v.address || 'Address not added'}</p>
                      <span>Capacity: {v.capacity ?? '—'} people</span>

                      <div className="venue-actions">
                        <button
                          type="button"
                          className="small-action"
                          onClick={() => startEditVenue(v)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="small-action danger"
                          onClick={() => deleteVenue(v.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {venues.length === 0 && (
                  <div className="empty">No venues added yet.</div>
                )}
              </div>
            </section>
          </>
        )}

        {/* PARTICIPANTS */}

        {tab === 'Participants' && (
          <>
            <section className="page-banner people-banner">
              <div>
                <span>PARTICIPANT MANAGEMENT</span>
                <h2>Every great event<br />brings people together.</h2>
                <p>Register and manage your attendees.</p>
              </div>
              <img src={eventImages[2]} alt="People at an event" />
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>Add a participant</h3>
                  <p>Register people who will attend your events.</p>
                </div>
              </div>

              <form className="form-grid" onSubmit={addParticipant}>
                <label>
                  Full name
                  <input
                    required
                    value={personForm.name}
                    onChange={e => setPersonForm({
                      ...personForm,
                      name: e.target.value
                    })}
                    placeholder="Enter full name"
                  />
                </label>

                <label>
                  Email
                  <input
                    required
                    type="email"
                    value={personForm.email}
                    onChange={e => setPersonForm({
                      ...personForm,
                      email: e.target.value
                    })}
                    placeholder="example@email.com"
                  />
                </label>

                <label>
                  Phone
                  <input
                    value={personForm.phone}
                    onChange={e => setPersonForm({
                      ...personForm,
                      phone: e.target.value
                    })}
                    placeholder="Phone number"
                  />
                </label>

                <div className="actions">
                  <button className="primary">+ Add participant</button>
                </div>
              </form>
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>Registered participants</h3>
                  <p>{participants.length} participant(s)</p>
                </div>
              </div>

              <div className="simple-list">
                {participants.map(p => (
                  <div key={p.id}>
                    <b>♙ &nbsp; {p.name}</b>
                    <span>{p.email} · {p.phone || 'No phone'}</span>
                  </div>
                ))}

                {participants.length === 0 && (
                  <div className="empty">No participants registered yet.</div>
                )}
              </div>
            </section>
          </>
        )}

        {/* BOOKINGS */}

        {tab === 'Bookings' && (
          <>
            <section className="page-banner booking-banner">
              <div>
                <span>BOOKING MANAGEMENT</span>
                <h2>Make every seat<br />count.</h2>
                <p>Connect participants with your events.</p>
              </div>
              <img src={eventImages[0]} alt="Event audience" />
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>Create a booking</h3>
                  <p>Connect a participant to an event.</p>
                </div>
              </div>

              <form className="form-grid" onSubmit={addBooking}>
                <label>
                  Event
                  <select
                    required
                    value={bookingForm.eventId}
                    onChange={e => setBookingForm({
                      ...bookingForm,
                      eventId: e.target.value
                    })}
                  >
                    <option value="">Choose event</option>
                    {events.map(e => (
                      <option key={e.id} value={e.id}>{e.name}</option>
                    ))}
                  </select>
                </label>

                <label>
                  Participant
                  <select
                    required
                    value={bookingForm.participantId}
                    onChange={e => setBookingForm({
                      ...bookingForm,
                      participantId: e.target.value
                    })}
                  >
                    <option value="">Choose participant</option>
                    {participants.map(p => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.email})
                      </option>
                    ))}
                  </select>
                </label>

                <div className="actions">
                  <button className="primary">Confirm booking</button>
                </div>
              </form>
            </section>

            <section className="panel">
              <div className="panel-head">
                <div>
                  <h3>Booking records</h3>
                  <p>{bookings.length} booking(s) recorded</p>
                </div>
              </div>

              <div className="simple-list">
                {bookings.map(b => (
                  <div key={b.id}>
                    <b>
                      {b.event?.name || `Event #${b.event?.id}`}
                      {' — '}
                      {b.participant?.name || `Participant #${b.participant?.id}`}
                    </b>
                    <span>
                      {b.bookingDate?.replace('T', ' ')} · {b.status}
                    </span>
                  </div>
                ))}

                {bookings.length === 0 && (
                  <div className="empty">No bookings created yet.</div>
                )}
              </div>
            </section>
          </>
        )}

        <footer>
          EVENTLY
          <span>Simple tools for better events.</span>
        </footer>

      </main>
    </div>
  )
}

function EventTable({ events, onEdit, onDelete }) {
  if (!events.length) {
    return (
      <div className="empty">
        No events yet. Create your first event.
      </div>
    )
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>EVENT</th>
            <th>DATE</th>
            <th>LOCATION</th>
            <th>CAPACITY</th>
            <th>ACTIONS</th>
          </tr>
        </thead>

        <tbody>
          {events.map((e, index) => (
            <tr key={e.id}>
              <td>
                <div className="event-name-cell">
                  <img
                    src={eventImages[index % eventImages.length]}
                    alt=""
                  />
                  <div>
                    <b>{e.name}</b>
                    <small>{e.description || 'Event'}</small>
                  </div>
                </div>
              </td>

              <td>{e.eventDate}</td>
              <td>{e.location}</td>
              <td>{e.capacity}</td>

              <td>
                <button
                  className="small-action"
                  onClick={() => onEdit(e)}
                >
                  Edit
                </button>

                <button
                  className="small-action danger"
                  onClick={() => onDelete(e.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
