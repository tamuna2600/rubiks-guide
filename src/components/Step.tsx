import type { ReactNode } from "react";

interface Props {
  id: string;
  num: ReactNode;
  color: string;
  title: string;
  goal?: ReactNode;
  aside?: ReactNode;
  children: ReactNode;
}

/** One numbered step of a guide: explanation on the left, figures/players on the right. */
export default function Step({ id, num, color, title, goal, aside, children }: Props) {
  return (
    <section id={id} className={aside ? "step" : "step no-aside"} style={{ ["--step-color" as string]: color }}>
      <div className="step-body">
        <span className="step-num">{num}</span>
        <h2>{title}</h2>
        {goal && (
          <p className="goal">
            <span>Goal</span>
            {goal}
          </p>
        )}
        {children}
      </div>
      {aside && <aside className="step-aside">{aside}</aside>}
    </section>
  );
}
