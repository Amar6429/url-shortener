function UrlList({ urls }) {
  return (
    <div>
      {urls.map((item) => (
        <div
          key={item._id}
          style={{
            border: "1px solid #ddd",
            padding: "15px",
            margin: "10px 0",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>Original URL:</strong>
            <br />
            {item.url}
          </p>

          <p>
            <strong>Short Code:</strong>
            <br />
            {item.shortCode}
          </p>

          <p>
            <strong>Access Count:</strong>
            {item.accessCount}
          </p>
        </div>
      ))}
    </div>
  );
}

export default UrlList;