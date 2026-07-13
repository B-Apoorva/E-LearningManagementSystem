import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import axios from "axios";

function ModuleLessons() {
  const { id } = useParams();

  const [lessons, setLessons] = useState([]);

  const [lessonForm, setLessonForm] = useState({
    title: "",
    description: "",
    videoUrl: "",
    orderIndex: 1,
  });

  useEffect(() => {
    fetchLessons();
  }, [id]);

  const fetchLessons = async () => {
    const res = await axios.get(
      `http://localhost:8080/api/student/lessons/${id}`,
    );
    setLessons(res.data || []);
  };

  const addLesson = async () => {
    try {
      await axios.post(
        `http://localhost:8080/api/mentor/modules/${id}/lessons`,
        {
          ...lessonForm,
        },
      );

      setLessonForm({
        title: "",
        description: "",
        videoUrl: "",
        orderIndex: 1,
      });

      fetchLessons();
    } catch (err) {
      console.error(err);
      alert("Error adding lesson");
    }
  };

  const deleteLesson = async (lessonId) => {
    await axios.delete(`http://localhost:8080/api/mentor/lessons/${lessonId}`);
    fetchLessons();
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-xl font-bold mb-4">Lessons</h1>

        {/* Add Lesson Form */}
        <div className="bg-white p-4 rounded shadow mb-6">
          <input
            placeholder="Title"
            value={lessonForm.title}
            className="border p-2 mb-2 w-full"
            onChange={(e) =>
              setLessonForm({ ...lessonForm, title: e.target.value })
            }
          />

          <input
            placeholder="Description"
            value={lessonForm.description}
            className="border p-2 mb-2 w-full"
            onChange={(e) =>
              setLessonForm({ ...lessonForm, description: e.target.value })
            }
          />

          <input
            placeholder="Video URL"
            value={lessonForm.videoUrl}
            className="border p-2 mb-2 w-full"
            onChange={(e) =>
              setLessonForm({ ...lessonForm, videoUrl: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Order"
            value={lessonForm.orderIndex}
            className="border p-2 mb-2 w-full"
            onChange={(e) =>
              setLessonForm({
                ...lessonForm,
                orderIndex: parseInt(e.target.value),
              })
            }
          />

          <button
            onClick={addLesson}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Add Lesson
          </button>
        </div>

        {/* Lesson List */}
        {lessons.map((l) => (
          <div
            key={l.id}
            className="border p-3 mb-2 rounded flex justify-between"
          >
            <div>
              <h3 className="font-bold">{l.title}</h3>
              <p className="text-sm text-gray-600">{l.description}</p>
              <a
                href={l.videoUrl}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 text-sm"
              >
                Watch Video
              </a>
            </div>

            <button onClick={() => deleteLesson(l.id)} className="text-red-500">
              Delete
            </button>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default ModuleLessons;
