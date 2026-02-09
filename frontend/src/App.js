import React, { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const fetchMessage = async () => {
    const response = await fetch("http://127.0.0.1:5000/api/message");
    const data = await response.json();
    setMessage(data.message);
  };

const sendName = async () => {
  try {
    const response = await fetch("http://127.0.0.1:5000/api/greet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    const data = await response.json();
    setMessage(data.message);
  } catch (err) {
    console.error("Error fetching backend:", err);
  }
};



  return (
    <div style={{ padding: "20px" }}>
      <h1>React + Python Demo</h1>

      <button onClick={fetchMessage}>Get Message from Backend</button>

      <hr />

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={sendName}>Send Name to Backend</button>

      <p>{message}</p>
    </div>
  );
}

export default App;

