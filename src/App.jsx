import React, { useMemo, useState } from 'react';
import Icon from './components/Icons.jsx';
import SpaceCard from './components/SpaceCard.jsx';
import BookingModal from './components/BookingModal.jsx';
import BookingList from './components/BookingList.jsx';
import CheckInModal from './components/CheckInModal.jsx';
import LibraryChooser from './components/LibraryChooser.jsx';
import { libraries } from './data/libraries.js';
import { spaces, formatTime } from './data/spaces.js';

const STORAGE_KEY = 'studyslot-demo-bookings-v1';
const TIME_KEY = 'studyslot-demo-time-v1';
const LIBRARY_KEY = 'studyslot-demo-library-v1';
const loadBookings = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]').map((booking) => {
      const space = spaces.find((item) => item.id === booking.spaceId);
      const library = libraries.find((item) => item.id === (booking.libraryId || space?.libraryId));
      return { ...booking, libraryId: booking.libraryId || space?.libraryId, libraryName: booking.libraryName || library?.name, spaceName: booking.spaceName || space?.name };
    });
  } catch { return []; }
};
const loadDemoTime = () => {
  try { return Number(localStorage.getItem(TIME_KEY)) || 13 * 60 + 50; } catch { return 13 * 60 + 50; }
};
const loadSelectedLibrary = () => {
  try {
    const id = localStorage.getItem(LIBRARY_KEY);
    return libraries.some((library) => library.id === id) ? id : null;
  } catch { return null; }
};

