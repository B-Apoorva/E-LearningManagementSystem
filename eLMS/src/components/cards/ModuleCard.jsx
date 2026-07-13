function ModuleCard({ module, onManage }) {
  return (
    <div className="p-5 rounded-xl shadow bg-white border border-gray-200 hover:shadow-lg transition">
      <h2 className="text-lg font-semibold">{module.title}</h2>

      <p className="text-gray-600 text-sm mt-2">{module.description}</p>

      <div className="flex justify-between items-center mt-4">
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            module.active
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-600"
          }`}
        >
          {module.active ? "Active" : "Inactive"}
        </span>

        <button
          onClick={() => onManage(module.id)}
          className="text-indigo-600 text-sm hover:underline"
        >
          Manage →
        </button>
      </div>
    </div>
  );
}

export default ModuleCard;
