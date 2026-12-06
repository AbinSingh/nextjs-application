
import ChatInterface from "../ChatInterface";

export default function AgentChatPage() {
  return (
    <ChatInterface
      title="Chat with AI Agent"
      endpoint="/api/agent-chat"
    />
  );
}
