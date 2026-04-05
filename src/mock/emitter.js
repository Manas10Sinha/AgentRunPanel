// export function startMockRun(emit) {
//   const delay = (ms) => new Promise((res) => setTimeout(res, ms));

//   // 🔹 Analytical Task Definitions
//   const tasks = [
//     {
//       id: "t1",
//       label: "Extract Tesla R&D (Form 10-K)",
//       group: "g1",
//       depends_on: [],
//     },
//     {
//       id: "t2",
//       label: "Analyze Amazon AWS R&D Allocation",
//       group: "g1",
//       depends_on: [],
//     },
//     {
//       id: "t3",
//       label: "Audit Google 'Other Bets' Spend",
//       group: "g1",
//       depends_on: [],
//     },

//     {
//       id: "t4",
//       label: "Cross-Company R&D Intensity Comparison",
//       group: "g2",
//       depends_on: ["g1"],
//     },
//   ];

//   const completed = new Set();

//   // 🔹 Run Start
//   emit({
//     type: "run_started",
//     query:
//       "Comparative R&D Intensity Analysis: TSLA, AMZN, NFLX, GOOGL (FY19–FY23)",
//   });

//   // 🔹 High-level reasoning
//   emit({
//     type: "agent_thought",
//     task_id: "coordinator",
//     thought:
//       "Decomposing query into parallel financial extraction and analysis tasks...",
//   });

//   // 🔥 TASK EXECUTION
//   const runTask = async (task) => {
//     emit({
//       type: "task_spawned",
//       task_id: task.id,
//       label: task.label,
//       parallel_group: task.group,
//       depends_on: task.depends_on,
//     });

//     await delay(600);

//     // 🔹 Tool selection (analytical tools)
//     const toolMap = {
//       t1: "SEC EDGAR Parser (10-K Footnotes)",
//       t2: "Bloomberg API (Segmented Financials)",
//       t3: "FactSet Fundamentals (R&D Multiples)",
//       t4: "Internal Aggregation Engine",
//     };

//     emit({
//       type: "tool_call",
//       task_id: task.id,
//       tool: toolMap[task.id],
//     });

//     await delay(900);

//     // 🔥 FAILURE + RETRY (Analytical tone)
//     if (task.id === "t2" && !completed.has("t2_retry")) {
//       emit({
//         type: "task_update",
//         task_id: task.id,
//         status: "failed",
//         error: "Bloomberg API rate limit exceeded",
//       });

//       emit({
//         type: "agent_thought",
//         task_id: task.id,
//         thought:
//           "Primary data source throttled. Switching to secondary dataset...",
//       });

//       await delay(1200);

//       emit({
//         type: "task_update",
//         task_id: task.id,
//         status: "running",
//       });

//       completed.add("t2_retry");
//     }

//     // 🔥 CANCELLATION (Analytical reasoning)
//     if (task.id === "t3") {
//       await delay(700);

//       emit({
//         type: "task_update",
//         task_id: task.id,
//         status: "cancelled",
//         reason:
//           "Sufficient signal obtained from peer companies; marginal utility low",
//       });

//       return;
//     }

//     // 🔹 Tool Result (quantitative)
//     const resultsMap = {
//       t1: "Tesla FY23 R&D: $3.96B (14.2% of revenue)",
//       t2: "Amazon AWS R&D efficiency ratio: 0.22",
//       t3: "Google 'Other Bets' variance high",
//       t4: "Cross-company normalization complete",
//     };

//     emit({
//       type: "tool_result",
//       task_id: task.id,
//       output_summary: resultsMap[task.id],
//     });

//     await delay(900);

//     // 🔹 Analytical Output
//     const insightsMap = {
//       t1: "Tesla exhibits aggressive R&D scaling driven by AI + FSD initiatives",
//       t2: "Amazon maintains consistent R&D efficiency despite scale",
//       t4: "Tesla leads in R&D intensity; Netflix prioritizes content over tech",
//     };

//     emit({
//       type: "partial_output",
//       task_id: task.id,
//       content: insightsMap[task.id] || "Analysis complete",
//       is_final: true,
//     });

//     await delay(400);

//     emit({
//       type: "task_update",
//       task_id: task.id,
//       status: "complete",
//     });

//     completed.add(task.id);
//   };

//   // 🔹 Grouping
//   const groupMap = {};
//   tasks.forEach((t) => {
//     if (!groupMap[t.group]) groupMap[t.group] = [];
//     groupMap[t.group].push(t);
//   });

//   // 🔥 Dependency-aware execution
//   const run = async () => {
//     const executedGroups = new Set();

//     while (executedGroups.size < Object.keys(groupMap).length) {
//       const readyGroups = [];

//       for (const group in groupMap) {
//         if (executedGroups.has(group)) continue;

//         const deps = groupMap[group][0].depends_on || [];

//         const isReady = deps.every(
//           (dep) => executedGroups.has(dep) || completed.has(dep),
//         );

//         if (isReady) readyGroups.push(group);
//       }

//       if (readyGroups.length === 0) break;

//       await Promise.all(
//         readyGroups.map(async (group) => {
//           emit({
//             type: "agent_thought",
//             task_id: "coordinator",
//             thought: `Executing ${group} with parallel agents...`,
//           });

//           await Promise.all(groupMap[group].map(runTask));
//           executedGroups.add(group);
//         }),
//       );
//     }

//     emit({
//       type: "run_complete",
//       output: {
//         summary:
//           "Tesla emerges as the most R&D-intensive firm. Amazon demonstrates stable efficiency. Google analysis was truncated due to diminishing marginal insight.",
//       },
//     });
//   };

