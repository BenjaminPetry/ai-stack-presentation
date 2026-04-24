import "./ProblemStatement.scss";

type ProblemStatementProps = {
  children: string;
};

/**
 * ProblemStatement — A styled quote card presenting the "before" problem
 * that the current concept (Rules, Skills, Commands, Sub-agents) solves.
 *
 * Used consistently across the Context Engineering section slides to frame
 * each concept as the answer to a recognizable practitioner pain point.
 */
export function ProblemStatement({ children }: ProblemStatementProps) {
  return (
    <div className="problem-statement">
      <span className="problem-statement__mark problem-statement__mark--open" aria-hidden="true">&#x201C;</span>
      <span className="problem-statement__text">{children}</span>
      <span className="problem-statement__mark problem-statement__mark--close" aria-hidden="true">&#x201D;</span>
    </div>
  );
}
