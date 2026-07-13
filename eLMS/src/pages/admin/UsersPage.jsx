import { useEffect, useState } from "react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getUsers, toggleUserStatus } from "../../services/adminService";

function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleToggle = async (id) => {
    try {
      await toggleUserStatus(id);
      fetchUsers(); //  to refresh
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      {/* User page title */}
      <h1
        className="text-2xl font-bold mb-6
                   bg-gradient-to-r from-pink-700 via-purple-800 to-gray-800
                   bg-clip-text text-transparent"
      >
        Users Management
      </h1>

      {/* Users List */}
      <div className="bg-white/30 backdrop-blur-md border border-white/30 p-6 rounded-xl shadow-lg">
        {users.length === 0 ? (
          <p className="text-gray-600">No users found</p>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="flex justify-between items-center border-b py-4"
            >
              <div>
                <h3 className="font-semibold text-lg">{user.name}</h3>

                <p className="text-gray-600 text-sm">{user.email}</p>

                <p className="text-sm text-indigo-700">{user.role}</p>
              </div>

              <button
                onClick={() => handleToggle(user.id)}
                className={`px-4 py-2 rounded-lg text-white
                  ${user.active ? "bg-red-600" : "bg-green-600"}`}
              >
                {user.active ? "Deactivate" : "Activate"}
              </button>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}

export default UsersPage;
