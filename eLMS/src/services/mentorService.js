import api from "../api/axios";

//mentor modules

export const getMentorModules = async () => {
  const mentorId = localStorage.getItem("userId");

  const response = await api.get(`/mentor/modules/${mentorId}`);

  return response.data || [];
};

export const createModule = async (data) => {
  const mentorId = localStorage.getItem("userId");

  const response = await api.post("/mentor/modules", {
    title: data.title,
    description: data.description,
    mentorId: Number(mentorId),
  });

  return response.data;
};

export const deleteModule = async (id) => {
  await api.delete(`/mentor/modules/${id}`);
};

//global modules

export const getGlobalModules = async () => {
  const response = await api.get("/mentor/global-modules");

  return response.data || [];
};

//students
export const getStudents = async () => {
  const response = await api.get("/admin/users");

  return (response.data || []).filter(
    (user) => user.role === "STUDENT" && user.active,
  );
};

export const getMentorStudents = async () => {
  const mentorId = localStorage.getItem("userId");

  const response = await api.get(`/mentor/students/${mentorId}`);

  return response.data || [];
};

///assign module

export const assignModule = async (studentId, moduleId) => {
  const response = await api.post("/mentor/assign-module", null, {
    params: {
      studentId,
      moduleId,
    },
  });

  return response.data;
};

//lesson

export const getLessons = async (moduleId) => {
  const response = await api.get(`/student/lessons/${moduleId}`);

  return response.data || [];
};

export const createLesson = async (moduleId, lessonData) => {
  const response = await api.post("/mentor/lessons", {
    ...lessonData,
    moduleId: Number(moduleId),
  });

  return response.data;
};

export const removeLesson = async (lessonId) => {
  await api.delete(`/mentor/lessons/${lessonId}`);
};

//enroll and complete

export const enrollGlobalModule = async (studentId, moduleId) => {
  const response = await api.post("/student/enroll", null, {
    params: {
      studentId,
      moduleId,
    },
  });

  return response.data;
};

export const markLessonComplete = async (studentId, lessonId) => {
  const response = await api.put(
    `/student/complete-lesson/${studentId}/${lessonId}`,
  );

  return response.data;
};

export const getStudentProgress = async (studentId) => {
  const response = await api.get(`/mentor/student-progress/${studentId}`);

  return response.data;
};
