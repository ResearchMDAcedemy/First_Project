import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Add this import
import professorImage from '../assets/Professor.png';

// --- All your styling definitions remain the same ---
const mainContainerStyle = {
  minHeight: 'calc(100vh - 60px)',
  backgroundColor: '#f4f7f6',
  padding: '40px 20px',
};

const contentWrapperStyle = {
  maxWidth: '1200px',
  margin: '0 auto',
};

const heroWrapperStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '40px',
  alignItems: 'center',
  marginBottom: '60px',
};

const introColumnStyle = {
  flex: '2 1 55%',
  minWidth: '300px',
};

const introHeaderStyle = {
  color: '#0056b3',
  fontSize: '2.5em',
  marginBottom: '10px',
};

const subheadingStyle = {
  color: '#333',
  fontSize: '1.2em',
  fontWeight: '300',
  marginBottom: '20px',
};

const professorBioStyle = {
  backgroundColor: '#ffffff',
  padding: '25px',
  borderRadius: '8px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
  marginTop: '20px',
  borderLeft: '4px solid #f0ad4e',
};

const buttonStyle = {
  backgroundColor: '#f0ad4e',
  color: 'white',
  padding: '12px 25px',
  border: 'none',
  borderRadius: '5px',
  fontSize: '1em',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
};

const imageColumnStyle = {
  flex: '1 1 35%',
  minWidth: '250px',
  position: 'relative',
  display: 'flex',
  justifyContent: 'center',
};

const professorImageStyle = {
  width: '100%',
  maxWidth: '400px',
  height: 'auto',
  borderRadius: '12px',
  boxShadow: '0 8px 16px rgba(0, 0, 0, 0.2)',
  zIndex: 10,
};

const graphicCircleStyle = {
  position: 'absolute',
  top: '-30px',
  right: '0px',
  width: '150px',
  height: '150px',
  backgroundColor: '#0056b3',
  borderRadius: '50%',
  opacity: 0.1,
  zIndex: 1,
};

const graphicSquareStyle = {
  position: 'absolute',
  bottom: '-30px',
  left: '0px',
  width: '100px',
  height: '100px',
  backgroundColor: '#f0ad4e',
  borderRadius: '8px',
  opacity: 0.15,
  zIndex: 1,
};

const coursesSectionStyle = {
  padding: '100px 0',
  textAlign: 'center',
  borderTop: '1px solid #ddd',
  marginBottom: '60px',
};

const coursesGridStyle = {
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
  gap: '30px',
  marginTop: '30px',
};

const courseCardStyle = {
  backgroundColor: '#ffffff',
  padding: '25px',
  borderRadius: '10px',
  boxShadow: '0 6px 15px rgba(0, 0, 0, 0.08)',
  textAlign: 'left',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  transition: 'transform 0.3s, box-shadow 0.3s',
  borderTop: '5px solid #0056b3',
};

const courseTitleStyle = {
  color: '#0056b3',
  fontSize: '1.4em',
  marginBottom: '10px',
};

const courseDetailStyle = {
  fontSize: '0.9em',
  color: '#666',
  marginTop: '5px',
};

const cardButtonStyle = {
  ...buttonStyle,
  marginTop: '20px',
  backgroundColor: '#0056b3',
  width: '100%',
  padding: '10px 0',
};

const mockCourses = [
  {
    id: 1,
    title: 'Advanced Biostatistics for Clinical Trials',
    description: 'Master complex statistical modeling and data interpretation.',
    duration: '8 Weeks',
    level: 'Advanced',
  },
  {
    id: 2,
    title: 'Effective Manuscript Preparation & Submission',
    description: 'Learn the art of writing high-impact papers for top-tier journals.',
    duration: '4 Weeks',
    level: 'Intermediate',
  },
];

const faqSectionStyle = {
  padding: '100px 0',
  textAlign: 'center',
  borderTop: '1px solid #ddd',
};

const faqGridStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: '15px',
  marginTop: '30px',
  textAlign: 'left',
};

const faqItemStyle = {
  backgroundColor: '#ffffff',
  borderRadius: '8px',
  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
  overflow: 'hidden',
};

const faqQuestionStyle = {
  padding: '18px 25px',
  fontSize: '1.1em',
  color: '#333',
  cursor: 'pointer',
  backgroundColor: '#fff',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  transition: 'background-color 0.2s',
};

const faqAnswerStyle = {
  padding: '15px 25px 25px',
  backgroundColor: '#f9f9f9',
  color: '#555',
  borderTop: '1px solid #eee',
  lineHeight: '1.6',
  fontSize: '0.95em',
};

