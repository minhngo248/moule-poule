import { aboutImages } from '../data/imageData';

const AboutUs = () => {
  return (
    <section id="aboutUs">
      <div className="about-us clearfix">
        <div className="about-us-block first-block">
          <div className="top-block">
            <div className="name">
              <h2>Pun</h2>
              <h3>Gần 18 tủi</h3>
            </div>
            <div className="photo">
              <img
                src={aboutImages.pun}
                alt=""
              />
            </div>
          </div>
          <div className="bottom-block">
            <p>Mặt tròn, rất hư hihi</p>
          </div>
        </div>

        <div className="heart">
          <img src={aboutImages.heart} alt="" />
        </div>

        <div className="about-us-block second-block">
          <div className="top-block">
            <div className="name">
              <h2>Mun</h2>
              <h3>17 tủi</h3>
            </div>
            <div className="photo">
              <img
                src={aboutImages.mun}
                alt=""
              />
            </div>
          </div>
          <div className="bottom-block">
            <p>Mặt dài, rất là ngoannn</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