export default function App() {
  const [now, setNow] = useState(loadDemoTime);
  const [bookings, setBookings] = useState(loadBookings);
  const [selectedLibraryId, setSelectedLibraryId] = useState(loadSelectedLibrary);
  const [filter, setFilter] = useState('All spaces');
  const [query, setQuery] = useState('');
  const [activeSection, setActiveSection] = useState('spaces');
  const [selectedSpace, setSelectedSpace] = useState(null);
  const [checkInBooking, setCheckInBooking] = useState(null);
  const [toast, setToast] = useState('');

  function save(next) {
    setBookings(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }
  function chooseLibrary(library) {
    setSelectedLibraryId(library.id);
    localStorage.setItem(LIBRARY_KEY, library.id);
    setFilter('All spaces');
    setQuery('');
    setSelectedSpace(null);
  }
  function changeLibrary() {
    setSelectedLibraryId(null);
    localStorage.removeItem(LIBRARY_KEY);
    setFilter('All spaces');
    setQuery('');
    setSelectedSpace(null);
  }
  function advanceDemoTime() {
    const next = now + 10;
    setNow(next);
    localStorage.setItem(TIME_KEY, String(next));
  }
  function getStatus(booking) {
    if (booking.status === 'Cancelled') return 'Cancelled';
    if (booking.status === 'Checked in') return now >= booking.end ? 'Completed' : 'Checked in';
    if (booking.status === 'Completed' || booking.status === 'No-show') return booking.status;
    const deadline = Math.min(Math.max(booking.start, booking.createdAt) + 10, booking.end);
    return now >= booking.end || now > deadline ? 'No-show' : 'Active';
  }
  function getCheckinHint(booking) {
    const opensAt = Math.max(booking.start, booking.createdAt);
    const deadline = Math.min(opensAt + 10, booking.end);
    if (now < opensAt) return `Opens at ${formatTime(opensAt)}`;
    if (now > deadline) return 'Check-in window closed';
    return `Available until ${formatTime(deadline)}`;
  }
  function notify(message) {
    setToast(message);
    window.clearTimeout(notify.timeout);
    notify.timeout = window.setTimeout(() => setToast(''), 3200);
  }
  function confirmBooking(space, start) {
    if (bookings.some((b) => ['Active', 'Checked in'].includes(getStatus(b)))) {
      notify('You can hold only one active booking at a time.');
      return;
    }
    if (bookings.some((b) => b.libraryId === space.libraryId && b.spaceId === space.id && b.start === start && ['Active', 'Checked in'].includes(getStatus(b)))) {
      notify('That space and time are already reserved.');
      return;
    }
    const library = libraries.find((item) => item.id === space.libraryId);
    const booking = { id: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`, libraryId: space.libraryId, libraryName: library?.name || 'Library', spaceId: space.id, spaceName: space.name, start, end: start + 60, createdAt: now, status: 'Active' };
    save([...bookings, booking]);
    setSelectedSpace(null);
    notify(`Reserved ${space.name} for ${formatTime(start)}.`);
  }
  function cancelBooking(booking) {
    if (getStatus(booking) !== 'Active' || now >= booking.start) return;
    save(bookings.map((item) => item.id === booking.id ? { ...item, status: 'Cancelled' } : item));
    notify('Booking cancelled. The time is available again.');
  }
  function doCheckIn(booking) {
    const opensAt = Math.max(booking.start, booking.createdAt);
    const deadline = Math.min(opensAt + 10, booking.end);
    if (now < opensAt || now > deadline || getStatus(booking) !== 'Active') return;
    save(bookings.map((item) => item.id === booking.id ? { ...item, status: 'Checked in' } : item));
    setCheckInBooking(booking);
    notify('Check-in recorded in this demo.');
  }
  function resetDemo() {
    setNow(13 * 60 + 50);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TIME_KEY);
    setBookings([]);
    setSelectedSpace(null);
    setCheckInBooking(null);
    notify('Demo reset. Time is back to 13:50 and bookings are cleared.');
  }
  function isSpaceReserved(space) {
    const demoInterval = space.demoReservedInterval;
    const demoOccupied = demoInterval && now >= demoInterval.start && now < demoInterval.end;
    const bookingOccupied = bookings.some((booking) => booking.libraryId === space.libraryId && booking.spaceId === space.id && ['Active', 'Checked in'].includes(getStatus(booking)) && booking.start <= now && now < booking.end);
    return Boolean(demoOccupied || bookingOccupied);
  }

  const selectedLibrary = libraries.find((library) => library.id === selectedLibraryId);
  const visibleSpaces = useMemo(() => spaces.filter((space) => {
    if (space.libraryId !== selectedLibraryId) return false;
    const matchesType = filter === 'All spaces' || (filter === 'Desks' ? space.type === 'Desk' : space.type === 'Group room');
    const term = query.trim().toLowerCase();
    return matchesType && (!term || `${space.name} ${space.section} ${space.type} ${selectedLibrary?.name || ''} ${selectedLibrary?.location || ''}`.toLowerCase().includes(term));
  }), [filter, query, selectedLibraryId]);

  if (!selectedLibrary) return <LibraryChooser libraries={libraries} onChoose={chooseLibrary}/>;

  return <div className="app-shell">
    <aside className="sidebar">
      <a className="brand" href="#top" aria-label="StudySlot home"><span className="brand-mark"><Icon name="book" size={21}/></span><span>Study<span>Slot</span></span></a>
      <div className="side-label">WORKSPACE</div>
      <nav className="side-nav" aria-label="Main navigation">
        <a className={`nav-link ${activeSection === 'spaces' ? 'active' : ''}`} aria-current={activeSection === 'spaces' ? 'location' : undefined} href="#spaces" onClick={() => setActiveSection('spaces')}><Icon name="grid"/>Find a space</a>
        <a className={`nav-link ${activeSection === 'my-bookings' ? 'active' : ''}`} aria-current={activeSection === 'my-bookings' ? 'location' : undefined} href="#my-bookings" onClick={() => setActiveSection('my-bookings')}><Icon name="calendar"/>My bookings</a>
      </nav>
      <div className="sidebar-bottom">
        <div className="library-card"><div className="library-line"/><strong>Make room<br/>for good work.</strong><span>Find your next quiet corner.</span><div className="library-illustration"><span/><i/><b/></div></div>
        <div className="sidebar-demo"><span className="demo-dot"/>Demo prototype</div>
      </div>
    </aside>

    <main className="main-content" id="top">
      <header className="topbar"><div className="mobile-brand"><span className="brand-mark"><Icon name="book" size={18}/></span>Study<span>Slot</span></div><div className="topbar-note">UNIVERSITY LIBRARY <span>·</span> SPACE RESERVATIONS</div><div className="user-chip"><div className="avatar">AM</div><div><strong>Alex Morgan</strong><span>Student</span></div><span className="user-chevron">⌄</span></div></header>
      <div className="content-wrap">
        <section className="welcome-row"><div><div className="eyebrow"><span className="eyebrow-line"/>A LITTLE SPACE TO THINK</div><h1>Find your <em>focus.</em></h1><p>Good work starts with the right place. Pick a seat, settle in, and make this hour yours.</p></div><div className="welcome-note"><span className="note-rule"/><span>YOUR LIBRARY,<br/><b>YOUR PACE.</b></span></div></section>

        <section className="feature-banner"><div className="feature-copy"><span className="feature-kicker">A CALMER WAY TO STUDY</span><h2>Your next good idea<br/>needs a place to land.</h2><p>From a quiet corner for one to a room for the whole team.</p><a href="#spaces" className="feature-link">Explore library spaces <Icon name="arrow" size={17}/></a></div><div className="banner-scene" aria-hidden="true"><div className="banner-sun"/><div className="banner-window"><i/><i/><i/><i/></div><div className="banner-shelf"><span/><span/><span/></div><div className="banner-table"/><div className="banner-table-leg"/><div className="banner-chair"><i/><b/></div><div className="banner-plant"><i/><b/><em/></div><div className="banner-lamp"><i/><b/></div></div><span className="banner-stamp">A PLACE<br/>TO BEGIN</span></section>

        <section className="demo-clock" aria-label="Demo time controls"><div className="clock-reading"><span className="clock-icon"><Icon name="clock" size={17}/></span><div><span>DEMO TIME <i/></span><strong>Sample day · {formatTime(now)}</strong></div></div><div className="clock-actions"><button onClick={advanceDemoTime}>+10 min</button><button onClick={resetDemo}>Reset demo</button></div></section>

        <section className="spaces-section" id="spaces">
          <div className="selected-library-banner"><div><span className="section-kicker">YOU’RE EXPLORING</span><h2>{selectedLibrary.name}</h2><span className="selected-library-location"><Icon name="pin" size={15}/>{selectedLibrary.location}</span></div><button className="change-library-button" onClick={changeLibrary}>Change library <Icon name="arrow" size={16}/></button></div>
          <div className="spaces-heading"><div><span className="section-kicker">MAKE YOURSELF AT HOME</span><h2>Spaces to settle into</h2></div><span className="result-count">{visibleSpaces.length} SPACES</span></div>
          <div className="filter-row"><div className="filter-tabs" role="tablist" aria-label="Filter spaces">{['All spaces', 'Desks', 'Group rooms'].map((item) => <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'filter active' : 'filter'} onClick={() => setFilter(item)}>{item}</button>)}</div><label className="search-box"><Icon name="search" size={18}/><input aria-label="Search spaces" placeholder="Search by name or location" value={query} onChange={(event) => setQuery(event.target.value)}/>{query && <button aria-label="Clear search" onClick={() => setQuery('')}>×</button>}</label></div>
          <div className="space-grid">{visibleSpaces.map((space) => {
            const reserved = isSpaceReserved(space);
            return <SpaceCard key={space.id} space={space} occupancy={reserved ? 'Reserved' : 'Available'} onBook={setSelectedSpace}/>;
          })}</div>
          {!visibleSpaces.length && <div className="no-results"><strong>No spaces found</strong><span>Try another name, location, or filter.</span><button onClick={() => { setFilter('All spaces'); setQuery(''); }}>Clear filters</button></div>}
        </section>

        <BookingList bookings={bookings} spaces={spaces} libraries={libraries} now={now} getStatus={getStatus} getCheckinHint={getCheckinHint} onCancel={cancelBooking} onCheckIn={doCheckIn}/>
        <footer className="page-footer"><span>StudySlot <i>·</i> Library space concept</span><span>Sample data for presentation · No real reservations</span></footer>
      </div>
    </main>
    <nav className="mobile-nav" aria-label="Mobile navigation"><a className={activeSection === 'spaces' ? 'active' : ''} aria-current={activeSection === 'spaces' ? 'location' : undefined} href="#spaces" onClick={() => setActiveSection('spaces')}><Icon name="grid" size={20}/><span>Explore</span></a><a className={activeSection === 'my-bookings' ? 'active' : ''} aria-current={activeSection === 'my-bookings' ? 'location' : undefined} href="#my-bookings" onClick={() => setActiveSection('my-bookings')}><Icon name="calendar" size={20}/><span>My bookings</span></a></nav>
    <BookingModal space={selectedSpace} now={now} bookings={bookings} onClose={() => setSelectedSpace(null)} onConfirm={confirmBooking} getStatus={getStatus}/>
    <CheckInModal booking={checkInBooking} space={spaces.find((item) => item.id === checkInBooking?.spaceId)} onClose={() => setCheckInBooking(null)}/>
    {toast && <div role="status" className="toast"><span className="toast-check">✓</span>{toast}</div>}
  </div>;
}
