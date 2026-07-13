//APi service layer
//centralised Axios instance
import api from "../api/axios";

//keeps API calls out of components
//getUsers used - admin dashboard
export const getUsers = async () => {
  const response = await api.get("/api/admin/users");

  return response.data; //only runs after we get the data back
};
//async - takes times, it returns a promise
//await - pauses until promise finishes
//note: we can use await in only async function

export const toggleUserStatus = async (id) => {
  await api.put(`/api/admin/users/${id}`);
};

export const getModules = async () => {
  const response = await api.get("/api/admin/modules");

  return response.data;
};

export const toggleModuleStatus = async (id) => {
  await api.put(`/api/admin/modules/${id}`);
};

// create global module
export const createGlobalModule = async (data) => {
  const res = await api.post("/api/admin/modules", data);
  return res.data;
};

// create lesson
export const createLesson = async (moduleId, lesson) => {
  const res = await api.post("/api/admin/lessons", lesson, {
    params: { moduleId },
  });
  return res.data;
};

// delete lesson
export const deleteLesson = async (id) => {
  return await api.delete(`/api/admin/lessons/${id}`);
};

// Fetch lessons by module
export const getLessonsByModule = async (moduleId) => {
  const res = await api.get(`/api/student/lessons/${moduleId}`);
  return res.data;
};

// get mentors only
export const getMentors = async () => {
  const res = await api.get("/api/admin/mentors");
  return res.data;
};

// Assign mentor to student
export const assignMentor = async (studentId, mentorId) => {
  const res = await api.post("/api/admin/assign-mentor", {
    studentId,
    mentorId,
  });
  return res.data;
};
export const getStudentsByMentor = async (mentorId) => {
  const response = await api.get(`/admin/mentor/${mentorId}/students`);
  return response.data || [];
};
