import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  getMentorModules,
  createModule,
  deleteModule,
  assignModule,
  getStudents,
  createLesson,
  getLessons,
  removeLesson,
  getMentorStudents,
  getGlobalModules,
  markLessonComplete,
} from "../../services/mentorService";

const MentorDashboard = () => {
  const mentorName = localStorage.getItem("name");
  const mentorId = localStorage.getItem("userId");

  const navigate = useNavigate();

  const [modules, setModules] = useState([]);
  const [globalModules, setGlobalModules] = useState([]);
  const [students, setStudents] = useState([]);
  const [mentorStudents, setMentorStudents] = useState([]);
  const [completedLessons, setCompletedLessons] = useState([]);

  const [moduleTitle, setModuleTitle] = useState("");
  const [moduleDescription, setModuleDescription] = useState("");

  const [lessonInputs, setLessonInputs] = useState({});

  const loadData = async () => {
    try {
      const mentorModules = await getMentorModules();
      const allStudents = await getStudents();
      const assignedStudents = await getMentorStudents();
      const globals = await getGlobalModules();

      const modulesWithLessons = await Promise.all(
        mentorModules.map(async (module) => {
          const lessons = await getLessons(module.id);
          return { ...module, lessons };
        }),
      );

      const globalsWithLessons = await Promise.all(
        globals.map(async (module) => {
          const lessons = await getLessons(module.id);
          return { ...module, lessons };
        }),
      );

      setModules(modulesWithLessons);
      setStudents(allStudents);
      setMentorStudents(assignedStudents);
      setGlobalModules(globalsWithLessons);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateModule = async () => {
    try {
      await createModule({
        title: moduleTitle,
        description: moduleDescription,
      });

      setModuleTitle("");
      setModuleDescription("");

      loadData();
    } catch (error) {
      console.error(error);
      alert("Failed to create module");
    }
  };

  const handleDeleteModule = async (id) => {
    await deleteModule(id);
    loadData();
  };

  const handleAssign = async (studentId, moduleId) => {
    if (!studentId) return;
    await assignModule(studentId, moduleId);
    alert("Module assigned successfully");
  };

  const handleAddLesson = async (moduleId) => {
    const lesson = lessonInputs[moduleId];
    if (!lesson?.title || !lesson?.videoUrl) return;

    await createLesson(moduleId, {
      title: lesson.title,
      videoUrl: lesson.videoUrl,
    });

    setLessonInputs({
      ...lessonInputs,
      [moduleId]: { title: "", videoUrl: "" },
    });

    loadData();
  };

  const handleDeleteLesson = async (lessonId) => {
    await removeLesson(lessonId);
    loadData();
  };

  const handleComplete = async (lessonId) => {
    try {
      const studentId = localStorage.getItem("userId");
      await markLessonComplete(studentId, lessonId);
      await loadData();
      alert("Lesson marked as completed");
    } catch (error) {
      console.error(error);
      alert("Failed to complete lesson");
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/mentor-bg.jpg')] bg-cover bg-center scale-110 blur-[3px]"></div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-teal-900/60 to-black"></div>

      <div className="relative z-10 max-w-[1700px] mx-auto px-12 py-14 text-white space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">
              EDUPRIME MENTOR DASHBOARD (eLMS)
            </h1>
            <p className="mt-3 text-lg text-white/90">
              Welcome, <span className="font-semibold">{mentorName}</span>
            </p>
            <p className="text-sm text-white/60">Mentor ID: {mentorId}</p>
          </div>
          <button
            onClick={logout}
            className="px-6 py-2 rounded-xl bg-gradient-to-r from-red-500 to-pink-600 hover:scale-105 transition shadow-lg"
          >
            Logout
          </button>
        </div>

        <h2 className="text-2xl font-semibold text-white/90">Global Courses</h2>

        {globalModules.map((module) => (
          <div
            key={module.id}
            className="p-8 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-xl"
          >
            <h3 className="text-blue-950 text-xl font-semibold">
              {module.title}
            </h3>
            <p className="text-blue-950 mb-4">{module.description}</p>

            <div className="space-y-3">
              {module.lessons?.map((lesson) => (
                <div
                  key={lesson.id}
                  className="p-4 rounded-xl bg-white/10 border border-white/20 flex justify-between items-center"
                >
                  <div>
                    <p className="text-lg text-blue-950">{lesson.title}</p>

                    <a
                      href={lesson.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-900 underline text-sm"
                    >
                      Watch Video
                    </a>
                  </div>

                  <button
                    onClick={() => handleComplete(lesson.id)}
                    className="px-4 py-2 rounded bg-blue-500"
                  >
                    Mark Complete
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}

        <h2 className="text-2xl font-semibold text-white/90">My Modules</h2>

        {modules.map((module) => (
          <div
            key={module.id}
            className="p-8 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 text-blue-950 shadow-xl"
          >
            <div className="flex justify-between">
              <h3 className="text-xl font-semibold">{module.title}</h3>
              <button
                onClick={() => handleDeleteModule(module.id)}
                className="px-4 py-2 bg-red-500 rounded"
              >
                Delete
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {module.lessons?.map((lesson) => (
                <div
                  key={lesson.id}
                  className="p-4 rounded-xl bg-white/10 border border-white/20 flex justify-between"
                >
                  <div>
                    <p>{lesson.title}</p>

                    <a
                      href={lesson.videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-900 underline text-sm"
                    >
                      Watch Video
                    </a>
                  </div>

                  <button
                    onClick={() => handleDeleteLesson(lesson.id)}
                    className="px-4 py-2 bg-red-500 rounded"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <input
                placeholder="Lesson Title"
                value={lessonInputs[module.id]?.title || ""}
                onChange={(e) =>
                  setLessonInputs({
                    ...lessonInputs,
                    [module.id]: {
                      ...lessonInputs[module.id],
                      title: e.target.value,
                    },
                  })
                }
                className="border p-2 rounded text-black flex-1"
              />
              <input
                placeholder="Video URL"
                value={lessonInputs[module.id]?.videoUrl || ""}
                onChange={(e) =>
                  setLessonInputs({
                    ...lessonInputs,
                    [module.id]: {
                      ...lessonInputs[module.id],
                      videoUrl: e.target.value,
                    },
                  })
                }
                className="border p-2 rounded text-black flex-1"
              />
              <button
                onClick={() => handleAddLesson(module.id)}
                className="px-4 py-2 bg-green-500 rounded text-white"
              >
                Add Lesson
              </button>
            </div>

            <div className="mt-4">
              <select
                className="border p-2 rounded text-black"
                defaultValue=""
                onChange={(e) => handleAssign(e.target.value, module.id)}
              >
                <option value="">Assign to Student</option>
                {students.map((student) => (
                  <option key={student.id} value={student.id}>
                    {student.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        ))}

        <div className="mt-5">
          <h4 className="font-bold mb-2 text-white">Assigned Students</h4>
          <div className="flex flex-wrap gap-3">
            {mentorStudents.length === 0 ? (
              <p className="text-white/80">No students assigned</p>
            ) : (
              mentorStudents.map((student) => (
                <button
                  key={student.id}
                  onClick={() => navigate(`/mentor/student-view/${student.id}`)}
                  // navigate(`/mentor/student/${student.id}`)}
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
                >
                  {student.name}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;
