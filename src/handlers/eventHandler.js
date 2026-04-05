export const handleEvent = (setRun, setTasks, setFinalOutput) => (event) => {
  switch (event.type) {
    case "run_started":
      setRun({
        query: event.query,
        status: "running",
        startTime: Date.now(),
        thoughts: [],
      });
      break;

    case "agent_thought":
      if (event.task_id === "coordinator") {
        setRun((prev) => ({
          ...prev,
          thoughts: [...(prev.thoughts || []), event.thought],
        }));
      } else {
        setTasks((prev) => {
          const t = prev[event.task_id];
          if (!t) return prev;

          return {
            ...prev,
            [event.task_id]: {
              ...t,
              thoughts: [...(t.thoughts || []), event.thought],
            },
          };
        });
      }
      break;

    case "task_spawned":
      setTasks((prev) => ({
        ...prev,
        [event.task_id]: {
          id: event.task_id,
          label: event.label,
          status: "running",
          outputs: [],
          toolCalls: [],
          toolResults: [],
          history: ["running"],
          parallel_group: event.parallel_group,
          depends_on: event.depends_on,
        },
      }));
      break;

    case "tool_call":
      setTasks((prev) => {
        const t = prev[event.task_id];
        if (!t) return prev;

        return {
          ...prev,
          [event.task_id]: {
            ...t,
            toolCalls: [...t.toolCalls, event.tool],
          },
        };
      });
      break;

    case "tool_result":
      setTasks((prev) => {
        const t = prev[event.task_id];
        if (!t) return prev;

        return {
          ...prev,
          [event.task_id]: {
            ...t,
            toolResults: [...(t.toolResults || []), event.output_summary],
          },
        };
      });
      break;

    case "partial_output":
      setTasks((prev) => {
        const t = prev[event.task_id];
        if (!t) return prev;

        return {
          ...prev,
          [event.task_id]: {
            ...t,
            outputs: [
              ...t.outputs,
              {
                content: event.content,
                is_final: event.is_final,
              },
            ],
          },
        };
      });
      break;

    case "task_update":
      setTasks((prev) => {
        const t = prev[event.task_id];
        if (!t) return prev;

        return {
          ...prev,
          [event.task_id]: {
            ...t,
            status: event.status,
            history: [...t.history, event.status],
            error: event.error,
            reason: event.reason,
          },
        };
      });
      break;

    case "run_complete":
      // 1. Mark run complete
      setRun((prev) => ({ ...prev, status: "complete" }));

      // 2. Fix all tasks still "running"
      setTasks((prev) => {
        const updated = { ...prev };

        Object.keys(updated).forEach((taskId) => {
          const task = updated[taskId];

          if (task.status === "running") {
            updated[taskId] = {
              ...task,
              status: "cancelled",
              reason: "Run completed before task finished",
              history: [...task.history, "cancelled"],
            };
          }
        });

        return updated;
      });

      // 3. Set final output
      setFinalOutput(event.output.summary);

      break;

    case "run_error":
      setRun((prev) => ({
        ...prev,
        status: "failed",
        error: event.message,
      }));
      break;

    default:
      break;
  }
};
