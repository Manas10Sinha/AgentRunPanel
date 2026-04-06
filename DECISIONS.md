# 🧾 DECISIONS.md

## 1. Agent Thoughts

// Decision:
// Agent thoughts are hidden by default and can be opened when needed.

// Why:
// Most users (like analysts) only care about the result and main steps.
// Showing all thoughts by default would make the UI cluttered.
// Keeping them collapsible keeps the UI clean but still transparent.

// When I would change this:
// If users frequently open this section, I would show important thoughts directly.

---

## 2. Parallel Task Layout

// Decision:
// Tasks running at the same time are grouped together and shown side-by-side.

// Why:
// A normal vertical list would make them look sequential.
// Grouping them visually makes it clear they are running in parallel.

// When I would change this:
// If too many tasks appear in one group and the UI gets crowded,
// I would stack them vertically instead.

---

## 3. Partial Outputs

// Decision:
// Partial (intermediate) outputs are shown as they arrive, along with the final output.

// Why:
// This makes the system feel live and active.
// Users can see progress instead of waiting blindly.

// When I would change this:
// If partial outputs become too noisy,
// I would collapse or summarize them.

---

## 4. Cancelled Tasks

// Decision:
// Cancelled tasks are shown with a neutral/yellow style, not as errors.

// Why:
// Cancellation is intentional, not a failure.
// Showing it as an error would confuse users and reduce trust.

// When I would change this:
// If users misunderstand cancellations,
// I would add better explanation or icons.

---

## 5. Task Dependencies

// Decision:
// Dependencies are shown as simple text (e.g., "Depends on: Tesla, Amazon").

// Why:
// A graph would be more complex and harder to understand.
// Simple text is enough for most users.

// When I would change this:
// If the workflow becomes more complex,
// I would consider adding a visual dependency graph.

---

## Final Note

// The goal of this UI is to make a complex system easy to understand.
// I focused on clarity, simplicity, and showing the system behavior
// without overwhelming the user.
