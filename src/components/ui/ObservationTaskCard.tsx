import type { LearningTask } from "@/demos/schema";

export function ObservationTaskCard({ task }: { task: LearningTask }) {
  return (
    <article className="task-card">
      <h3>{task.prompt}</h3>
      <p>{task.reveal}</p>
      {task.autoCheck ? <span className="slot-pill">{task.autoCheck.kind}</span> : <span className="slot-pill">manual</span>}
    </article>
  );
}
