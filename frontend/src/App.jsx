import { useEffect, useState } from "react";
import UrlForm from "./components/UrlForm";
import StatsModal from "./components/StatsModal";
import API from "./services/api";

function App() {
  const [urls, setUrls] = useState([]);
  const [selectedUrl, setSelectedUrl] = useState(null);

  const refreshUrls = async () => {
    try {
      const res = await API.get("/shorten");
      setUrls(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    refreshUrls();
  }, []);

  const deleteUrl = async (shortCode) => {
    try {
      await API.delete(`/shorten/${shortCode}`);
      refreshUrls();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1 className="title">🔗 URL Shortener</h1>

      <p className="subtitle">
        Create, manage and track your short links
      </p>

      <UrlForm refresh={refreshUrls} />

      <div style={{ marginTop: "30px" }}>
        {urls.map((item) => (
          <div className="card" key={item._id}>
            <h3>Original URL</h3>
            <p>{item.url}</p>

            <h3>Short Code</h3>
            <p>{item.shortCode}</p>

            <p>
              <strong>Access Count:</strong> {item.accessCount}
            </p>

            <button
              onClick={() => {
                navigator.clipboard.writeText(
                  `http://localhost:5000/shorten/${item.shortCode}`
                );
                alert("Copied!");
              }}
            >
              Copy Link
            </button>

            <button
              onClick={() => deleteUrl(item.shortCode)}
            >
              Delete
            </button>

            <button
              onClick={() => setSelectedUrl(item.shortCode)}
            >
              Stats
            </button>
          </div>
        ))}
      </div>

      {selectedUrl && (
        <StatsModal
          shortCode={selectedUrl}
          onClose={() => setSelectedUrl(null)}
        />
      )}
    </div>
  );
}

export default App;