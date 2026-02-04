import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faGem, 
  faHeart, 
  faCrown, 
  faShieldAlt 
} from '@fortawesome/free-solid-svg-icons';
import './Why.css';

const Why = () => {
  const features = [
    {
      icon: faGem,
      title: "Kualitas Premium",
      description:
        "Dengan perpaduan head, heart, dan base notes yang dipilih khusus, aroma SunLune berkembang seiring waktu, menceritakan kisah yang berbeda dari pagi hingga malam pada kulitmu.",
    },
    {
      icon: faHeart,
      title: "Aroma Berkarakter",
      description:
        "Kami percaya wewangian adalah perpanjangan kepribadian. Setiap varian SunLune diciptakan dengan filosofi untuk mencerminkan karakter unik wanita modern, bukan sekadar tren sesaat.",
    },
    {
      icon: faCrown,
      title: "Eksklusivitas",
      description:
        "Ketika aromamu selaras dengan jiwamu, kepercayaan diri itu akan bersinar.",
    },
    {
      icon: faShieldAlt,
      title: "Aman & Berkualitas",
      description:
        "Diformulasi untuk memiliki silage yang tepat—cukup terasa untuk meninggalkan kesan, namun tidak berlebihan. Cocok untuk menemani aktivitas sehari-hari hingga momen spesial.",
    },
  ];

  return (
    <section className="why section">
      <div className="container">
        <div className="why-header text-center mb-8">
          <h2>Mengapa Memilih SunLune Parfumes?</h2>
          <p className="section-subtitle">
            Setiap aroma kami dirancang dengan bahan pilihan untuk menciptakan
            sensasi yang berbeda. Rasakan kehangatan yang memeluk, kesegaran
            yang menyemangati, atau pesona yang mengikat perhatian.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">
                <FontAwesomeIcon icon={feature.icon} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="why-cta text-center">
          <p className="cta-text">
            Rasakan kehangatan yang memeluk, kesegaran yang menyemangati, atau
            pesona yang mengikat perhatian.
          </p>
          <a href="#products" className="btn btn-secondary">
            Lihat Koleksi Kami
          </a>
        </div>
      </div>
    </section>
  );
};

export default Why;