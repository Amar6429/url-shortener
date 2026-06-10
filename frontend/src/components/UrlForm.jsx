import { useState } from "react";
import API from "../services/api";

function UrlForm({ refresh }) {
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!url.trim()) {
      alert("Please enter a URL");
      return;
    }

    try {
      await API.post("/shorten", { url });

      setUrl("");
      refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to shorten URL");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button type="submit">
        Shorten
      </button>
    </form>
  );
}

export default UrlForm;