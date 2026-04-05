import TaskCard from "./TaskCard";

function TaskList({ tasks }) {
  const groups = {};

  Object.values(tasks).forEach((task) => {
    const key = task.parallel_group || task.id;

    if (!groups[key]) {
      groups[key] = [];
    }

    groups[key].push(task);
  });

  return (
    <div className="space-y-6">
      {Object.entries(groups).map(([groupId, groupTasks]) => (
        <div
          key={groupId}
          className="border rounded-xl p-4 bg-gray-50 shadow-sm"
        >
          {groupTasks.length > 1 && (
            <p className="text-xs text-gray-500 mb-3 font-semibold">
              ⚡ Parallel Execution Group
            </p>
          )}

          <div
            className={`grid gap-4 ${
              groupTasks.length > 1
                ? "grid-cols-2 md:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {groupTasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TaskList;
