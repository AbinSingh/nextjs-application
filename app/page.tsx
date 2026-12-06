
"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  function openHumanChat() {
    router.push("/chat/human");
  }

  function openAgentChat() {
    router.push("/chat/agent");
  }

  return (
    <main>
      <h1>Welcome to My Chat Application</h1>

      <p>Choose how you want to communicate.</p>

      <div className="chat-options">
        <button onClick={openHumanChat}>
          Chat with Human
        </button>

        <button onClick={openAgentChat}>
          Chat with AI Agent
        </button>
      </div>
    </main>
  );
}
