import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  //states

  const [users, setUsers] = useState([]);
  const [modules, setModules] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [mentors, setMentors] = useState([]);

  // module
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // lesson
  const [lessonTitle, setLessonTitle] = useState("");
  const [videoUrl, setVideoUrl] = useState("");
  const [selectedModuleId, setSelectedModuleId] = useState("");
  const navigate = useNavigate();
  const adminName = localStorage.getItem("name");
  const adminId = localStorage.getItem("userId");

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  //for fetching the data
  const fetchData = async () => {
    try {
      const usersRes = await api.get("/admin/users");

      const modulesRes = await api.get("/admin/modules");

      const mentorsRes = await api.get("/admin/mentors");

      setUsers(usersRes.data || []);

      setModules(modulesRes.data || []);

      setMentors(mentorsRes.data || []);
    } catch (error) {
      console.error("FETCH ERROR:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  //for fetching the lessons

  const fetchLessons = async (moduleId) => {
    try {
      setSelectedModuleId(moduleId);

      const res = await api.get(`/student/lessons/${moduleId}`);

      setLessons(res.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  //for creating module

  const handleCreateModule = async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Fill all fields");

      return;
    }

    try {
      await api.post("/admin/modules", {
        title,
        description,
      });

      alert("Module created");

      setTitle("");
      setDescription("");

      fetchData();
    } catch (error) {
      console.error(error);

      alert("Error creating module");
    }
  };

  //for creating lesson

  const handleCreateLesson = async (e) => {
    e.preventDefault();

    if (!selectedModuleId) {
      alert("Select module");
      return;
    }

    if (!lessonTitle.trim() || !videoUrl.trim()) {
      alert("Enter lesson title and video URL");
      return;
    }

    try {
      await createLesson(Number(selectedModuleId), {
        title: lessonTitle,
        videoUrl: videoUrl,
      });

      alert("Lesson created");

      setLessonTitle("");
      setVideoUrl("");

      fetchLessons(Number(selectedModuleId));
    } catch (error) {
      console.error(error?.response?.data || error);
      alert(error?.response?.data?.message || "Error creating lesson");
    }
  };

  //For deleting module

  const handleDeleteModule = async (id) => {
    if (!window.confirm("Delete module?")) return;

    try {
      await api.delete(`/admin/modules/${id}`);

      fetchData();
    } catch (error) {
      console.error(error);
    }
  };

  //To delete lesson

  const handleDeleteLesson = async (lessonId) => {
    if (!window.confirm("Delete lesson?")) return;

    try {
      await api.delete(`/admin/lessons/${lessonId}`);

      fetchLessons(selectedModuleId);
    } catch (error) {
      console.error(error);
    }
  };
  //user active and inactive status
  const handleToggleUser = async (id) => {
    try {
      await api.put(`/admin/users/${id}`);

      fetchData();
    } catch (error) {
      console.error(error);

      alert("Toggle failed");
    }
  };
  {
    /*For Assigning Mentor To Students*/
  }

  const assignMentor = async (studentId, mentorId) => {
    try {
      await api.post("/admin/assign-mentor", {
        studentId,
        mentorId,
      });

      alert("Mentor assigned");

      fetchData();
    } catch (error) {
      console.error(error);

      alert("Assignment failed");
    }
  };

  <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition">
    <h2 className="text-2xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
      Assign Mentor
    </h2>

    {users
      .filter((u) => u.role === "STUDENT")
      .map((student) => (
        <div
          key={student.id}
          className="flex items-center justify-between border-b py-4"
        >
          {/* Student Info */}
          <div>
            <p className="font-semibold">{student.name}</p>

            <p className="text-base text-gray-500">{student.email}</p>
          </div>

          {/* Mentor Dropdown */}
          <select
            //className="p-2 rounded  text-gray-900 border border-gray-300 text-lg"
            className="p-3 rounded-xl  bg-blue-900/70 text-amber-200 border border-white/20 backdrop-blur-md text-lg"
            defaultValue=""
            onChange={(e) => assignMentor(student.id, e.target.value)}
          >
            <option value="">Select Mentor</option>

            {mentors.map((mentor) => (
              <option key={mentor.id} value={mentor.id}>
                {mentor.name}
              </option>
            ))}
          </select>
        </div>
      ))}
  </div>;

  {
    /* Mentors List */
  }

  <div className="bg-blue/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition">
    <h2 className="text-2xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
      Mentors
    </h2>

    {mentors.length === 0 ? (
      <p>No mentors found</p>
    ) : (
      mentors.map((mentor) => (
        <div
          key={mentor.id}
          onClick={() => navigate(`/admin/mentor/${mentor.id}/students`)}
          className="cursor-pointer border p-4 rounded mb-3 hover:bg-gray-100 transition"
        >
          <p className="font-semibold">{mentor.name}</p>

          <p className="text-base text-gray-500">{mentor.email}</p>
        </div>
      ))
    )}
  </div>;

  return (
    <DashboardLayout>
      <div className="relative min-h-screen overflow-hidden bg-purple-300">
        <div className="absolute inset-0 bg-[url('/admin-bg.jpg')] bg-cover bg-center scale-110 blur-[2px]" />
        <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />

        <div className="relative z-10 p-8 space-y-10 text-white">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1
                className="text-5xl font-bold 
            bg-gradient-to-r from-purple-400 to-pink-500 
            bg-clip-text text-transparent"
              >
                EDUPRIME ADMIN DASHBOARD (eLMS)
              </h1>

              <p className="mt-3 text-lg text-white/90">
                Welcome,{" "}
                <span className="font-semibold">{adminName || "Admin"}</span>
              </p>

              <p className="text-sm text-white/60">Admin ID: {adminId}</p>
            </div>

            {/* RIGHT */}
            <button
              onClick={handleLogout}
              className="px-6 py-2 rounded-xl 
            bg-gradient-to-r from-red-500 to-pink-600 
            hover:scale-105 transition shadow-lg"
            >
              Logout
            </button>
          </div>

          {/*  CREATE MODULE */}
          <form
            onSubmit={handleCreateModule}
            className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-xl"
          >
            <h2 className="text-2xl font-bold mb-6">Create Module</h2>

            <input
              className="w-full h-11 px-4 mb-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Module Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
              className="w-full h-11 px-4 mb-3 rounded-xl bg-white/10 border border-white/20"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button className="bg-gradient-to-r from-indigo-500 to-purple-600 px-5 py-2 rounded-lg">
              Create Module
            </button>
          </form>

          <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Users</h2>

            {users.length === 0 ? (
              <p>No users found</p>
            ) : (
              users.map((u) => (
                <div
                  key={u.id}
                  className="flex justify-between items-center border-b py-3"
                >
                  <div>
                    <p className="font-semibold">{u.name}</p>
                    <p className="text-sm text-white/70">{u.role}</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <span>{u.active ? "Active" : "Inactive"}</span>

                    <button
                      onClick={() => handleToggleUser(u.id)}
                      className={
                        u.active
                          ? "px-4 py-2 bg-red-500 rounded"
                          : "px-4 py-2 bg-green-500 rounded"
                      }
                    >
                      {u.active ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* ASSIGN MENTOR */}
          <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Assign Mentor</h2>

            {users
              .filter((u) => u.role === "STUDENT")
              .map((student) => (
                <div key={student.id} className="flex items-center gap-4 mb-4">
                  <div className="w-56">{student.name}</div>

                  <select
                    className="p-2 rounded bg-white/10 border border-white/20"
                    onChange={(e) => assignMentor(student.id, e.target.value)}
                  >
                    <option value="">Select Mentor</option>

                    {mentors.map((mentor) => (
                      <option key={mentor.id} value={mentor.id}>
                        {mentor.name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
          </div>

          {/* MENTORS */}
          <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Mentors</h2>

            {mentors.map((mentor) => (
              <div
                key={mentor.id}
                onClick={() => navigate(`/admin/mentor/${mentor.id}/students`)}
                className="cursor-pointer p-4 border rounded mb-3 hover:bg-white/10"
              >
                <p className="font-semibold">{mentor.name}</p>
                <p className="text-sm text-white/70">{mentor.email}</p>
              </div>
            ))}
          </div>

          {/* MODULES*/}
          <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-2xl p-6 shadow-xl">
            <h2 className="text-2xl font-bold mb-6">Modules</h2>

            {modules.map((m) => (
              <div key={m.id} className="border rounded p-4 mb-4">
                <div className="flex justify-between">
                  <div>
                    <h3 className="text-lg font-semibold">{m.title}</h3>
                    <p className="text-white/80">{m.description}</p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => fetchLessons(m.id)}
                      className="bg-indigo-500 px-3 py-1 rounded"
                    >
                      View
                    </button>

                    <button
                      onClick={() => handleDeleteModule(m.id)}
                      className="bg-red-500 px-3 py-1 rounded"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                {/* {selectedModuleId == m.id && (
                  <div className="mt-4 ml-4">
                    {lessons.map((l) => (
                      <div
                        key={l.id}
                        className="flex justify-between border p-3 mb-2 rounded"
                      >
                        <span>{l.title}</span>

                        <div className="flex gap-2">
                          <a
                            href={l.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-green-500 text-white px-3 py-1 rounded"
                          >
                            Open
                          </a>

                          <button
                            onClick={() => handleDeleteLesson(l.id)}
                            className="bg-red-500 px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )} */}
                {selectedModuleId == m.id && (
                  <div className="mt-4 ml-4 space-y-4">
                    {/* LESSON LIST */}
                    {lessons.map((l) => (
                      <div
                        key={l.id}
                        className="flex justify-between border p-3 rounded"
                      >
                        <span>{l.title}</span>

                        <div className="flex gap-2">
                          <a
                            href={l.videoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-green-500 text-white px-3 py-1 rounded"
                          >
                            Open
                          </a>

                          <button
                            onClick={() => handleDeleteLesson(l.id)}
                            className="bg-red-500 px-3 py-1 rounded"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}

                    {/*  ADD LESSON FORM (PASTE HERE) */}
                    <form
                      onSubmit={handleCreateLesson}
                      className="p-4 rounded-xl bg-white/10 border border-white/20"
                    >
                      <h4 className="text-lg font-semibold mb-3">Add Lesson</h4>

                      {/* Lesson Title */}
                      <input
                        type="text"
                        placeholder="Lesson Title"
                        value={lessonTitle}
                        onChange={(e) => setLessonTitle(e.target.value)}
                        className="w-full mb-3 px-3 py-2 rounded bg-white/10 border border-white/20"
                      />

                      {/* Video URL */}
                      <input
                        type="text"
                        placeholder="Video URL"
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                        className="w-full mb-3 px-3 py-2 rounded bg-white/10 border border-white/20"
                      />

                      {/* Submit */}
                      <button
                        type="submit"
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-2 rounded"
                      >
                        Add Lesson
                      </button>
                    </form>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminDashboard;
