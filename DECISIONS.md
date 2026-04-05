Overview:

This project simulates an event-driven AI agent system that breaks down a high-level
analytical query into multiple subtasks, executes them (in parallel where possible),
and aggregates the results.

The goal is not just UI rendering, but modeling how real-world distributed systems
and AI pipelines behave — including parallel execution, dependencies, retries,
failures, and partial outputs.

1. Event-Driven Architecture

Decision:

- Used an emitter → event handler → UI update flow.

Why:

- Decouples execution logic from UI
- Makes system scalable and extensible
- Mimics real-world systems (streaming pipelines, AI agents)

Tradeoff:

- Slightly harder to debug
- Requires strict event structure

2. Parallel Execution via Groups

Decision:

- Tasks are grouped using `parallel_group`
- Tasks in the same group run using Promise.all()

Why:

- Simulates concurrent execution
- Matches distributed worker systems
- Improves performance

Tradeoff:

- Requires coordination with dependent tasks
- Adds complexity

3. Dependency-Aware Execution Engine

Decision:

- Used `depends_on` instead of hardcoding execution order
- Built a scheduler that runs tasks only when dependencies are satisfied

Why:

- Makes system data-driven
- Supports group-level + task-level dependencies
- Reflects DAG-based execution (real systems)

Tradeoff:

- More complex logic
- Needs handling for circular dependencies

4. Retry Logic (Fault Tolerance)

Decision:

- Tasks can fail and retry (e.g., API rate limit)

Why:

- Real systems face transient failures
- Improves robustness
- Demonstrates fault-tolerant design

Tradeoff:

- Extra state management
- Slightly more complex lifecycle

5. Intelligent Cancellation

Decision:

- Some tasks are cancelled intentionally (not failures)

Why:

- Not all tasks are required if enough data is available
- Differentiates:
  failure = unexpected
  cancelled = intentional

Tradeoff:

- Requires clear UI communication

6. Analytical Output Simulation

Decision:

- Outputs are written as analytical insights (not generic logs)

Why:

- Improves realism
- Aligns with financial analysis use-case
- Makes system feel like a research tool

Example:

- Instead of "processed successfully"
  → "Tesla exhibits aggressive R&D scaling..."

7. Event-Based Error Handling

Decision:

- Used events like `run_error` and `task_update: failed`
- Did NOT rely on try/catch

Why:

- Keeps error handling consistent with event-driven design
- UI reacts uniformly to failures
- Matches distributed systems behavior

Tradeoff:

- Less conventional than try/catch

8. System-Level Failure Handling

Decision:

- Added `run_error` for complete system failure

Why:

- Covers edge cases beyond task failures
- Simulates real pipeline crashes
- Improves system realism

9. State Consistency

Decision:

- No task remains "running" after completion

Why:

- Ensures UI consistency
- Avoids misleading states
- Maintains correctness

Architecture Flow:

User clicks "Analyze"
↓
Emitter starts execution
↓
Events emitted (task_spawned, tool_call, etc.)
↓
Event handler updates state
↓
React UI re-renders

What This Project Demonstrates:

- Event-driven architecture
- Parallel execution
- Dependency resolution
- Retry + cancellation handling
- System-level failure handling
- Real-time UI updates

Final Note:

This is not just a frontend project.
It is a simulation of a distributed AI execution system,
focusing on system design, correctness, and realistic behavior.
