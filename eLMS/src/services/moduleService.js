import axios from "axios";

const BASE_URL = "http://localhost:8080/api";

// get mentor created modules
export const getMentorModules = async (mentorId) => {
  const res = await axios.get(`${BASE_URL}/mentor/modules/${mentorId}`);
  return res.data;
};

// create module(mentor)
export const createModule = async (moduleData) => {
  const res = await axios.post(`${BASE_URL}/mentor/modules`, moduleData);
  return res.data;
};

// update a module
export const updateModule = async (id, moduleData) => {
  const res = await axios.put(`${BASE_URL}/mentor/modules/${id}`, moduleData);
  return res.data;
};

// delete a module
export const deleteModule = async (id) => {
  await axios.delete(`${BASE_URL}/mentor/modules/${id}`);
};

//create a lesson
export const createLesson = async (moduleId, lessonData) => {
  const res = await axios.post(
    `${BASE_URL}/mentor/modules/${moduleId}/lessons`,
    lessonData,
  );
  return res.data;
};

//get lessons  by module
export const getLessons = async (moduleId) => {
  const res = await axios.get(`${BASE_URL}/student/lessons/${moduleId}`);
  return res.data;
};

// delete lesson
export const deleteLesson = async (lessonId) => {
  await axios.delete(`${BASE_URL}/mentor/lessons/${lessonId}`);
};
