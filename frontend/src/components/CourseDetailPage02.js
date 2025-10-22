import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import professorImage from '../assets/Professor.png'; // Reusing the professor image for consistency

// --- Mock Data ---
const detailedCourses = [
  {
    id: 1,
    title: "Effective Manuscript Preparation & Submission",
    subtitle: "Learn the art of writing high-impact papers for top-tier journals.",
    description:
      "This intensive 8-week course covers modern statistical methods essential for designing, conducting, and analyzing late-stage clinical trials. You will learn advanced techniques in survival analysis, mixed-effects modeling, and bayesian approaches. The curriculum is hands-on, focusing heavily on applied exercises using clinical data sets.",
    prerequisites: "Familiarity with foundational statistics (t-tests, ANOVA, linear regression).",
    enrollmentStatus: "Open",
    price: "$999 USD",
    duration: "8 Weeks",
    level: "Advanced",
    professor: "Dr. Elias Vance, MD, PhD",
    videoPromoId: "2_CUvWEgolY",
    syllabus: [
      { module: 1, title: " Review of Core Biostatistics & Hypothesis Testing", duration: "10 hours", videoId: "2_CUvWEgolY" },
      { module: 2, title: " Survival Analysis (Kaplan-Meier, Cox Regression)", duration: "12 hours", videoId: "H_BwQ3I52tE" },
      { module: 3, title: " Longitudinal Data and Mixed-Effects Models", duration: "8 hours", videoId: "cK7I7dJqQy8" },
      { module: 4, title: " Introduction to Bayesian Methods", duration: "6 hours", videoId: "d02-yN5m1E4" },
      { module: 5, title: " Introduction to Bayesian Methods", duration: "6 hours", videoId: "d02-yN5m1E4" },
      { module: 6, title: " Introduction to Bayesian Methods", duration: "6 hours", videoId: "d02-yN5m1E4" },
      { module: 7, title: " Introduction to Bayesian Methods", duration: "6 hours", videoId: "d02-yN5m1E4" },
      { module: 8, title: " Introduction to Bayesian Methods", duration: "6 hours", videoId: "d02-yN5m1E4" },
    ],
  },
  // Other courses can be added here
];

// Utility to get course details by id
const getCourseDetails = (id) => {
  return detailedCourses.find((course) => course.id === id) || detailedCourses[0];
};

// --- Styling Definitions ---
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

const modalOverlayStyle = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.6)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 2000,
};

const modalContentStyle = {
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '10px',
  width: '90%',
  maxWidth: '400px',
  boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)',
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
};

const loginButtonStyle = {
  ...buttonStyle,
  width: '100%',
  padding: '10px',
  backgroundColor: '#0056b3',
};

const closeButtonStyle = {
  ...buttonStyle,
  width: '100%',
  padding: '10px',
  backgroundColor: '#6c757d',
};

const containerStyle = {
  paddingTop: '30px',
  backgroundColor: '#f4f7f6',
  minHeight: '100vh',
};

const headerBoxStyle = {
  backgroundColor: '#0056b3',
  color: 'white',
  padding: '30px',
  borderRadius: '8px',
  marginBottom: '30px',
  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
};

const contentLayout = {
  maxWidth: '1200px',
  margin: '0 auto',
  display: 'flex',
  flexWrap: 'wrap',
  gap: '40px',
  padding: '0 20px',
};

const mainContentStyle = {
  flex: '3 1 60%',
  minWidth: '350px',
};

const sidebarStyle = {
  flex: '1 1 35%',
  minWidth: '250px',
  position: 'sticky',
  top: '80px',
  maxHeight: 'calc(100vh - 100px)',
  alignSelf: 'flex-start',
};

const courseTitleStyle = {
  fontSize: '2.5em',
  marginBottom: '10px',
};

const courseSubtitleStyle = {
  fontSize: '1.2em',
  fontWeight: '300',
  opacity: 0.9,
};

const cardStyle = {
  backgroundColor: 'white',
  padding: '30px',
  borderRadius: '8px',
  boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)',
  marginBottom: '30px',
};

const detailBadge = {
  display: 'inline-block',
  marginRight: '10px',
  padding: '5px 10px',
  backgroundColor: '#f4f7f6',
  borderRadius: '4px',
  color: '#333',
  fontSize: '0.9em',
};

const moduleHeaderStyle = {
  padding: '15px 20px',
  backgroundColor: '#eaf3ff',
  borderBottom: '1px solid #cce0ff',
  borderRadius: '4px 4px 0 0',
  cursor: 'pointer',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '1.1em',
  color: '#0056b3',
};

const moduleContentStyle = {
  padding: '20px',
  backgroundColor: '#ffffff',
  border: '1px solid #cce0ff',
  borderTop: 'none',
  borderRadius: '0 0 4px 4px',
};

const videoWrapperStyle = {
  position: 'relative',
  paddingBottom: '56.25%',
  height: 0,
  marginBottom: '15px',
};

const youtubeIframeStyle = {
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  border: 'none',
  borderRadius: '6px',
};

