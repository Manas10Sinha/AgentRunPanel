function TaskCard({ task }) {
  const getStatusStyle = (status) => {
    switch (status) {
      case "running":
        return "bg-blue-100 text-blue-600";
      case "complete":
        return "bg-green-100 text-green-600";
      case "failed":
        return "bg-red-100 text-red-600";
      case "cancelled":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-500";
    }
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-md transition">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-gray-800">{task.label}</h3>

        <span
          className={`text-xs px-2 py-1 rounded-full ${getStatusStyle(
            task.status,
          )}`}
        >
          {task.status}
        </span>
      </div>

      {task.depends_on?.length > 0 && (
        <p className="text-xs text-gray-400 mt-1">
          Depends on: {task.depends_on.join(", ")}
        </p>
      )}

      {task.history?.length > 1 && (
        <p className="text-xs text-gray-400 mt-1">{task.history.join(" → ")}</p>
      )}

      <div className="mt-2 space-y-1">
        {task.toolCalls.map((tool, i) => (
          <p
            key={i}
            className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded"
          >
            🔧 {tool}
          </p>
        ))}
      </div>

      <div className="mt-2 space-y-1">
        {task.toolResults?.map((res, i) => (
          <p
            key={i}
            className="text-xs bg-purple-50 text-purple-600 px-2 py-1 rounded"
          >
            📊 {res}
          </p>
        ))}
      </div>

      <div className="mt-2 space-y-1">
        {task.outputs.map((out, i) => (
          <p
            key={i}
            className={`text-xs px-2 py-1 rounded ${
              out.is_final
                ? "bg-green-50 text-green-700 font-semibold"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            📄 {out.content}
          </p>
        ))}
      </div>

      {task.status === "cancelled" && (
        <p className="text-xs text-yellow-600 mt-2">⚠️ {task.reason}</p>
      )}

      {task.status === "failed" && (
        <p className="text-xs text-red-600 mt-2">❌ {task.error}</p>
      )}
    </div>
  );
}

export default TaskCard;
