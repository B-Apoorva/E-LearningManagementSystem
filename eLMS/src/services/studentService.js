import api from "../api/axios";

//get the global courses
export const getGlobalModules = async (studentId) => {
  const response = await api.get(`/student/courses/${studentId}`);
  return response.data;
};

//get the assigned courses(of student by mentor)
export const getAssignedModules = async (studentId) => {
  const response = await api.get(`/student/assigned-courses/${studentId}`);

  return response.data;
};

//get lessons
export const getLessons = async (moduleId) => {
  const response = await api.get(`/student/lessons/${moduleId}`);
  return response.data;
};

// enroll in to module
export const enrollModule = async (studentId, moduleId) => {
  const response = await api.post(
    `/student/course?studentId=${studentId}&moduleId=${moduleId}`,
  );

  return response.data;
};

// mark complete a lesson

// export const markLessonComplete = async (studentId, lessonId) => {
//   const response = await api.put(
//     `/student/lessons/${lessonId}/complete?studentId=${studentId}`,
//   );

//   return response.data;
// };

export const markLessonComplete = async (studentId, lessonId) => {
  const response = await api.put(
    `/student/complete-lesson/${studentId}/${lessonId}`,
  );
  return response.data;
};

//view the progress
export const getProgress = async (studentId, moduleId) => {
  const response = await api.get(`/student/progress/${studentId}/${moduleId}`);

  return response.data;
};

export const completeLesson = async (studentId, lessonId) => {
  const response = await api.put(
    `/student/complete-lesson/${studentId}/${lessonId}`,
  );

  return response.data;
};

export const getAssignedCourses = async (studentId) => {
  const response = await api.get(`/student/assigned-courses/${studentId}`);

  return response.data;
};
