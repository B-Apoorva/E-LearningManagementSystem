import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAssignedCourses } from "../../services/studentService";

const StudentProgress = () => {
  const { studentId } = useParams();

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getAssignedCourses(studentId);

      console.log("Assigned Courses:", data);

      setCourses(data || []);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-gray-100 p-6">
      <h1 className="text-4xl font-bold text-blue-700 mb-2">
        Student Progress Dashboard
      </h1>

      <p className="text-gray-600 mb-6">Student ID: {studentId}</p>

      <div className="space-y-6">
        {courses.map((course) => {
          const module = course.module;

          const lessons = module?.lessons || [];
          const progress = module?.progressPercentage || 0;

          return (
            <div key={course.id} className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-purple-700 mb-2">
                {module?.title}
              </h2>

              <p className="text-gray-600 mb-5">{module?.description}</p>

              <div className="mb-6">
                <p className="font-semibold mb-2">Progress: {progress}%</p>

                <div className="w-full bg-gray-200 rounded-full h-4">
                  <div
                    className="bg-green-500 h-4 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <h3 className="text-xl font-semibold mb-4">Lessons</h3>

              <div className="space-y-4">
                {lessons.length > 0 ? (
                  lessons.map((lesson) => (
                    <div key={lesson.id} className="border rounded-lg p-4">
                      <h4 className="font-semibold">{lesson.title}</h4>

                      <a
                        href={lesson.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-blue-600 underline"
                      >
                        Watch Video
                      </a>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No lessons available</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StudentProgress;
