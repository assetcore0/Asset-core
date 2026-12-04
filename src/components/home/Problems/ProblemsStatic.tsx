import { problemPairs } from "@/data/home";
import { ProblemRow } from "./ProblemRow";

/** Simple version for phones and tablets: everything visible, no JS. */
export function ProblemsStatic() {
  return (
    <ol className="mt-12 border-b border-ink/15">
      {problemPairs.map((item, i) => (
        <li key={item.title}>
          <ProblemRow item={item} index={i} />
        </li>
      ))}
    </ol>
  );
}
