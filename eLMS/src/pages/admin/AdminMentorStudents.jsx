import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getStudentsByMentor } from "../../services/adminService";

function AdminMentorStudents() {
  const { mentorId } = useParams();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);

  useEffect(() => {
    if (mentorId) {
      fetchStudents();
    }
  }, [mentorId]);

  const fetchStudents = async () => {
    try {
      const data = await getStudentsByMentor(Number(mentorId));
      setStudents(data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6 text-black">Mentor Students</h1>

        <div className="grid gap-4">
          {students.length === 0 ? (
            <p className="text-black">No students assigned</p>
          ) : (
            students.map((student) => (
              <div
                key={student.id}
                className="border p-4 rounded shadow bg-white text-gray-900 flex justify-between items-center"
              >
                <div>
                  <h2 className="font-semibold text-lg">{student.name}</h2>

                  <p className="text-sm text-gray-600">{student.email}</p>
                </div>

                <button
                  onClick={() => navigate(`/mentor/student-view/${student.id}`)} //navigate(`/mentor/student/${student.id}`)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
                >
                  View Progress
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}

export default AdminMentorStudents;
