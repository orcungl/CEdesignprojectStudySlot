import React, { useState } from 'react';
import Icon from './Icons.jsx';
import { demoSlots, formatTime } from '../data/spaces.js';

export default function BookingModal({ space, now, bookings, onClose, onConfirm, getStatus }) {
  const [selected, setSelected] = useState(null);
  if (!space) return null;
  const activeBooking = bookings.find((booking) => ['Active', 'Checked in'].includes(getStatus(booking)));
  const viable = demoSlots.filter((slot) => slot.end > now);
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
      <button className="icon-button modal-close" aria-label="Close" onClick={onClose}><Icon name="close"/></button>
      <div className="modal-kicker">RESERVE A SPACE</div><h2 id="booking-title">{space.name}</h2>
      <p className="modal-location">{space.section} <span>·</span> {space.capacity} {space.capacity === 1 ? 'seat' : 'seats'}</p>
      {activeBooking ? <div className="rule-notice"><strong>You already have an active booking.</strong><br/>Only one Active or Checked-in booking is allowed at a time. Finish or cancel it before booking another space.</div> : <>
        <div className="slot-heading"><div><strong>Choose a time</strong><small>Each booking is a 60-minute demo slot</small></div><span className="date-pill">TODAY · DEMO</span></div>
        <div className="slot-list">{viable.map((slot) => {
          const demoOccupied = space.demoReservedInterval && slot.start < space.demoReservedInterval.end && slot.end > space.demoReservedInterval.start;
          const occupied = demoOccupied || bookings.some((b) => b.libraryId === space.libraryId && b.spaceId === space.id && b.start < slot.end && b.end > slot.start && ['Active', 'Checked in'].includes(getStatus(b)));
          return <button key={slot.start} className={`slot-option ${selected === slot.start ? 'selected' : ''}`} disabled={occupied} title={occupied ? 'This time is already reserved.' : undefined} onClick={() => setSelected(slot.start)}>
            <span className="slot-radio"/><strong>{formatTime(slot.start)} – {formatTime(slot.end)}</strong><span>{occupied ? 'Reserved' : '60 min'}</span>
          </button>;
        })}</div>
        {!viable.length && <p className="empty-slots">All demo slots have ended for today.</p>}
        <button className="primary-button modal-submit" disabled={selected === null} onClick={() => onConfirm(space, selected)}>Confirm booking <Icon name="arrow" size={17}/></button>
      </>}
      <p className="modal-footnote">Demo reservation · No account or server is connected</p>
    </section>
  </div>;
}
