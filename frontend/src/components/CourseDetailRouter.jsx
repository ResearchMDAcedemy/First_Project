// src/components/CourseDetailRouter.js
import React from 'react';
import { useParams } from 'react-router-dom';
import CourseDetailPage01 from './CourseDetailPage01';
import CourseDetailPage02 from './CourseDetailPage02';

const CourseDetailRouter = ({ isLoggedIn }) => {
  const { courseId } = useParams();
  const id = Number(courseId);

  if (id === 1) {
    return <CourseDetailPage01 courseId={1} isLoggedIn={isLoggedIn} />;
  }
  if (id === 2) {
    return <CourseDetailPage02 courseId={2} isLoggedIn={isLoggedIn} />;
  }
  return <div style={{ textAlign: 'center', padding: '100px' }}><h2>Course Not Found</h2></div>;
};

export default CourseDetailRouter;
