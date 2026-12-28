import React from 'react';
import Icon from './Icons.jsx';
import SpaceArt from './SpaceArt.jsx';

export default function SpaceCard({ space, occupancy, onBook }) {
  const full = occupancy === 'Reserved';
  return <article className={`space-card ${full ? 'is-reserved' : ''}`}>
    <div className="card-visual"><SpaceArt kind={space.art} reserved={full}/><span className={`availability ${full ? 'reserved' : ''}`}><i/>{occupancy}</span></div>
    <div className="card-content">
      <div className="card-eyebrow">{space.type}<span>·</span>{space.detail}</div>
      <h3>{space.name}</h3>
      <div className="card-meta"><span><Icon name="pin" size={16}/>{space.section}</span><span><Icon name="users" size={16}/>{space.capacity} {space.capacity === 1 ? 'seat' : 'seats'}</span></div>
      <button className="card-action" onClick={() => onBook(space)} disabled={full} title={full ? 'This space is already reserved right now.' : undefined}>{full ? 'Currently reserved' : 'View availability'} {!full && <Icon name="arrow" size={17}/>}</button>
    </div>
  </article>;
}
