import React from 'react';
import Icon from './Icons.jsx';

export default function LibraryChooser({ libraries, onChoose }) {
  return <main className="library-chooser-page">
    <header className="chooser-header">
      <a className="brand" href="#top" aria-label="StudySlot home"><span className="brand-mark"><Icon name="book" size={21}/></span><span>Study<span>Slot</span></span></a>
      <span className="sample-locations-label"><i/>SAMPLE LIBRARY LOCATIONS</span>
    </header>
    <section className="chooser-content" id="top">
      <div className="chooser-intro"><span className="eyebrow"><span className="eyebrow-line"/>START WITH A PLACE</span><h1>Where will you <em>settle in?</em></h1><p>Choose a library to explore its desks and group rooms. You can switch locations any time.</p></div>
      <div className="chooser-heading"><div><span className="section-kicker">THREE PLACES TO BEGIN</span><h2>Choose your library</h2></div><span className="demo-locations-tag">DEMO LOCATIONS</span></div>
      <div className="library-choice-grid">{libraries.map((library) => <article className="library-choice-card" key={library.id}>
        <div className={`library-choice-art library-art-${library.art}`} aria-hidden="true">
          <div className="choice-window"><i/><i/><i/><i/></div>
          <div className="choice-shelf"><i/><i/><i/></div>
          <div className="choice-desk"/><div className="choice-desk-leg"/>
          <div className="choice-chair"><i/><b/></div><div className="choice-plant"><i/><b/><em/></div>
        </div>
        <div className="library-choice-copy"><span className="choice-kicker">SAMPLE CAMPUS LIBRARY</span><h3>{library.name}</h3><div className="choice-location"><Icon name="pin" size={15}/>{library.location}</div><p>{library.description}</p><div className="choice-counts"><span><b>{library.desks}</b> desks</span><i>·</i><span><b>{library.rooms}</b> group rooms</span></div><button className="choose-library-button" onClick={() => onChoose(library)}>Explore this library <Icon name="arrow" size={17}/></button></div>
      </article>)}</div>
      <p className="chooser-footer">StudySlot <i>·</i> Sample locations and spaces for a presentation prototype</p>
    </section>
  </main>;
}
