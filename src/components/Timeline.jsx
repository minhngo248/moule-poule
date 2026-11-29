import { useState } from 'react';
import { TIMELINE_EVENTS_PER_PAGE } from '../config';
import { timelineData } from '../data/timelineData';

const Timeline = () => {
  const [visibleCount, setVisibleCount] = useState(TIMELINE_EVENTS_PER_PAGE);
  const events = timelineData.flatMap(({ year, events: yearEvents }) =>
    yearEvents.map((event) => ({ ...event, year }))
  );
  const visibleEvents = events.slice(0, visibleCount);

  return (
    <section id="experience">
      <div className="container">
        <section id="news" className="white-bg padding-top-bottom">
          <div className="section-title">
            <h2>Dòng thời gian của Pun Mun</h2>
            <h6>Vìuuuuuuuu</h6>
          </div>
          <div className="container">
            <div className="timeline">
              {visibleEvents.map((event, index) => (
                <div key={`${event.year}-${event.date}-${event.title}`}>
                  {(index === 0 || event.year !== visibleEvents[index - 1].year) && (
                    <div className="date-title">
                      <span>{event.year}</span>
                    </div>
                  )}
                  <article className={`timeline-event ${index % 2 ? 'right' : ''}`}>
                    <div className="timeline-card">
                      <div className="date">
                        <p>{event.date}</p>
                      </div>
                      <h2>{event.title}</h2>
                      <p>{event.description}</p>
                    </div>
                    <span className="timeline-marker" aria-hidden="true" />
                  </article>
                </div>
              ))}
              {visibleCount < events.length && (
                <button
                  className="timeline-show-more"
                  type="button"
                  onClick={() => setVisibleCount((count) => count + TIMELINE_EVENTS_PER_PAGE)}
                >
                  Show more
                </button>
              )}
            </div>
          </div>
        </section>
      </div>
    </section>
  );
};

export default Timeline;
