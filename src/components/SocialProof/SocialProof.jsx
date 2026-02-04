import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faQuoteLeft, 
  faStar, 
  faUsers, 
  faAward,
  faShieldAlt
} from '@fortawesome/free-solid-svg-icons';
import './SocialProof.css';

const SocialProof = () => {
  const testimonials = [
    {
      name: "Sarah",
      role: "Graphic Designer",
      rating: 5,
      text: "Aroma yang bikin aku selalu rindu pulang. Lembut, hangat, dan nyaman banget. Banyak yang nanya parfum apa ini karena kasih aura kayak orang yang selalu calm and collected. Ini benar-benar 'me in a bottle'. Sudah beli botol kedua!",
    },
    {
      name: "Bunga",
      role: "Mahasiswi aktif",
      rating: 5,
      text: "Setiap pakai Sun Shy, mood langsung naik! Aromanya segar dan ceria persis seperti janjinya. Tahan lumayan lama buat parfum dengan kesegaran citrusy. Cocok banget buat kuliah atau meetup karena kesannya friendly dan approachable. Favorite go-to!",
    },
    {
      name: "Amanda",
      role: "Senior Marketing Executive",
      rating: 5,
      text: "Ini parfum untuk hari-hari ketika aku butuh merasa powerful tapi tetap feminine. Aromanya sophisticated, manisnya nggak bikin enek, malah elegant dan memorable. Beberapa klien langsung komentar, 'Wangi kamu khas banget ya'. Honey Talk is my secret weapon for important meetings.",
    },
  ];

  const stats = [
    {
      icon: faUsers,
      number: "5000+",
      label: "Wanita percaya SunLune Parfumes"
    },
    {
      icon: faStar,
      number: "4.9/5",
      label: "Rating Kepuasan"
    },
    {
      icon: faAward,
      number: "3 Tahun",
      label: "Pengalaman Terpercaya"
    },
    {
      icon: faShieldAlt,
      number: "100%",
      label: "Garansi Kualitas"
    }
  ];

  return (
    <section className="social-proof section">
      <div className="container">
        <div className="social-proof-header text-center mb-8">
          <h2>
            Dengarkan Kisah Mereka yang Telah Menemukan Aromanya Jangan hanya
            percaya kata kami.
          </h2>
          <p className="section-subtitle">
            Ini pengalaman nyata dari wanita-wanita yang telah menjadikan SunLune Parfumes
            sebagai bagian dari identitas mereka.
          </p>
        </div>

        <div className="stats-grid mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon">
                <FontAwesomeIcon icon={stat.icon} />
              </div>
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-header">
                <FontAwesomeIcon icon={faQuoteLeft} className="quote-icon" />
                <div className="rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="star" />
                  ))}
                </div>
              </div>

              <p className="testimonial-text">"{testimonial.text}"</p>

              <div className="testimonial-author">
                <div className="author-avatar">
                  {testimonial.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="trust-badges">
          <div className="trust-badge">
            <FontAwesomeIcon icon={faShieldAlt} className="trust-icon" />
            <div className="trust-text">
              <strong>Teruji Dermatologi</strong>
              <span>Aman untuk semua jenis kulit</span>
            </div>
          </div>
          <div className="trust-badge">
            <FontAwesomeIcon icon={faAward} className="trust-icon" />
            <div className="trust-text">
              <strong>Premium Quality</strong>
              <span>Bahan import berkualitas tinggi</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;