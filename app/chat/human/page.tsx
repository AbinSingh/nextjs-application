
import ChatInterface from "../ChatInterface";

export default function HumanChatPage() {
  return (
    <ChatInterface
      title="Chat with Human"
      endpoint="/api/human-chat"
    />
  );
}