const sidebarCardStyle = {
  ...cardStyle,
  padding: '10px',
  textAlign: 'center',
  borderTop: '5px solid #f0ad4e',
};

const enrollButton = {
  backgroundColor: '#f0ad4e',
  color: 'white',
  padding: '14px 0',
  border: 'none',
  borderRadius: '5px',
  fontSize: '1.1em',
  fontWeight: 'bold',
  cursor: 'pointer',
  width: '100%',
  transition: 'background-color 0.3s',
};

const CourseDetailPage = ({ courseId, isLoggedIn }) => {
  const navigate = useNavigate();
  const course = getCourseDetails(courseId);
  const [openModule, setOpenModule] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);

  if (!course) {
    return (
      <div style={{ padding: '100px 20px', textAlign: 'center', color: '#dc3545' }}>
        <h1>Course Not Found</h1>
        <button
          style={{ ...buttonStyle, backgroundColor: '#0056b3' }}
          onClick={() => navigate('/home')}
        >
          Back to Home
        </button>
      </div>
    );
  }

  const handleEnrollClick = () => {
    if (isLoggedIn) {
      navigate(`/payment/${course.id}`);
    } else {
      setShowLoginModal(true);
    }
  };

  const toggleModule = (moduleId) => {
    setOpenModule(openModule === moduleId ? null : moduleId);
  };

  const LoginModal = () => (
    <div style={modalOverlayStyle}>
      <div style={modalContentStyle}>
        <h3 style={{ color: '#dc3545' }}>Action Required</h3>
        <p>
          Please log in or register to enroll in the course <strong>{course.title}</strong>.
        </p>
        <button
          style={loginButtonStyle}
          onClick={() => {
            setShowLoginModal(false);
            navigate('/login');
          }}
        >
          Go to Login / Register
        </button>
        <button
          style={closeButtonStyle}
          onClick={() => setShowLoginModal(false)}
        >
          Cancel
        </button>
      </div>
    </div>
  );

  return (
    <div style={containerStyle}>
      {showLoginModal && <LoginModal />}

      {/* Blue Header Section */}
      <div style={headerBoxStyle}>
        <div style={contentLayout}>
          <div style={{ flex: '1 1 100%' }}>
            <h1 style={courseTitleStyle}>{course.title}</h1>
            <h2 style={courseSubtitleStyle}>{course.subtitle}</h2>
            <p style={{ marginTop: '10px', fontSize: '0.9em' }}>
              <span style={detailBadge}>{course.duration}</span>
              <span style={detailBadge}>{course.level}</span>
              <span style={detailBadge}>By {course.professor}</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div style={contentLayout}>
        <div style={mainContentStyle}>
          <div style={cardStyle}>
            <h3 style={{ color: '#0056b3', marginBottom: '10px' }}>Course Description</h3>
            <p style={{ lineHeight: '1.7', color: '#555' }}>{course.description}</p>

            <h3 style={{ color: '#0056b3', marginTop: '25px', marginBottom: '10px' }}>
              Prerequisites
            </h3>
            <p style={{ lineHeight: '1.7', color: '#555' }}>{course.prerequisites}</p>
          </div>

          <div style={{ marginBottom: '30px' }}>
            <h2 style={{ color: '#333', marginBottom: '20px' }}>Course Syllabus</h2>
            {course.syllabus.map((moduleItem) => (
              <div key={moduleItem.module} style={{ marginBottom: '10px' }}>
                <div
                  style={moduleHeaderStyle}
                  onClick={() => toggleModule(moduleItem.module)}
                >
                  <span>{`Module ${moduleItem.module}: ${moduleItem.title} (${moduleItem.duration})`}</span>
                  <span style={{ fontSize: '1.5em', fontWeight: 'bold' }}>
                    {openModule === moduleItem.module ? '−' : '+'}
                  </span>
                </div>
                {openModule === moduleItem.module && (
                  <div style={moduleContentStyle}>
                    <p style={{ marginBottom: '15px' }}>
                      Video content for this module is hosted on YouTube. Watch the lecture below.
                    </p>
                    <div style={videoWrapperStyle}>
                      <iframe
                        style={youtubeIframeStyle}
                        src={`https://www.youtube.com/embed/${moduleItem.videoId}`}
                        title={`Module ${moduleItem.module} Video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div style={sidebarStyle}>
          <div style={sidebarCardStyle}>
            <div style={videoWrapperStyle}>
              <iframe
                style={youtubeIframeStyle}
                src={`https://www.youtube.com/embed/${course.videoPromoId}`}
                title="Course Promo Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>

            <h3 style={{ color: '#0056b3', marginTop: '15px' }}>{course.price}</h3>
            <p style={{ color: '#555', fontSize: '0.9em', marginBottom: '15px' }}>
              Enrollment Status: <strong style={{ color: '#28a745' }}>{course.enrollmentStatus}</strong>
            </p>

            <button style={enrollButton} onClick={handleEnrollClick}>
              Enroll Now
            </button>

            <p style={{ fontSize: '0.85em', color: '#888' }}>7-day money-back guarantee.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailPage;
