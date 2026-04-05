import { useState, useEffect } from "react";
import RunHeader from "./components/RunHeader";

import { startMockRun } from "./mock/emitter";
import TaskList from "./components/TaskList";
import FinalOutput from "./components/FinalOutput";
import { handleEvent } from "./handlers/eventHandler";

function App() {
  const [start, setStart] = useState(false);
  const [run, setRun] = useState(null);
  const [tasks, setTasks] = useState({});
  const [finalOutput, setFinalOutput] = useState(null);

  useEffect(() => {
    if (start) {
      const eventHandler = handleEvent(setRun, setTasks, setFinalOutput);

      startMockRun(eventHandler);
    }
  }, [start]);

  return (
    <div className="min-h-screen bg-gray-100 p-6 border-2 border-gray-300 rounded-lg">
      <div className="max-w-4xl mx-auto space-y-4 ">
        <RunHeader run={run} setStart={setStart} />
        {start && (
          <div className="bg-white p-5 rounded-xl shadow space-y-4">
            <h2 className="text-lg font-semibold text-gray-700">
              ⚡ Parallel Task Execution (Async Simulation)
            </h2>

            {Object.keys(tasks).length === 0 ? (
              <p className="text-gray-500 text-sm">Initializing tasks...</p>
            ) : (
              <TaskList tasks={tasks} />
            )}
          </div>
        )}
        <FinalOutput output={finalOutput} />
      </div>
    </div>
  );
}

export default App;
