import React, { useState } from 'react';
import { BookOpen, GraduationCap, Users, Trophy, ChevronRight, Phone, Mail, Send, Award, Target, Sparkles } from 'lucide-react';
import './index.css';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    board: 'State Board',
    location: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // You will replace this with your actual Google Script URL from the instructions!
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbz81wPrJ8l_AMhx3t-yAo6vPKgk65eGlRwTxF3kICgD1onBVKBtiYij68JogDhIQCvH/exec";

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (GOOGLE_SCRIPT_URL === "YOUR_GOOGLE_SCRIPT_URL_HERE") {
      alert("System Warning: Please paste your Google Script URL into the code first!");
      return;
    }

    setIsSubmitting(true);
    
    const istTimestamp = new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: true
    });

    const formToSubmit = new FormData();
    formToSubmit.append('name', formData.name);
    formToSubmit.append('phone', formData.phone);
    formToSubmit.append('board', formData.board);
    formToSubmit.append('location', formData.location);
    formToSubmit.append('message', formData.message);
    formToSubmit.append('timestamp', istTimestamp + ' IST');

    try {
      await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        body: formToSubmit,
        mode: 'no-cors' // Fixes strict cross-domain policy blocks when pushing to google sheets
      });
      
      setSubmitSuccess(true);
      setFormData({ name: '', phone: '', board: 'State Board', location: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    } catch (error) {
      console.error("Submission failed", error);
      alert("There was a small issue sending your details. Please check your internet and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      <main>
        {/* Hero Section */}
        <section className="hero">
          <div className="container hero-content" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '4rem 3rem' }}>
            
            {/* Name as Top */}
            <div className="animate-fade-up">
              {/* Mathematical Custom Logo */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'center', marginBottom: '1.5rem', filter: 'drop-shadow(0 4px 10px rgba(59, 130, 246, 0.2))' }}>
                <span style={{ fontSize: '4.5rem', lineHeight: '0.8', fontWeight: '300', color: 'var(--accent-primary)', marginTop: '0.2rem', marginRight: '-0.3rem', fontFamily: 'serif' }}>
                  √
                </span>
                <h2 style={{ 
                  fontSize: '3.5rem', 
                  fontWeight: 900, 
                  letterSpacing: '2px', 
                  color: 'var(--text-main)', 
                  textTransform: 'uppercase',
                  margin: 0,
                  borderTop: '6px solid var(--accent-primary)',
                  paddingTop: '0.2rem',
                  lineHeight: '1'
                }}>
                  S-CLASSES
                </h2>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <span className="hero-badge" style={{ marginBottom: 0 }}>
                  <Sparkles size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                  Premium Mathematics Tuition
                </span>
                <span className="hero-badge" style={{ marginBottom: 0, background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.3)' }}>
                  Limited Seats Available — Register Now!
                </span>
              </div>
            </div>

            {/* YouTube Window */}
            <div className="animate-fade-up delay-1" style={{ position: 'relative', width: '100%', maxWidth: '800px', margin: '2rem auto', borderRadius: '1rem', overflow: 'visible', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', border: '1px solid var(--surface-border)' }}>
              
              {/* Floating Admissions Open Starburst GIF */}
              <div style={{
                position: 'absolute',
                top: '-40px',
                right: '-40px',
                zIndex: 100,
                width: '120px',
                height: '120px',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                animation: 'bounce-pulse 1.5s infinite',
                filter: 'drop-shadow(0 10px 20px rgba(239, 68, 68, 0.4))'
              }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', animation: 'spin 10s linear infinite' }}>
                  <div style={{ position: 'absolute', width: '90px', height: '90px', background: 'linear-gradient(135deg, #ef4444, #fde047)', borderRadius: '4px', transform: 'rotate(0deg)' }}></div>
                  <div style={{ position: 'absolute', width: '90px', height: '90px', background: 'linear-gradient(135deg, #ef4444, #f97316)', borderRadius: '4px', transform: 'rotate(30deg)' }}></div>
                  <div style={{ position: 'absolute', width: '90px', height: '90px', background: 'linear-gradient(135deg, #ef4444, #f59e0b)', borderRadius: '4px', transform: 'rotate(60deg)' }}></div>
                </div>
                <div style={{ 
                  position: 'relative', 
                  color: '#fff', 
                  fontWeight: '900', 
                  textAlign: 'center', 
                  lineHeight: '1.1', 
                  textShadow: '0 2px 4px rgba(153,27,27,0.8)',
                  fontSize: '0.875rem',
                  letterSpacing: '1px'
                }}>
                  <span style={{ fontSize: '1.05rem', display: 'block' }}>ADMISSION</span>
                  OPEN!
                </div>
              </div>

              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, background: '#000', borderRadius: '1rem', overflow: 'hidden' }}>
                <iframe 
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  src="https://www.youtube.com/embed/WJl34fPtbBw" 
                  title="Welcome to Our Maths Classes" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen>
                </iframe>
              </div>
            </div>
            
            {/* Remaining Text inside Hero */}
            <div className="animate-fade-up delay-2">
              <h1 style={{ marginBottom: '1.5rem' }}>
                Master Mathematics with an <br />
                <span className="text-gradient">Expert Educator</span>
              </h1>
              
              <p style={{ maxWidth: '750px', margin: '0 auto' }}>
                Empowering students to excel in mathematics. With decades of teaching experience, proven methodologies, and personalized attention across State Board, CBSE, and ICSE curriculums.
              </p>
              
              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginTop: '1.5rem' }}>
                <span style={{ color: 'var(--accent-primary)', fontWeight: '900', padding: '0.75rem 1.5rem', background: 'rgba(59, 130, 246, 0.15)', borderRadius: '0.5rem', border: '2px solid var(--accent-primary)', display: 'inline-block', boxShadow: '0 8px 20px rgba(59, 130, 246, 0.25)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  ✨ Exclusive for 10th Standard Mathematics Only
                </span>
                <span style={{ color: 'var(--text-main)', fontWeight: '600', padding: '0.5rem 1rem', background: 'rgba(59, 130, 246, 0.08)', borderRadius: '0.5rem', border: '1px solid var(--surface-border)', display: 'inline-block' }}>
                  📚 Marathi & English Medium
                </span>
                <span style={{ color: 'var(--text-main)', fontWeight: '600', padding: '0.5rem 1rem', background: 'rgba(59, 130, 246, 0.08)', borderRadius: '0.5rem', border: '1px solid var(--surface-border)', display: 'inline-block' }}>
                  💻 Online & Offline Modes
                </span>
              </div>
            </div>
            
            {/* Proper Spacing in Buttons */}
            <div className="hero-buttons animate-fade-up delay-3" style={{ gap: '2rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
              <button 
                className="btn btn-primary"
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              >
                Book a Free Trial <ChevronRight size={20} />
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => document.getElementById('boards').scrollIntoView({ behavior: 'smooth' })}
                style={{ padding: '0.875rem 2.5rem' }}
              >
                Explore Curriculums
              </button>
            </div>
            
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-banner animate-fade-up">
          <div className="container">
            <div className="stats-grid">
              <div>
                <span className="stat-number">30+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div>
                <span className="stat-number">5k+</span>
                <span className="stat-label">Students Taught</span>
              </div>
              <div>
                <span className="stat-number">100%</span>
                <span className="stat-label">Results Oriented</span>
              </div>
            </div>
          </div>
        </section>

        {/* Boards Section */}
        <section id="boards" className="section container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>Curriculums <span className="text-gradient">Covered</span></h2>
            <p className="hero-subtitle" style={{ marginTop: '1rem' }}>
              Specialized coaching tailored to the exact requirements of distinct educational boards.
            </p>
          </div>
          
          <div className="glass-cards-grid">
            <div className="glass-card">
              <div className="card-icon">
                <BookOpen size={24} />
              </div>
              <h3>State Board</h3>
              <p>Comprehensive coverage of the state syllabus with a focus on core concepts and exam-oriented preparation to secure top ranks.</p>
            </div>
            
            <div className="glass-card">
              <div className="card-icon">
                <Target size={24} />
              </div>
              <h3>CBSE</h3>
              <p>In-depth understanding aligning with NCERT guidelines. Cultivating logical reasoning and analytical skills for board excellence.</p>
            </div>
            
            <div className="glass-card">
              <div className="card-icon">
                <Award size={24} />
              </div>
              <h3>ICSE</h3>
              <p>Detailed conceptual clarity designed for the rigorous ICSE curriculum, ensuring students build a strong foundational mastery.</p>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="section container">
           <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2>Why Choose <span className="text-gradient">Our Classes?</span></h2>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
             <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem', color: 'var(--accent-primary)' }}>
                  <Users size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Personalized Attention</h4>
                  <p style={{ color: 'var(--text-muted)' }}>Small batch sizes ensuring continuous focus and individual problem-solving classes.</p>
                </div>
             </div>

             <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem', color: 'var(--accent-primary)' }}>
                  <Trophy size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Proven Results</h4>
                  <p style={{ color: 'var(--text-muted)' }}>Consistent track record of students achieving stellar grades year after year.</p>
                </div>
             </div>

             <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <div style={{ padding: '0.75rem', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '0.5rem', color: 'var(--accent-primary)' }}>
                  <GraduationCap size={24} />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Simplified Concepts</h4>
                  <p style={{ color: 'var(--text-muted)' }}>Breaking down complex mathematical theorems into easy-to-understand logical steps.</p>
                </div>
             </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <section id="contact" className="container" style={{ paddingBottom: '6rem' }}>
          <div className="contact-section shadow-lg" style={{ position: 'relative' }}>
            
            {/* Animated Hurry Up Sticker GIF representation */}
            <div style={{
              animation: 'bounce-pulse 1.5s infinite',
              background: 'linear-gradient(135deg, #ef4444, #f97316)',
              color: 'white',
              padding: '0.75rem 1.5rem',
              borderRadius: '2rem',
              fontWeight: '900',
              fontSize: '1.1rem',
              boxShadow: '0 10px 25px rgba(239, 68, 68, 0.5)',
              position: 'absolute',
              top: '-30px',
              right: '-15px',
              zIndex: 50,
              border: '4px solid white',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              maxWidth: '300px',
              textAlign: 'center',
              lineHeight: '1.2'
            }}>
              🔥 Seats Filling Fast! Hurry Up & Secure Admission Now!
            </div>

            <div className="contact-info">
              <h2>Secure Your <span className="text-gradient">Future</span></h2>
              <p>Admissions are open for the upcoming academic year. Fill out the form or reach out directly to schedule a demo class.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Call us for inquiry</div>
                    <div style={{ fontWeight: '500' }}>+91 9881614748</div>
                  </div>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--surface-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-primary)' }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Email us directly</div>
                    <div style={{ fontWeight: '500' }}>azdevcloud1@gmail.com</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Student/Parent Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required 
                    className="form-control" 
                    placeholder="Enter full name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone" 
                    required 
                    className="form-control" 
                    placeholder="Enter WhatsApp/Mobile number"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="board">Select Board</label>
                  <select 
                    id="board" 
                    name="board" 
                    className="form-control"
                    value={formData.board}
                    onChange={handleChange}
                  >
                    <option value="State Board">State Board</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="location">Location / Area</label>
                  <input 
                    type="text" 
                    id="location" 
                    name="location" 
                    required 
                    className="form-control" 
                    placeholder="e.g. Dadar, Thane, Pune..."
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="message">Message (batch inquiry in time, any queries, etc.)</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    className="form-control" 
                    placeholder="Any specific requirements or queries?"
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                
                {submitSuccess && (
                  <div style={{ background: '#dcfce3', color: '#166534', padding: '1rem', borderRadius: '0.5rem', marginTop: '1rem', textAlign: 'center', fontWeight: '600' }}>
                    ✅ Registration submitted! We will contact you shortly.
                  </div>
                )}
                
                <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem', opacity: isSubmitting ? 0.7 : 1, gap: '0.5rem' }} disabled={isSubmitting}>
                  {isSubmitting ? "Registering..." : "Register Now (Limited Seats)"} 
                  {!isSubmitting && <Send size={18} />}
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Expert Maths Classes. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default App;
