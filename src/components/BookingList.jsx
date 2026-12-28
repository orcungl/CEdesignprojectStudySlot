import React from 'react';
import Icon from './Icons.jsx';
import { formatTime } from '../data/spaces.js';

function BookingItem({ booking, spaces, libraries, now, getStatus, getCheckinHint, onCancel, onCheckIn }) {
  const space = spaces.find((item) => item.id === booking.spaceId);
  const library = libraries.find((item) => item.id === (booking.libraryId || space?.libraryId));
  const status = getStatus(booking);
  const canCancel = status === 'Active' && now < booking.start;
  const canCheckIn = status === 'Active' && now >= Math.max(booking.start, booking.createdAt) && now <= Math.min(booking.start + 10, booking.end);

  return <article className="booking-row" key={booking.id}>
    <div className="booking-day"><b>{formatTime(booking.start)}</b><small>60 min</small></div>
    <div className="booking-info">
      <strong>{booking.spaceName || space?.name || 'Study space'}</strong>
      <span className="booking-library-name">{booking.libraryName || library?.name || 'Library'}</span>
      <span>{space?.section}</span>
      <span className={`state-label state-${status.toLowerCase().replace(' ', '-')}`}>{status}</span>
    </div>
    <div className="booking-actions">
      {status === 'Active' && <>
        <button className="checkin-button" onClick={() => onCheckIn(booking)} disabled={!canCheckIn} title={getCheckinHint(booking)}>{canCheckIn ? 'Check in' : getCheckinHint(booking)}</button>
        {canCancel && <button className="cancel-button" onClick={() => onCancel(booking)}>Cancel</button>}
      </>}
      {status === 'Checked in' && <span className="checked-copy">Checked in</span>}
    </div>
  </article>;
}

function BookingGroup({ title, bookings, ...itemProps }) {
  if (!bookings.length) return null;
  return <section className="booking-history-group" aria-label={title}>
    <div className="booking-history-heading"><h3>{title}</h3><span>{bookings.length}</span></div>
    <div className="booking-list">{bookings.map((booking) => <BookingItem key={booking.id} booking={booking} {...itemProps}/>)}</div>
  </section>;
}

export default function BookingList({ bookings, spaces, libraries, now, getStatus, getCheckinHint, onCancel, onCheckIn }) {
  const upcoming = bookings.filter((booking) => ['Active', 'Checked in'].includes(getStatus(booking)));
  const cancelled = bookings.filter((booking) => getStatus(booking) === 'Cancelled').slice(-4).reverse();
  const past = bookings.filter((booking) => ['No-show', 'Completed'].includes(getStatus(booking))).slice(-4).reverse();
  const itemProps = { spaces, libraries, now, getStatus, getCheckinHint, onCancel, onCheckIn };

  return <section className="bookings-panel" id="my-bookings">
    <div className="section-title-row"><div><span className="section-kicker">YOUR PLAN</span><h2>My bookings</h2></div><span className="booking-count">{upcoming.length} upcoming</span></div>
    {upcoming.length ? <div className="booking-list">{upcoming.map((booking) => <BookingItem key={booking.id} booking={booking} {...itemProps}/>)}</div> : <div className="empty-bookings"><div className="empty-icon"><Icon name="calendar" size={20}/></div><div><strong>No upcoming bookings</strong><span>Choose a space to plan your next focused hour.</span></div></div>}
    <div className="booking-history-grid">
      <BookingGroup title="Cancelled bookings" bookings={cancelled} {...itemProps}/>
      <BookingGroup title="Past bookings" bookings={past} {...itemProps}/>
    </div>
  </section>;
}
