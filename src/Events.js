import React from 'react';

const Events = () => {
  const eventList = [
    { id: 1, name: 'Battle of the Bands', description: 'Witness the ultimate musical showdown as bands from across the country compete for the top prize.' },
    { id: 2, name: 'Tech-A-Thon', description: 'A 24-hour hackathon where innovators and problem-solvers come together to build the future.' },
    { id: 3, name: 'Dance Showcase', description: 'From classical to contemporary, a stunning display of talent and passion from the best dance crews.' },
  ];

  return (
    <section className="events">
      <h2>Key Events</h2>
      <div className="event-list">
        {eventList.map(event => (
          <div key={event.id} className="event-card">
            <h3>{event.name}</h3>
            <p>{event.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Events;
