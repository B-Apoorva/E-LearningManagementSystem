import React, { useEffect, useState } from "react";

import {
  getGlobalModules,
  getAssignedModules,
  enrollModule,
  getLessons,
  completeLesson,
} from "../../services/studentService";

const StudentDashboard = () => {
  const [globalCourses, setGlobalCourses] = useState([]);
  const [assignedCourses, setAssignedCourses] = useState([]);

  const studentId = localStorage.getItem("userId");
  const studentName = localStorage.getItem("name");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const calculateProgress = (lessons = []) => {
    if (!lessons.length) return 0;

    const uniqueLessons = Array.from(
      new Map(lessons.map((l) => [l.id, l])).values(),
    );

    const completed = uniqueLessons.filter((l) => l.completed === true).length;

    const total = uniqueLessons.length;

    return Math.min(100, Math.round((completed / total) * 100));
  };

  const loadDashboard = async () => {
    try {
      // GLOBAL ENROLLED COURSES
      const globalRes = await getGlobalModules(studentId);

      const globalData = await Promise.all(
        (globalRes.global || []).map(async (module) => {
          const lessons = await getLessons(module.id);

          return {
            ...module,
            lessons,
          };
        }),
      );

      setGlobalCourses(globalData);

      // ASSIGNED COURSES
      const assignedRes = await getAssignedModules(studentId);

      const assignedData = await Promise.all(
        (assignedRes || []).map(async (course) => {
          const moduleId = course.module.id;

          const lessons = await getLessons(moduleId);

          return {
            ...course,
            lessons,
          };
        }),
      );

      setAssignedCourses(assignedData);
    } catch (err) {
      console.error(err);
    }
  };

  // ENROLL
  const handleEnroll = async (moduleId) => {
    try {
      await enrollModule(studentId, moduleId);
      loadDashboard();
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompleteLesson = async (lessonId) => {
    try {
      console.log("STUDENT ID:", studentId);
      await completeLesson(studentId, lessonId);

      // update global
      setGlobalCourses((prev) =>
        prev.map((course) => ({
          ...course,
          lessons: course.lessons.map((lesson) =>
            lesson.id === lessonId ? { ...lesson, completed: true } : lesson,
          ),
        })),
      );

      // update assigned
      setAssignedCourses((prev) =>
        prev.map((course) => ({
          ...course,
          lessons: course.lessons.map((lesson) =>
            lesson.id === lessonId ? { ...lesson, completed: true } : lesson,
          ),
        })),
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[url('/student-bg.jpg')] bg-cover bg-center scale-110 blur-[2px]" />
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-indigo-900/60 to-black" />

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-[1700px] mx-auto px-12 py-14 text-white">
        {/*  HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-14">
          {/* LEFT SIDE */}
          <div>
            <h1
              className="text-5xl font-bold 
          bg-gradient-to-r from-indigo-400 to-purple-500 
          bg-clip-text text-transparent"
            >
              EDUPRIME STUDENT DASHBOARD (eLMS)
            </h1>

            <p className="mt-3 text-lg text-white/90">
              Welcome,{" "}
              <span className="font-semibold">
                {localStorage.getItem("name")}
              </span>
            </p>

            <p className="text-sm text-white/60">Student ID: {studentId}</p>
          </div>

          {/* RIGHT SIDE */}
          <button
            onClick={() => {
              localStorage.clear();
              window.location.href = "/";
            }}
            className="px-6 py-2 rounded-xl 
          bg-gradient-to-r from-red-500 to-pink-600 
          hover:scale-105 transition shadow-lg"
          >
            Logout
          </button>
        </div>

        {/* GLOBAL COURSES */}
        <h2 className="text-2xl font-semibold text-white/80 mb-8">
          Global Courses
        </h2>

        <div className="space-y-12">
          {globalCourses.map((course) => {
            const progress = calculateProgress(course.lessons);

            return (
              <div
                key={course.id}
                className="w-full rounded-2xl p-10 
              bg-white/20 backdrop-blur-xl border border-white/30 shadow-xl"
              >
                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <h3 className="text-2xl font-semibold">
                    {course.module?.title}
                  </h3>

                  <button
                    onClick={() => handleEnroll(course.id)}
                    className="px-5 py-2 rounded-lg text-sm 
                  bg-gradient-to-r from-indigo-500 to-purple-600"
                  >
                    Enroll
                  </button>
                </div>

                {/* PROGRESS */}
                <div className="mt-7 max-w-3xl">
                  <p className="text-lg mb-3">Progress: {progress}%</p>

                  <div className="w-full bg-white/10 rounded-full h-3">
                    <div
                      className="h-3 rounded-full 
                    bg-gradient-to-r from-indigo-400 to-purple-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* LESSONS */}
                <div className="mt-8 space-y-4">
                  {course.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="p-6 rounded-xl 
                    bg-white/10 border border-white/20
                    flex flex-col md:flex-row md:items-center md:justify-between gap-5"
                    >
                      <p className="text-lg">{lesson.title}</p>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={lesson.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 text-sm rounded-md bg-indigo-600"
                        >
                          Watch
                        </a>

                        <button
                          onClick={() => handleCompleteLesson(lesson.id)}
                          disabled={lesson.completed}
                          className="px-4 py-2 text-sm rounded-md bg-blue-600"
                        >
                          {lesson.completed ? "Completed" : "Mark Complete"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* ASSIGNED COURSES */}
        <h2 className="text-2xl font-semibold text-white/80 mt-20 mb-8">
          Assigned Courses
        </h2>

        <div className="space-y-12">
          {assignedCourses.map((course) => {
            const progress = calculateProgress(course.lessons);

            return (
              <div
                key={course.moduleId}
                className="w-full rounded-2xl p-10 
              bg-white/20 backdrop-blur-xl border border-white/30 shadow-xl"
              >
                <h3 className="text-2xl font-semibold">
                  {course.module?.title || course.title}
                </h3>

                {/* PROGRESS */}
                <div className="mt-7 max-w-3xl">
                  <p className="text-lg mb-3">Progress: {progress}%</p>

                  <div className="w-full bg-white/10 rounded-full h-3">
                    <div
                      className="h-3 rounded-full 
                    bg-gradient-to-r from-indigo-400 to-purple-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* LESSONS */}
                <div className="mt-8 space-y-4">
                  {course.lessons.map((lesson) => (
                    <div
                      key={lesson.id}
                      className="p-6 rounded-xl 
                    bg-white/10 border border-white/20
                    flex flex-col md:flex-row md:items-center md:justify-between gap-5"
                    >
                      <p className="text-lg">{lesson.title}</p>

                      <div className="flex flex-wrap gap-3">
                        <a
                          href={lesson.videoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 text-sm rounded-md bg-indigo-600"
                        >
                          Watch
                        </a>

                        <button
                          onClick={() => handleCompleteLesson(lesson.id)}
                          disabled={lesson.completed}
                          className="px-4 py-2 text-sm rounded-md bg-blue-600"
                        >
                          {lesson.completed ? "Completed" : "Mark Complete"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
export default StudentDashboard;
