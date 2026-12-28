import React from 'react';
import Icon from './Icons.jsx';
import { formatTime } from '../data/spaces.js';

export default function CheckInModal({ booking, space, onClose }) {
  if (!booking) return null;
  return <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
    <section className="modal checkin-modal" role="dialog" aria-modal="true" aria-labelledby="checkin-title">
      <button className="icon-button modal-close" aria-label="Close" onClick={onClose}><Icon name="close"/></button>
      <div className="modal-kicker">DEMO CHECK-IN</div><h2 id="checkin-title">You’re all set, Alex.</h2>
      <p className="modal-location">{space?.name} <span>·</span> {formatTime(booking.start)}–{formatTime(booking.end)}</p>
      <div className="qr-demo" aria-label="Decorative sample QR graphic"><div className="qr-code"><i/><b/><em/><span/><strong/></div><span>DEMO QR</span></div>
      <div className="rule-notice checkin-note">This sample QR is decorative. No camera, scan, or real check-in verification is used.</div>
      <button className="primary-button modal-submit" onClick={onClose}>Done</button>
    </section>
  </div>;
}
