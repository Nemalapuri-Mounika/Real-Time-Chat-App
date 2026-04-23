import React, { useState } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000");

function App() {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [message, setMessage] = useState("");
  const [messageList, setMessageList] = useState([]);

  const sendMessage = () => {
    if (message !== "") {
      const messageData = {
        room,
        author: username,
        message,
        time: new Date().toLocaleTimeString()
      };

      socket.emit("send_message", messageData);
      setMessageList((list) => [...list, messageData]);
      setMessage("");
    }
  };

  socket.on("receive_message", (data) => {
    setMessageList((list) => [...list, data]);
  });

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Chat App</h2>

      <input
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        placeholder="Room"
        onChange={(e) => setRoom(e.target.value)}
      />

      <div style={{ marginTop: "20px" }}>
        <input
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {messageList.map((msg, index) => (
          <div key={index}>
            <b>{msg.author}</b>: {msg.message} ({msg.time})
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
