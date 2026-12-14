const tasks = [
  { label: "coffee", complete: true },
  { label: "Meetings", complete: true },
  { label: "codebase upgrade", complete: true },
  { label: "offline ready", complete: true },
  { label: "coffee", complete: false },
  { label: "sleep", complete: false },
];

export default function TodoNote({ mobile = false }) {
  return (
    <aside
      aria-label="To do list"
      className={`px note${mobile ? " note-mobile" : ""}`}
      data-d={mobile ? undefined : "-18"}
    >
      <strong className="note-title">shipped:</strong>
      <ul>
        {tasks.map(({ label, complete }, index) => (
          <li className={complete ? "is-complete" : ""} key={`${label}-${index}`}>
            {label}
          </li>
        ))}
      </ul>
    </aside>
  );
}
