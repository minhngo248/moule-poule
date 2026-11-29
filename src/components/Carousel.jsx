import { useEffect } from 'react';
import { carouselSlides } from '../data/imageData';

const Carousel = () => {
  useEffect(() => {
    // Initialize Bootstrap carousel
    const carousel = document.querySelector('.carousel');
    if (carousel && window.bootstrap) {
      new window.bootstrap.Carousel(carousel);
    }
  }, []);

  return (
    <div id="carousel" className="carousel slide carousel-fade" data-ride="carousel">
      <ol className="carousel-indicators">
        {carouselSlides.map((_, index) => (
          <li
            key={index}
            data-target="#carousel"
            data-slide-to={index}
            className={index === 0 ? 'active' : ''}
          />
        ))}
      </ol>
      <div className="carousel-inner">
        {carouselSlides.map((slide, index) => (
          <div key={index} className={`item ${index === 0 ? 'active' : ''}`}>
            <div className="caption zoomIn wow animated">
              <h2>
                {slide.title}
                <br />
                <strong>{slide.subtitle}</strong>
              </h2>
            </div>
            <img
              className=""
              src={slide.image}
              alt=""
              style={{ width: '100%', height: 'auto', margin: 0, padding: 0 }}
            />
          </div>
        ))}
      </div>
      <a className="carousel-control left" href="#carousel" data-slide="prev">
        &lsaquo;
      </a>
      <a className="carousel-control right" href="#carousel" data-slide="next">
        &rsaquo;
      </a>
    </div>
  );
};

export default Carousel;
