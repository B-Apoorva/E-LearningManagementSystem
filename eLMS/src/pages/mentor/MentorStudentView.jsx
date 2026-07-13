import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import { getStudentProgress } from "../../services/mentorService";

function MentorStudentView() {
  const { id } = useParams();

  const [modules, setModules] = useState([]);

  useEffect(() => {
    if (id) {
      fetchData();
    }
  }, [id]);

  const fetchData = async () => {
    try {
      const response = await getStudentProgress(id);

      console.log("API Response:", response);

      setModules(response || []);
    } catch (err) {
      console.error(err);
      setModules([]);
    }
  };

  return (
    <DashboardLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Student Progress</h1>

        {modules.length === 0 ? (
          <p className="text-gray-700">No modules available</p>
        ) : (
          modules.map((module) => (
            <div
              key={module.moduleId}
              className="border rounded-xl p-6 mb-6 shadow-lg bg-white text-gray-900"
            >
              <h2 className="text-xl font-bold text-gray-800">
                {module.moduleName}
              </h2>

              <p className="mt-2">
                Progress: {module.progressPercentage || 0}%
              </p>

              <div className="w-full bg-gray-300 h-3 rounded mt-2">
                <div
                  className="bg-green-500 h-3 rounded"
                  style={{
                    width: `${module.progressPercentage || 0}%`,
                  }}
                />
              </div>
            </div>
          ))
        )}
      </div>
    </DashboardLayout>
  );
}

export default MentorStudentView;

// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import DashboardLayout from "../../components/layout/DashboardLayout";
// import { getStudentProgress } from "../../services/mentorService";

// function MentorStudentView() {
//   const { id } = useParams();

//   const [modules, setModules] = useState([]);
//   console.log("Modules State:", modules);

//   // useEffect(() => {
//   //   fetchData();
//   // }, []);
//   useEffect(() => {
//     if (id) {
//       fetchData();
//     }
//   }, [id]);

//   // const fetchData = async () => {
//   //   try {
//   //     const response = await getStudentProgress(id);
//   //     console.log("Full Response:", response);

//   //     // const assignedModules = response.assigned || [];
//   //     // console.log("Assigned Modules:", assignedModules);

//   //     setModules(assignedModules);
//   //   } catch (err) {
//   //     console.error(err);
//   //   }
//   // };

//   const fetchData = async () => {
//     try {
//       //const response = await getStudentProgress(id);
//       // console.log("Full Response:", response);

//       // const allModules = [
//       //   ...(response.global || []),
//       //   ...(response.assigned || []),
//       //   ...(response.self || []),
//       // ];
//       //setModules(allModules);
//       const response = await getStudentProgress(id);

//       setModules(response || []);
//     } catch (err) {
//       console.error(err);
//       setModules([]);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="p-6">
//         <h1 className="text-2xl font-bold mb-6">Student Progress</h1>

//         {modules.length === 0 ? (
//           <p className="text-gray-700">No modules available</p>
//         ) : (
//           modules.map((module) => (
//             <div
//               key={module.id}
//               className="border rounded-xl p-6 mb-6 shadow-lg bg-white text-gray-900"
//             >
//               <h2 className="text-xl font-bold text-gray-800">
//                 {module.title}
//               </h2>

//               <p className="mt-2">Progress: {module.progress || 0}%</p>

//               <div className="w-full bg-gray-300 h-3 rounded mt-2">
//                 <div
//                   className="bg-green-500 h-3 rounded"
//                   style={{
//                     width: `${module.progress || 0}%`,
//                   }}
//                 />
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </DashboardLayout>
//   );
// }

// export default MentorStudentView;
