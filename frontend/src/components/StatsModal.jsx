function StatsModal({ url, onClose }) {
  if (!url) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.7)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          background: "#1e293b",
          padding: "30px",
          borderRadius: "12px",
          width: "400px",
        }}
      >
        <h2>URL Statistics</h2>

        <p>
          <strong>Original URL:</strong>
          <br />
          {url.url}
        </p>

        <p>
          <strong>Short Code:</strong>
          <br />
          {url.shortCode}
        </p>

        <p>
          <strong>Access Count:</strong>
          {url.accessCount}
        </p>

        <button onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default StatsModal;