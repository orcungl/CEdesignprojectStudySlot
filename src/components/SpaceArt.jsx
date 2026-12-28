import React from 'react';

export default function SpaceArt({ kind, reserved = false }) {
  return <div className={`space-art art-${kind} ${reserved ? 'space-art-reserved' : ''}`} aria-hidden="true">
    <div className="art-window"><span/><span/><span/><span/></div>
    {kind === 'desk' ? <>
      <div className="art-desk-top"/><div className="art-desk-leg left"/><div className="art-desk-leg right"/>
      <div className="art-book"/><div className="art-lamp"><i/><b/></div>
      <div className="art-chair"><i/><b/></div>
    </> : <>
      <div className="art-table"/><div className="art-centerline"/>
      <div className="art-seat seat-a"/><div className="art-seat seat-b"/><div className="art-seat seat-c"/><div className="art-seat seat-d"/>
      {kind === 'studio' && <><div className="art-seat seat-e"/><div className="art-seat seat-f"/></>}
      <div className="art-board"><span/></div>
    </>}
    <div className="art-plant"><i/><b/><em/></div>
  </div>;
}
