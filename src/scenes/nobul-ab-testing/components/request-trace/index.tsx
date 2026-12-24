import styles from './request-trace.module.scss';

type RequestTraceProps = {
  parts: ReadonlyArray<{ id: string; lane: string }>;
  calls: ReadonlyArray<{
    from: string;
    to: string;
    label: string;
    decision?: { title: string; why: string; cost?: string };
  }>;
};

const RequestTrace = ({ parts, calls }: RequestTraceProps) => {
  const laneOf = (id: string) => parts.findIndex((part) => part.id === id);

  return (
    <div>
      <div className={styles.lanes} aria-hidden="true">
        {parts.map(({ id, lane }) => (
          <span key={id}>{lane}</span>
        ))}
      </div>
      <ol className={styles.calls}>
        {calls.map(({ from, to, label, decision }) => {
          const start = laneOf(from);
          const end = laneOf(to);
          const span = Math.abs(end - start) + 1;

          return (
            <li key={label}>
              <p className={styles.direction}>
                {`${parts[start].lane} to ${parts[end].lane}`}
              </p>
              <div className={styles.track}>
                <p
                  className={styles.arrow}
                  data-back={end < start}
                  style={{
                    gridColumn: `${Math.min(start, end) + 1} / span ${span}`,
                    // Half a lane at each end, so the arrow joins the lane centres.
                    marginInline: `${50 / span}%`,
                  }}
                >
                  <span>{label}</span>
                </p>
              </div>
              {decision && (
                <div className={styles.decision}>
                  <h3>{decision.title}</h3>
                  <p>{decision.why}</p>
                  {decision.cost && (
                    <p>
                      <b>Cost:</b> <span>{decision.cost}</span>
                    </p>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
};

export default RequestTrace;
