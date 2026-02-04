import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSprayCan } from '@fortawesome/free-solid-svg-icons';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h2>
              Karimamu, Aromanya. Temukan Signature Scent yang Bercerita Tentang
              Dirimu.
            </h2>
            <p className="hero-description">
              Setiap botol adalah esensi dari karakter unik wanita modern. Pilih
              aroma yang selaras dengan jiwa dan energimu, untuk menemani setiap
              momen dengan percaya diri.
            </p>
            <div className="hero-cta">
              <a href="#products" className="btn btn-primary btn-large">
                <FontAwesomeIcon icon={faSprayCan} className="btn-icon" />
                Jelajahi Koleksi
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <img
              style={{ width: "80%" }}
              src="https://ik.imagekit.io/exa98ydtg/Gemini_Generated_Image_qi4gb9qi4gb9qi4g.png"
              alt=""
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;