const mockFAQs = [
  {
    id: 1,
    question: 'Who is this course series designed for?',
    answer:
      'Our courses are tailored for PhD candidates, medical residents, fellows, and practicing physicians looking to elevate their academic publication portfolio.',
  },
  {
    id: 2,
    question: 'What software skills are required before starting?',
    answer:
      'Basic familiarity with statistical software (e.g., R, SPSS) is helpful but not required. We offer introductory modules for all essential tools.',
  },
  {
    id: 3,
    question: 'Do you offer certification upon completion?',
    answer:
      'Yes, all students who successfully complete a full course receive a certificate of completion which can be used for professional development credits.',
  },
  {
    id: 4,
    question: 'How long is the access period for course materials?',
    answer:
      'Access to all course videos, materials, and updates is granted for 12 months from the date of enrollment.',
  },
  {
    id: 5,
    question: 'What is your refund policy?',
    answer:
      'We offer a full refund within 14 days of enrollment, provided no more than 10% of the course content has been accessed.',
  },
  {
    id: 6,
    question: 'Are there prerequisites for the Advanced Biostatistics course?',
    answer:
      'Yes, for the Advanced Biostatistics course, we recommend a foundational understanding of regression analysis and hypothesis testing.',
  },
];

const Home = ({ sectionToScrollTo }) => {
  const navigate = useNavigate(); // ✅ Get navigate from hook
  const coursesRef = useRef(null);
  const faqRef = useRef(null);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState({});
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openQuestion, setOpenQuestion] = useState(null);

  const toggleFAQ = (id) => {
    setOpenQuestion(openQuestion === id ? null : id);
  };

  useEffect(() => {
    if (sectionToScrollTo === 'courses' && coursesRef.current) {
      coursesRef.current.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionToScrollTo === 'faq' && faqRef.current) {
      faqRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [sectionToScrollTo]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setContactForm((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: null }));
    if (formSubmitted) setFormSubmitted(false);
  };

  const validateForm = () => {
    const errors = {};
    if (!contactForm.name.trim()) errors.name = 'Name is required';
    if (!contactForm.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(contactForm.email)) {
      errors.email = 'Email is invalid';
    }
    if (!contactForm.subject.trim()) errors.subject = 'Subject is required';
    if (!contactForm.message.trim()) errors.message = 'Message is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting || !validateForm()) return;

    setIsSubmitting(true);

    const recipientEmail = 'test@gmail.com';
    const emailBody = `Name: ${contactForm.name}\nEmail: ${contactForm.email}\n\nMessage:\n${contactForm.message}`;
    const subjectEncoded = encodeURIComponent(contactForm.subject);
    const bodyEncoded = encodeURIComponent(emailBody);
    const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipientEmail}&su=${subjectEncoded}&body=${bodyEncoded}`;

    setFormSubmitted(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });

    try {
      const link = document.createElement('a');
      link.href = mailtoLink;
      link.style.display = 'none';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Could not trigger Gmail link:', error);
      window.open(mailtoLink, '_blank');
    }

    setTimeout(() => setIsSubmitting(false), 3000);
  };

  

  const handleViewDetails = (id) => {
  navigate(`/courses/${id}`);  // ✅ exactly matches '/courses/:courseId'
};

  const handleExploreCourses = () => {
    coursesRef.current.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={mainContainerStyle}>
      <div style={contentWrapperStyle}>
        <div style={heroWrapperStyle}>
          <div style={introColumnStyle}>
            <h1 style={introHeaderStyle}>Welcome to ResearchMDAcedemy: Elevating Your Research Career</h1>
            <h3 style={subheadingStyle}>
              Master advanced research methodologies and publication strategies under the guidance of leading medical
              experts.
            </h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
              Our intensive courses are designed for current medical professionals and aspiring researchers who seek to
              accelerate their publication record and secure top-tier journal placements. We break down complex
              biostatistics, ethical compliance, and effective manuscript preparation into actionable modules.
            </p>
            <button style={buttonStyle} onClick={handleExploreCourses}>
              Explore Courses Now
            </button>
            <div style={professorBioStyle}>
              <h4 style={{ color: '#0056b3', marginBottom: '10px' }}>Meet Your Professor: Dr. Sai Prasad, MBBS</h4>
              <p style={{ fontSize: '0.9em', color: '#666' }}>
                Dr. Sai is a globally recognized Cardiologist with over 15 years in academic publishing. He has
                authored 50+ peer-reviewed articles, serves on the editorial board of *The Lancet*, and specializes in
                translational research training. You're learning from the best.
              </p>
            </div>
          </div>
          <div style={imageColumnStyle}>
            <div style={graphicCircleStyle}></div>
            <div style={graphicSquareStyle}></div>
            <img src={professorImage} alt="Professor Elias Vance" style={professorImageStyle} />
          </div>
        </div>

        <div style={coursesSectionStyle} ref={coursesRef} id="courses">
          <h2 style={{ color: '#0056b3', fontSize: '2em', marginBottom: '10px' }}>Our Featured Courses</h2>
          <p style={{ color: '#555', fontSize: '1.1em' }}>
            Start your journey with our most popular and impactful programs.
          </p>
          <div style={coursesGridStyle}>
            {mockCourses.map((course) => (
              <div
                key={course.id}
                style={courseCardStyle}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
              >
                <div>
                  <h3 style={courseTitleStyle}>{course.title}</h3>
                  <p>{course.description}</p>
                  <div style={{ borderTop: '1px solid #eee', marginTop: '15px', paddingTop: '10px' }}>
                    <p style={courseDetailStyle}>
                      <strong>Duration:</strong> {course.duration}
                    </p>
                    <p style={courseDetailStyle}>
                      <strong>Level:</strong>{' '}
                      <span style={{ color: '#f0ad4e', fontWeight: 'bold' }}>{course.level}</span>
                    </p>
                  </div>
                </div>
                <button style={cardButtonStyle} onClick={() => handleViewDetails(course.id)}>
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>

        <div style={faqSectionStyle} ref={faqRef} id="faq">
          <h2 style={{ color: '#0056b3', fontSize: '2em', marginBottom: '30px' }}>Quick Answers to Your Questions</h2>
          <div style={faqGridStyle}>
            {mockFAQs.map((faq) => (
              <div key={faq.id} style={faqItemStyle}>
                <div
                  style={faqQuestionStyle}
                  onClick={() => toggleFAQ(faq.id)}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#f0f0f0')}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#fff')}
                >
                  <strong>{faq.question}</strong>
                  <span style={{ fontSize: '1.5em', fontWeight: 'bold', color: '#0056b3' }}>
                    {openQuestion === faq.id ? '−' : '+'}
                  </span>
                </div>
                {openQuestion === faq.id && <div style={faqAnswerStyle}>{faq.answer}</div>}
              </div>
            ))}
          </div>
        </div>

        {/* Contact form section - keeping your existing code */}
        <div
          style={{
            minHeight: 380,
            background: 'linear-gradient(120deg,#282d36 70%,#02abff 150%)',
            padding: '0',
            fontFamily: 'sans-serif',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: '80px',
            borderRadius: '10px',
            boxShadow: '0 4px 28px rgba(0,0,0,0.15)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              background: 'rgba(8, 73, 193, 0.9)',
              padding: 50,
              borderRadius: 10,
              boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
              width: '100%',
              maxWidth: 950,
              backgroundImage: "url('https://www.transparenttextures.com/patterns/cubes.png')",
            }}
          >
            <div style={{ width: 320, marginRight: 50, color: '#fff' }}>
              <h2 style={{ fontWeight: 'bold', color: '#fff', marginBottom: 16, fontSize: 26 }}>Contact Us</h2>
              <div style={{ color: '#ccc', marginBottom: 36 }}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor.
              </div>
            </div>
            <div
              style={{
                background: '#fff',
                borderRadius: 10,
                width: 380,
                boxShadow: '0 2px 16px rgba(2, 171, 255, 0.56)',
                padding: 34,
              }}
            >
              <h3 style={{ color: '#282d36', fontWeight: 'bold', marginBottom: 18 }}>Send Message</h3>
              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={contactForm.name}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    marginBottom: 18,
                    border: 'none',
                    borderBottom: '2px solid #ccc',
                    padding: '12px 6px 8px 4px',
                    fontSize: 15,
                    background: 'none',
                    outline: 'none',
                  }}
                />
                {formErrors.name && (
                  <small style={{ color: '#dc3545', display: 'block', marginBottom: '10px' }}>{formErrors.name}</small>
                )}
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={contactForm.email}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    marginBottom: 18,
                    border: 'none',
                    borderBottom: '2px solid #ccc',
                    padding: '12px 6px 8px 4px',
                    fontSize: 15,
                    background: 'none',
                    outline: 'none',
                  }}
                />
                {formErrors.email && (
                  <small style={{ color: '#dc3545', display: 'block', marginBottom: '10px' }}>{formErrors.email}</small>
                )}
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={contactForm.subject}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    marginBottom: 18,
                    border: 'none',
                    borderBottom: `2px solid ${formErrors.subject ? '#dc3545' : '#ccc'}`,
                    padding: '12px 6px 8px 4px',
                    fontSize: 15,
                    background: 'none',
                    outline: 'none',
                    transition: 'border-color 0.3s',
                  }}
                />
                {formErrors.subject && (
                  <small style={{ color: '#dc3545', display: 'block', marginBottom: '10px' }}>
                    {formErrors.subject}
                  </small>
                )}
                <textarea
                  name="message"
                  placeholder="Type your Message..."
                  value={contactForm.message}
                  onChange={handleInputChange}
                  style={{
                    width: '100%',
                    minHeight: 70,
                    border: 'none',
                    borderBottom: '2px solid #ccc',
                    padding: '12px 6px 8px 4px',
                    fontSize: 15,
                    background: 'none',
                    marginBottom: 24,
                    outline: 'none',
                  }}
                ></textarea>
                {formErrors.message && (
                  <small style={{ color: '#dc3545', display: 'block', marginBottom: '10px' }}>
                    {formErrors.message}
                  </small>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '12px 38px',
                    background: '#00aaff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: 6,
                    fontWeight: 'bold',
                    fontSize: 16,
                    boxShadow: '0 2px 8px rgba(2,171,255,0.12)',
                    cursor: 'pointer',
                    opacity: isSubmitting ? 0.7 : 1,
                  }}
                >
                  {isSubmitting ? 'Sending...' : 'Send'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