//   run();
// }
//🔥 Simulate rare system-level failure (10% chance)
export function startMockRun(emit) {
  const delay = (ms) => new Promise((res) => setTimeout(res, ms));

  // 🔹 Toggle this for demo (true = always fail, false = mostly success)
  const FORCE_ERROR = false;

  // 🔹 Analytical Task Definitions
  const tasks = [
    {
      id: "t1",
      label: "Extract Tesla R&D (Form 10-K)",
      group: "g1",
      depends_on: [],
    },
    {
      id: "t2",
      label: "Analyze Amazon AWS R&D Allocation",
      group: "g1",
      depends_on: [],
    },
    {
      id: "t3",
      label: "Audit Google 'Other Bets' Spend",
      group: "g1",
      depends_on: [],
    },
    {
      id: "t4",
      label: "Cross-Company R&D Intensity Comparison",
      group: "g2",
      depends_on: ["g1"],
    },
  ];

  const completed = new Set();

  // 🔹 Run Start
  emit({
    type: "run_started",
    query:
      "Comparative R&D Intensity Analysis: TSLA, AMZN, NFLX, GOOGL (FY19–FY23)",
  });

  // 🔹 High-level reasoning
  emit({
    type: "agent_thought",
    task_id: "coordinator",
    thought:
      "Decomposing query into parallel financial extraction and analysis tasks...",
  });

  // 🔥 TASK EXECUTION
  const runTask = async (task) => {
    emit({
      type: "task_spawned",
      task_id: task.id,
      label: task.label,
      parallel_group: task.group,
      depends_on: task.depends_on,
    });

    await delay(600);

    const toolMap = {
      t1: "SEC EDGAR Parser (10-K Footnotes)",
      t2: "Bloomberg API (Segmented Financials)",
      t3: "FactSet Fundamentals (R&D Multiples)",
      t4: "Internal Aggregation Engine",
    };

    emit({
      type: "tool_call",
      task_id: task.id,
      tool: toolMap[task.id],
    });

    await delay(900);

    // 🔥 FAILURE + RETRY (t2 fails once)
    if (task.id === "t2" && !completed.has("t2_retry")) {
      emit({
        type: "task_update",
        task_id: task.id,
        status: "failed",
        error: "Bloomberg API rate limit exceeded",
      });

      emit({
        type: "agent_thought",
        task_id: task.id,
        thought:
          "Primary data source throttled. Switching to secondary dataset...",
      });

      await delay(1200);

      emit({
        type: "task_update",
        task_id: task.id,
        status: "running",
      });

      completed.add("t2_retry");
    }

    // 🔥 CANCELLATION (t3 cancelled intelligently)
    if (task.id === "t3") {
      await delay(700);

      emit({
        type: "task_update",
        task_id: task.id,
        status: "cancelled",
        reason:
          "Sufficient signal obtained from peer companies; marginal utility low",
      });

      return;
    }

    // 🔹 Tool Result
    const resultsMap = {
      t1: "Tesla FY23 R&D: $3.96B (14.2% of revenue)",
      t2: "Amazon AWS R&D efficiency ratio: 0.22",
      t4: "Cross-company normalization complete",
    };

    emit({
      type: "tool_result",
      task_id: task.id,
      output_summary: resultsMap[task.id],
    });

    await delay(900);

    // 🔹 Analytical Output
    const insightsMap = {
      t1: "Tesla exhibits aggressive R&D scaling driven by AI + FSD initiatives",
      t2: "Amazon maintains consistent R&D efficiency despite scale",
      t4: "Tesla leads in R&D intensity; Netflix prioritizes content over tech",
    };

    emit({
      type: "partial_output",
      task_id: task.id,
      content: insightsMap[task.id] || "Analysis complete",
      is_final: true,
    });

    await delay(400);

    emit({
      type: "task_update",
      task_id: task.id,
      status: "complete",
    });

    completed.add(task.id);
  };

  // 🔹 Grouping
  const groupMap = {};
  tasks.forEach((t) => {
    if (!groupMap[t.group]) groupMap[t.group] = [];
    groupMap[t.group].push(t);
  });

  // 🔥 Dependency-aware execution engine
  const run = async () => {
    const executedGroups = new Set();

    while (executedGroups.size < Object.keys(groupMap).length) {
      const readyGroups = [];

      for (const group in groupMap) {
        if (executedGroups.has(group)) continue;

        const deps = groupMap[group][0].depends_on || [];

        const isReady = deps.every(
          (dep) => executedGroups.has(dep) || completed.has(dep),
        );

        if (isReady) readyGroups.push(group);
      }

      if (readyGroups.length === 0) {
        emit({
          type: "run_error",
          message:
            "Execution halted due to unresolved dependencies (possible circular dependency)",
        });
        return;
      }

      await Promise.all(
        readyGroups.map(async (group) => {
          emit({
            type: "agent_thought",
            task_id: "coordinator",
            thought: `Executing ${group} with parallel agents...`,
          });

          await Promise.all(groupMap[group].map(runTask));
          executedGroups.add(group);
        }),
      );
    }

    // 🔥 SYSTEM-LEVEL FAILURE (final stage)
    if (FORCE_ERROR || Math.random() < 0.1) {
      emit({
        type: "run_error",
        message:
          "Critical failure during aggregation phase: inconsistent financial data detected",
      });
      return;
    }

    // 🔹 Final Output
    emit({
      type: "run_complete",
      output: {
        summary:
          "Tesla emerges as the most R&D-intensive firm. Amazon demonstrates stable efficiency. Google analysis was truncated due to diminishing marginal insight.",
      },
    });
  };

  run();
}
