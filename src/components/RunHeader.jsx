import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";

function RunHeader({ run, setStart }) {
  const [time, setTime] = useState(0);

  useEffect(() => {
    if (!run || run.status === "complete") return;

    const interval = setInterval(() => {
      setTime(Date.now() - run.startTime);
    }, 1000);

    return () => clearInterval(interval);
  }, [run]);

  if (!run) {
    return (
      <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center justify-center space-y-4">
        <h2 className="text-xl font-semibold text-center">
          Comparative R&D Analysis (Tesla, Amazon, Netflix, Google)
        </h2>

        <button
          onClick={() => setStart(true)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
        >
          🚀 Analyze
        </button>
      </div>
    );
  }
  {
    run?.status === "failed" && (
      <p className="text-red-600 text-sm">❌ {run.error}</p>
    );
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow space-y-3">
      <div className="flex justify-between items-center">
        <h2 className="font-semibold text-lg">{run.query}</h2>

        {run.status !== "complete" && (
          <div className="flex items-center text-blue-500">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}
      </div>

      <div className="flex justify-between text-sm">
        <span className="text-green-600 capitalize font-medium">
          {run.status}
        </span>

        <span className="text-gray-500">⏱ {Math.floor(time / 1000)}s</span>
      </div>

      {run.thoughts?.length > 0 && (
        <details className="text-xs text-gray-600 bg-gray-50 p-2 rounded">
          <summary className="cursor-pointer font-medium">
            💭 Agent Reasoning
          </summary>

          <div className="mt-1 space-y-1">
            {run.thoughts.map((t, i) => (
              <p key={i}>• {t}</p>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

export default RunHeader;
