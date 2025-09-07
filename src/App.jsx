import React, { useState, useEffect, useRef } from 'react';

// --- Helper Hook for On-Scroll Animations ---
const useOnScreen = (options) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        // We can unobserve after the animation triggers to save resources.
        observer.unobserve(entry.target);
      }
    }, options);

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      // Clean up the observer when the component unmounts.
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [ref, options]);

  return [ref, isVisible];
};


// --- Main App Component ---
const App = () => {
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
  }, []);

  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <HeroSection />
        <MissionSection />
        <InitiativesSection />
        <ImpactSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};


// --- 1. Header Component ---
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-light bg-white sticky-top ${isScrolled ? 'shadow-sm' : ''} animate-header-down`}
    >
      <div className="container">
        <a
          className="navbar-brand fw-bold"
          href="#"
          onClick={() => scrollToSection('home')}
          style={{ color: '#1E40AF' }}
        >
          Anshumat Foundation
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-controls="navbarNav"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isMenuOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            {["Home", "About", "Initiatives", "Contact"].map((item) => (
              <li className="nav-item" key={item}>
                <a
                  className="nav-link"
                  href={`#${item.toLowerCase()}`}
                  onClick={() => scrollToSection(item.toLowerCase())}
                >
                  {item}
                </a>
              </li>
            ))}
            <li className="nav-item ms-lg-3 mt-2 mt-lg-0">
              <a
                className="btn fw-bold donate-btn"
                href="#donate"
              >
                Donate
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};


