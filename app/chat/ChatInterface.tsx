
"use client";

import { useState } from "react";

type Message = {
  sender: "user" | "server";
  text: string;
};

type ChatInterfaceProps = {
  endpoint: string;
  title: string;
};

export default function ChatInterface({
  endpoint,
  title,
}: ChatInterfaceProps) {

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<Message[]>([]);

  const [loading, setLoading] = useState(false);

  async function sendMessage() {

    if (!message.trim() || loading) {
      return;
    }

    const currentMessage = message;

    // Display user's message
    setMessages((previous) => [
      ...previous,
      {
        sender: "user",
        text: currentMessage,
      },
    ]);

    setMessage("");

    try {
      setLoading(true);

      // Send HTTP POST request
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      // Display backend response
      setMessages((previous) => [
        ...previous,
        {
          sender: "server",
          text: data.reply,
        },
      ]);

    } catch (error) {

      console.error("Chat request failed:", error);

      setMessages((previous) => [
        ...previous,
        {
          sender: "server",
          text: "Something went wrong. Please try again.",
        },
      ]);

    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <h1>{title}</h1>

      <div className="messages">
        {messages.map((msg, index) => (
          <p key={index}>
            <strong>
              {msg.sender === "user" ? "You" : "Server"}:
            </strong>{" "}
            {msg.text}
          </p>
        ))}

        {loading && <p>Waiting for response...</p>}
      </div>

      <input
        type="text"
        placeholder="Enter your message..."
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            sendMessage();
          }
        }}
      />

      <button
        onClick={sendMessage}
        disabled={!message.trim() || loading}
      >
        Send
      </button>
    </main>
  );
}
