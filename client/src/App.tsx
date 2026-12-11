import { useState, type SubmitEvent } from "react";

export default function App() {
  const [formData, setFormData] = useState("");
  const [reply, setReply] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    const message = formData.trim();

    if (message === "") {
      alert("Please enter a message.");
      return;
    }
  setError("");
  setReply("");
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: message }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setReply(data.reply);
      setFormData("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Could not get a reply from the chatbot."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main>
      <form onSubmit={handleSubmit}>
        <textarea
          value={formData}
          onChange={(e) => setFormData(e.target.value)}
          placeholder="Type your message here..."
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
      {reply && <p className="reply">{reply}</p>}
    </main>
  );
}
