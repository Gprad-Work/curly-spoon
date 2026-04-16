export const ModelBadge = ({ model }) => {
  const colors = {
    Opus: { bg: "#1a0a2e", border: "#7c3aed", text: "#c4b5fd" },
    Sonnet: { bg: "#0a1628", border: "#3b82f6", text: "#93c5fd" },
    Haiku: { bg: "#061a14", border: "#10b981", text: "#6ee7b7" },
  };
  const c = colors[model] || colors.Sonnet;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 10px",
        borderRadius: "4px",
        fontSize: "11px",
        fontWeight: 700,
        letterSpacing: "0.05em",
        background: c.bg,
        border: "1px solid " + c.border,
        color: c.text,
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {model}
    </span>
  );
};

export const Tag = ({ children, color = "#3b82f6" }) => (
  <span
    style={{
      display: "inline-block",
      padding: "2px 8px",
      borderRadius: "3px",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      background: color + "18",
      color: color,
      border: "1px solid " + color + "30",
      marginRight: "6px",
      marginBottom: "4px",
    }}
  >
    {children}
  </span>
);

export const SectionBlock = ({ title, children, accent = "#3b82f6" }) => (
  <div
    style={{
      marginBottom: "28px",
      padding: "20px 24px",
      background: "#0d1117",
      borderRadius: "8px",
      borderLeft: "3px solid " + accent,
    }}
  >
    <h3
      style={{
        margin: "0 0 14px 0",
        fontSize: "14px",
        fontWeight: 700,
        color: "#e6edf3",
        letterSpacing: "0.02em",
        fontFamily: "'JetBrains Mono', monospace",
      }}
    >
      {title}
    </h3>
    <div style={{ color: "#8b949e", fontSize: "13px", lineHeight: 1.75 }}>{children}</div>
  </div>
);

export const TableRow = ({ cells, header = false }) => (
  <tr>
    {cells.map((cell, i) => {
      const Tag = header ? "th" : "td";
      return (
        <Tag
          key={i}
          style={{
            padding: "10px 14px",
            textAlign: "left",
            fontSize: "12px",
            borderBottom: "1px solid #21262d",
            color: header ? "#c9d1d9" : "#8b949e",
            fontWeight: header ? 700 : 400,
            background: header ? "#161b22" : "transparent",
            fontFamily: header ? "'JetBrains Mono', monospace" : "inherit",
            letterSpacing: header ? "0.04em" : "0",
          }}
        >
          {cell}
        </Tag>
      );
    })}
  </tr>
);