// --- 2. Hero Section Component ---
const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="vh-100 d-flex align-items-center position-relative text-white"
      style={{
        background: `linear-gradient(rgba(30, 64, 175, 0.75), rgba(30, 64, 175, 0.75)), url('https://placehold.co/1920x1080/1E40AF/FFFFFF?text=Mentorship+Session') center/cover no-repeat`
      }}
    >
      <div className="container">
        <div
          className="row justify-content-center text-center animate-fade-in-up"
        >
          <div className="col-lg-10">
            <h1 className="display-3 fw-bolder mb-4" style={{ animationDelay: '0.2s' }}>Empowering Futures Through Knowledge and Mentorship</h1>
            <p className="lead fs-4 mb-5" style={{ animationDelay: '0.4s' }}>
              We are a non-profit organization dedicated to fostering growth, building skills, and creating career pathways for individuals.
            </p>
            <button
              className="btn btn-lg px-5 py-3 fw-bold get-involved-btn"
              onClick={scrollToContact}
              style={{ animationDelay: '0.6s' }}
            >
              Get Involved
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 3. About Us / Mission Section Component ---
const MissionSection = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2 });

  return (
    <section id="about" className="py-5 bg-light" ref={ref}>
      <div className="container py-md-5">
        <div className="row align-items-center">
          <div className={`col-lg-6 mb-4 mb-lg-0 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <h2 className="display-5 fw-bold mb-4" style={{ color: '#1E40AF' }}>Our Mission</h2>
            <p className="lead mb-4">
              Anshumat Foundation is committed to creating a world where every individual has access to the knowledge, mentorship, and resources needed to build a successful career and lead a fulfilling life.
            </p>
            <p className="text-muted">
              We believe in the transformative power of education and guidance. Through our programs, we aim to bridge the gap between ambition and achievement.
            </p>
          </div>
          <div className={`col-lg-6 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <div className="image-container-animated">
              <img
                src="https://placehold.co/600x400/e0e7ff/1E40AF?text=Our+Team"
                alt="Our Mission"
                className="img-fluid rounded shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


// --- 4. Initiatives Section Component ---
const InitiativesSection = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  const initiatives = [
    {
      icon: (<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#1E40AF" className="bi bi-people-fill" viewBox="0 0 16 16"><path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" /><path fillRule="evenodd" d="M5.216 14A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216z" /><path d="M4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg>),
      title: "Mentorship Programs",
      description: "One-on-one guidance from industry professionals to help individuals navigate career choices and develop essential skills."
    },
    {
      icon: (<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#1E40AF" className="bi bi-briefcase-fill" viewBox="0 0 16 16"><path d="M6.5 1A1.5 1.5 0 0 0 5 2.5V3H1.5A1.5 1.5 0 0 0 0 4.5v1.384l7.614 2.03a1.5 1.5 0 0 0 .772 0L16 5.884V4.5A1.5 1.5 0 0 0 14.5 3H11v-.5A1.5 1.5 0 0 0 9.5 1h-3zm0 1h3a.5.5 0 0 1 .5.5V3H6v-.5a.5.5 0 0 1 .5-.5z" /><path d="M0 12.5A1.5 1.5 0 0 0 1.5 14h13a1.5 1.5 0 0 0 1.5-1.5V6.85L8.129 8.947a.5.5 0 0 1-.258 0L0 6.85v5.65z" /></svg>),
      title: "Career Development",
      description: "Hands-on workshops and training sessions focused on developing in-demand skills for today's competitive job market."
    },
    {
      icon: (<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="#1E40AF" className="bi bi-book-half" viewBox="0 0 16 16"> <path d="M8.5 2.687c.654-.689 1.782-.886 3.112-.752 1.234.124 2.503.523 3.388.893v9.923c-.918-.35-2.107-.692-3.287-.81-1.094-.111-2.278-.039-3.213.492V2.687zM8 1.783C7.015.936 5.587.81 4.287.94c-1.514.153-3.042.672-3.994 1.105A.5.5 0 0 0 0 2.5v11a.5.5 0 0 0 .707.455c.882-.4 2.303-.881 3.68-1.02 1.409-.142 2.59.087 3.223.877a.5.5 0 0 0 .78 0c.633-.79 1.814-1.019 3.222-.877 1.378.139 2.8.62 3.681 1.02A.5.5 0 0 0 16 13.5v-11a.5.5 0 0 0-.293-.455c-.952-.433-2.48-.952-3.994-1.105C10.413.809 8.985.936 8 1.783z" /></svg>),
      title: "Knowledge Sharing",
      description: "Access to a curated library of resources, articles, and expert talks to foster continuous learning and growth."
    }
  ];

  return (
    <section id="initiatives" className="py-5" ref={ref}>
      <div className="container py-md-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold" style={{ color: '#1E40AF' }}>What We Do</h2>
          <p className="lead text-muted">Our initiatives are designed to create lasting impact.</p>
        </div>
        <div className="row">
          {initiatives.map((item, index) => (
            <div
              key={index}
              className={`col-lg-4 col-md-6 mb-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="card h-100 shadow-sm border-0 initiative-card text-center">
                <div className="card-body p-4 p-lg-5">
                  <div className="mb-4">{item.icon}</div>
                  <h3 className="card-title h5 fw-bold mb-3">{item.title}</h3>
                  <p className="card-text text-muted">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// --- 5. Impact Section Component ---
const AnimatedCounter = ({ target }) => {
  const [count, setCount] = useState(0);
  const [ref, isVisible] = useOnScreen({ threshold: 0.5 });

  useEffect(() => {
    if (isVisible) {
      let start = 0;
      const end = parseInt(target);
      if (start === end) return;
      const duration = 2000;
      const incrementTime = Math.max(1, duration / end);

      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start >= end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isVisible, target]);

  return <span ref={ref}>{count}+</span>;
};

const ImpactSection = () => {
  return (
    <section id="impact" className="py-5 bg-light">
      <div className="container py-md-5">
        <div className="row text-center">
          <div className="col-md-4 mb-4 mb-md-0">
            <h2 className="display-3 fw-bold" style={{ color: '#1E40AF' }}>
              <AnimatedCounter target={500} />
            </h2>
            <p className="lead text-muted">Lives Touched</p>
          </div>
          <div className="col-md-4 mb-4 mb-md-0">
            <h2 className="display-3 fw-bold" style={{ color: '#1E40AF' }}>
              <AnimatedCounter target={150} />
            </h2>
            <p className="lead text-muted">Mentors</p>
          </div>
          <div className="col-md-4">
            <h2 className="display-3 fw-bold" style={{ color: '#1E40AF' }}>
              <AnimatedCounter target={50} />
            </h2>
            <p className="lead text-muted">Workshops Conducted</p>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- 6. Testimonials / Success Stories Section ---
const TestimonialsSection = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.1 });
  const testimonials = [
    {
      quote: "The mentorship I received was life-changing. It gave me the confidence to pursue my dream career in tech.",
      name: "Priya Sharma",
      title: "Software Engineer",
      image: "https://placehold.co/100x100/FACC15/1E40AF?text=PS"
    },
    {
      quote: "Thanks to the career development workshop, I landed a job that I'm truly passionate about. I couldn't be more grateful.",
      name: "Rahul Kumar",
      title: "Marketing Manager",
      image: "https://placehold.co/100x100/FACC15/1E40AF?text=RK"
    }
  ];

  return (
    <section id="testimonials" className="py-5" ref={ref}>
      <div className="container py-md-5">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold" style={{ color: '#1E40AF' }}>Success Stories</h2>
          <p className="lead text-muted">Hear from the individuals we've empowered.</p>
        </div>
        <div className="row">
          {testimonials.map((testimonial, index) => (
            <div key={index} className={`col-md-6 mb-4 ${isVisible ? 'animate-fade-in-up' : 'opacity-0'}`} style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="card h-100 border-0 shadow-sm testimonial-card">
                <div className="card-body p-4 d-flex align-items-center">
                  <img src={testimonial.image} alt={testimonial.name} className="rounded-circle me-4" style={{ width: '80px', height: '80px' }} />
                  <div>
                    <p className="fst-italic">"{testimonial.quote}"</p>
                    <footer className="blockquote-footer mt-2">
                      <strong>{testimonial.name}</strong>, {testimonial.title}
                    </footer>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// --- 7. Contact & Registration Section ---
const ContactSection = () => {
  const [ref, isVisible] = useOnScreen({ threshold: 0.2 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-5 bg-light" ref={ref}>
      <div className="container py-md-5">
        <div className="row">
          <div className={`col-lg-6 mb-5 mb-lg-0 ${isVisible ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <h2 className="display-5 fw-bold mb-4" style={{ color: '#1E40AF' }}>Get In Touch</h2>
            {isSubmitted && (
              <div className="alert alert-success" role="alert">
                Thank you for your message! We will get back to you soon.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">Full Name</label>
                <input type="text" className="form-control form-control-lg" id="name" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Email address</label>
                <input type="email" className="form-control form-control-lg" id="email" name="email" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="mb-4">
                <label htmlFor="message" className="form-label">Message</label>
                <textarea className="form-control form-control-lg" id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary btn-lg px-5 py-3" style={{ backgroundColor: '#1E40AF', border: 'none' }}>
                Submit
              </button>
            </form>
          </div>
          <div className={`col-lg-6 ${isVisible ? 'animate-slide-in-right' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="ps-lg-5">
              <h3 className="h4 fw-bold mb-4">Join Us</h3>
              <p className="text-muted mb-4">
                We're always looking for volunteers, mentors, and partners who share our vision. Together, we can create meaningful change.
              </p>
              <div className="mb-4">
                <h4 className="h5 fw-bold">Contact Information</h4>
                <p className="mb-1 text-muted">info@anshumat.org</p>
                <p className="mb-1 text-muted">+1 (555) 123-4567</p>
              </div>
              <div>
                <h4 className="h5 fw-bold mb-3">Follow Us</h4>
                {/* Social Media Icons would go here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};


// --- 8. Footer Component ---
const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#111827', color: '#9ca3af' }}>
      <div className="container py-5">
        <div className="row">
          <div className="col-lg-4 col-md-6 mb-4 mb-lg-0">
            <h5 className="fw-bold text-white mb-3">Anshumat Foundation</h5>
            <p className="small">Empowering futures through knowledge, mentorship, and career development.</p>
          </div>
          <div className="col-lg-2 col-md-6 mb-4 mb-lg-0">
            <h5 className="fw-bold text-white mb-3">Quick Links</h5>
            <ul className="list-unstyled">
              <li className="mb-2"><a href="#home" className="footer-link">Home</a></li>
              <li className="mb-2"><a href="#about" className="footer-link">About</a></li>
              <li className="mb-2"><a href="#initiatives" className="footer-link">Initiatives</a></li>
              <li><a href="#contact" className="footer-link">Contact</a></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6 mb-4 mb-lg-0">
            <h5 className="fw-bold text-white mb-3">Contact</h5>
            <ul className="list-unstyled">
              <li className="mb-2 small">123 Empowerment Ave, Hisar, Haryana</li>
              <li className="mb-2 small">info@anshumat.org</li>
              <li className="small">+1 (555) 123-4567</li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h5 className="fw-bold text-white mb-3">Newsletter</h5>
            <p className="small">Stay updated with our latest news and initiatives.</p>
            <div className="input-group">
              <input type="email" className="form-control" placeholder="Your email" />
              <button className="btn" type="button" style={{ backgroundColor: '#1E40AF', color: 'white' }}>Subscribe</button>
            </div>
          </div>
        </div>
        <hr className="my-4" style={{ borderColor: 'rgba(255,255,255,0.1)' }} />
        <div className="text-center">
          <p className="small mb-0">&copy; {new Date().getFullYear()} Anshumat Foundation. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};


// --- Embedded CSS for Animations & Theming ---
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap');

  .app-wrapper, body {
    overflow-x: hidden;
  }
  
  body {
    font-family: 'Inter', sans-serif;
    scroll-behavior: smooth;
  }
  
  .fw-bolder {
      font-weight: 900 !important;
  }

  .opacity-0 {
    opacity: 0;
  }
  
  .animate-header-down {
    animation: headerDown 0.5s ease-out forwards;
  }

  .animate-fade-in-up {
    animation: fadeInUp 1s ease-out forwards;
  }
  
  .animate-fade-in-up > * {
    animation: fadeInUpChild 1s ease-out forwards;
    opacity: 0;
  }

  .animate-slide-in-left {
    animation: slideInLeft 1s ease-out forwards;
  }

  .animate-slide-in-right {
    animation: slideInRight 1s ease-out forwards;
  }
  
  .image-container-animated {
      transition: transform 0.3s ease;
  }
  
  .image-container-animated:hover {
      transform: scale(1.05);
  }
  
  .initiative-card, .testimonial-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  .initiative-card:hover, .testimonial-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 1rem 1.5rem rgba(30, 64, 175, 0.1) !important;
  }

  .donate-btn {
      background-color: #FACC15;
      color: #1E40AF;
      transition: all 0.3s ease;
  }
  .donate-btn:hover {
      background-color: #fde047;
      color: #1E40AF;
      transform: scale(1.05);
      box-shadow: 0px 5px 15px rgba(250, 204, 21, 0.4);
  }

  .get-involved-btn {
      background-color: #FACC15;
      color: #1E40AF;
      border: none;
      transition: all 0.3s ease;
  }

  .get-involved-btn:hover {
      background-color: #fde047;
      transform: scale(1.05);
      box-shadow: 0px 10px 20px rgba(0,0,0,0.2);
  }

  .footer-link {
    color: #9ca3af;
    text-decoration: none;
    transition: color 0.2s ease;
  }

  .footer-link:hover {
    color: #ffffff;
  }

  .form-control:focus {
    border-color: #1E40AF;
    box-shadow: 0 0 0 0.25rem rgba(30, 64, 175, 0.25);
  }
  
  @keyframes headerDown {
    from { transform: translateY(-100%); }
    to { transform: translateY(0); }
  }

  @keyframes fadeInUp {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes fadeInUpChild {
    from { opacity: 0; transform: translateY(30px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes slideInLeft {
    from { opacity: 0; transform: translateX(-50px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes slideInRight {
    from { opacity: 0; transform: translateX(50px); }
    to { opacity: 1; transform: translateX(0); }
  }
`;

export default App;

