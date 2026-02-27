import React, { useState } from "react";
import { FaRobot, FaUser } from "react-icons/fa";

const AITutor = ({ progress, stressIndex, pendingCount }) => {
  const [messages, setMessages] = useState([
    { sender: "ai", text: "Hi 👋 I'm your AI Tutor. Ask me about your performance!" }
  ]);
  const [input, setInput] = useState("");

  const generateResponse = (question) => {
    question = question.toLowerCase();

    if (question.includes("progress")) {
      return `Your current progress is ${progress}%. ${
        progress > 75
          ? "Excellent work! Keep going 🚀"
          : "You can improve by completing pending assignments."
      }`;
    }

    if (question.includes("stress")) {
      return `Your stress index is ${stressIndex}/100. ${
        stressIndex > 60
          ? "You should reduce workload and take breaks."
          : "You are managing workload well."
      }`;
    }

    if (question.includes("plan") || question.includes("study")) {
      if (pendingCount > 3)
        return "Divide your work into 2 sessions per day and prioritize urgent tasks.";
      return "Maintain steady learning and revise completed topics.";
    }

    if (question.includes("motivate")) {
      return progress > 80
        ? "🔥 You're performing like a topper!"
        : "💪 Stay consistent. Small progress daily leads to big success.";
    }

    return "I recommend focusing on high priority assignments first.";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    const aiReply = { sender: "ai", text: generateResponse(input) };

    setMessages([...messages, userMessage, aiReply]);
    setInput("");
  };

  return (
    <div className="fixed bottom-6 right-6 w-80 bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white p-3 flex items-center gap-2">
        <FaRobot /> AI Tutor
      </div>

      {/* Chat Body */}
      <div className="flex-1 p-3 space-y-3 overflow-y-auto max-h-80">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`px-3 py-2 rounded-xl text-sm max-w-[75%] ${
                msg.sender === "user"
                  ? "bg-indigo-500 text-white"
                  : "bg-gray-200 text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-2 border-t flex gap-2">
        <input
          type="text"
          placeholder="Ask something..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 border rounded-lg px-2 py-1 text-sm focus:outline-none"
        />
        <button
          onClick={handleSend}
          className="bg-indigo-600 text-white px-3 rounded-lg text-sm"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default AITutor;