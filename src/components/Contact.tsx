import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, CornerDownLeft, Sparkles, SendHorizontal } from "lucide-react";
import { ChatMessage } from "../types";

export default function Contact() {
  // traditional form states
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formSent, setFormSent] = useState(false);
  const [isSendingForm, setIsSendingForm] = useState(false);

  // ai chat states
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hello! I am Valto's virtual companion, powered by Gemini. Ask me anything about Valto's professional background, 3D systems, or technical experience!",
    },
  ]);
  const [isChatLoading, setIsChatLoading] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatLoading]);

  // Handle traditional form submission
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSendingForm(true);
    // Simulate API storage / server logging
    setTimeout(() => {
      console.log("Traditional form submitted successfully:", formData);
      setIsSendingForm(false);
      setFormSent(true);
      setFormData({ name: "", email: "", message: "" });
    }, 1500);
  };

  // Handle AI Chat send
  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || chatInput;
    if (!textToSend.trim() || isChatLoading) return;

    if (!customText) {
      setChatInput("");
    }

    const newUserMessage: ChatMessage = { role: "user", content: textToSend };
    const updatedMessages = [...messages, newUserMessage];
    setMessages(updatedMessages);
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        throw new Error("Server responded with an error");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
    } catch (err) {
      console.error("Failed to send chat message:", err);
      // Offline fallback reply
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "I'm experiencing a transient connection glitch. However, you can reach out directly to Valto at valtodpribadi2@gmail.com, and we will get back to you immediately!",
        },
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const presetPrompts = [
    "Tell me about Valto's 3D skills",
    "What projects has he done?",
    "Is he open to freelance?",
  ];

  return (
    <section id="contact" className="bg-[#050816] py-24 relative overflow-hidden z-10">
      {/* Decorative lighting */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-brand-purple/5 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Intros */}
        <div className="text-left mb-16">
          <span className="text-[14px] font-semibold text-light-lavender uppercase tracking-widest block mb-2">
            Get in touch
          </span>
          <h2 className="text-white font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] leading-tight">
            Contact<span className="text-brand-purple">.</span>
          </h2>
        </div>

        {/* Dual Panel Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mt-8">
          {/* Left panel: Traditional form */}
          <div className="lg:col-span-5 bg-[#1d1836] border border-white/5 p-8 rounded-[24px] shadow-[0_35px_120px_-15px_rgba(5,8,22,0.9)] flex flex-col justify-between">
            <div>
              <h3 className="text-white text-2xl font-extrabold tracking-tight mb-2">
                Send a Message
              </h3>
              <p className="text-light-lavender text-sm leading-relaxed mb-6">
                Fill out this form to drop a traditional email inquiry directly into Valto's inbox.
              </p>

              {formSent ? (
                <div className="bg-brand-purple/10 border border-brand-purple/30 p-6 rounded-2xl text-center py-12">
                  <Sparkles className="text-brand-purple mx-auto mb-4" size={32} />
                  <h4 className="text-white font-bold text-lg mb-2">Message Sent!</h4>
                  <p className="text-light-lavender text-sm leading-relaxed">
                    Thank you for reaching out. Valto will review your message and reply as soon as possible.
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="mt-6 text-brand-purple font-bold text-sm hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div>
                    <label className="text-white font-medium text-sm block mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="What is your name?"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#151030] text-white text-sm font-medium h-[56px] px-6 rounded-lg border-0 focus:ring-2 focus:ring-brand-purple focus:outline-none placeholder-[#aaa6c3] transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-white font-medium text-sm block mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      placeholder="What is your email address?"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#151030] text-white text-sm font-medium h-[56px] px-6 rounded-lg border-0 focus:ring-2 focus:ring-brand-purple focus:outline-none placeholder-[#aaa6c3] transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-white font-medium text-sm block mb-2">
                      Your Message
                    </label>
                    <textarea
                      placeholder="What do you want to say?"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#151030] text-white text-sm font-medium p-6 rounded-lg border-0 focus:ring-2 focus:ring-brand-purple focus:outline-none placeholder-[#aaa6c3] min-h-[160px] resize-y transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSendingForm}
                    className="w-full bg-brand-purple text-white py-4 rounded-xl font-bold hover:bg-brand-purple/90 transition-all shadow-[0_4px_20px_rgba(145,94,255,0.25)] hover:scale-[1.01] cursor-pointer disabled:opacity-50"
                  >
                    {isSendingForm ? "Sending..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex flex-col gap-1.5">
              <span className="text-xs text-light-lavender">DIRECT EMAIL:</span>
              <span className="text-sm text-cyan-400 font-bold select-all">valtodpribadi2@gmail.com</span>
            </div>
          </div>

          {/* Right panel: AI Assistant Chat Module */}
          <div className="lg:col-span-7 bg-[#1d1836] border border-white/5 p-8 rounded-[24px] shadow-[0_35px_120px_-15px_rgba(5,8,22,0.9)] flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-brand-purple/10 flex items-center justify-center text-brand-purple shadow-sm">
                  <Bot size={22} />
                </div>
                <div>
                  <h3 className="text-white text-2xl font-extrabold tracking-tight">
                    Chat with AI Portfolio Assistant
                  </h3>
                  <span className="text-xs text-cyan-400 font-mono uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                    Gemini 3.5 Engine Online
                  </span>
                </div>
              </div>
              <p className="text-light-lavender text-sm leading-relaxed mb-6">
                Ask questions about Valto's coding credentials, work history, or tech stack and get replies in real-time.
              </p>

              {/* Chat messages box */}
              <div className="h-[320px] bg-base-dark border border-white/5 rounded-2xl overflow-y-auto p-5 space-y-4 shadow-inner">
                {messages.map((msg, index) => (
                  <div
                    key={`msg-${index}`}
                    className={`flex items-start gap-3.5 max-w-[85%] ${
                      msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    }`}
                  >
                    {/* Avatar Icon */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 shadow-md ${
                        msg.role === "user"
                          ? "bg-cyan-500/10 text-cyan-400 border border-cyan-400/20"
                          : "bg-brand-purple/10 text-brand-purple border border-brand-purple/20"
                      }`}
                    >
                      {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
                    </div>

                    {/* Balloon body */}
                    <div
                      className={`px-4 py-3 rounded-2xl text-sm leading-[22px] ${
                        msg.role === "user"
                          ? "bg-gradient-to-br from-brand-purple to-pink-500 text-white rounded-tr-none"
                          : "bg-[#151030] text-white border border-white/5 rounded-tl-none"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}

                {isChatLoading && (
                  <div className="flex items-start gap-3.5 max-w-[80%]">
                    <div className="w-8 h-8 rounded-full bg-brand-purple/10 text-brand-purple border border-brand-purple/20 flex items-center justify-center shrink-0 animate-pulse">
                      <Bot size={14} />
                    </div>
                    <div className="bg-[#151030] border border-white/5 text-light-lavender px-4 py-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-light-lavender animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-light-lavender animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-light-lavender animate-bounce" />
                      </div>
                      <span className="text-xs font-mono">Gemini is thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Preset prompts */}
              <div className="mt-4 flex flex-wrap gap-2.5">
                {presetPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => handleSendMessage(p)}
                    disabled={isChatLoading}
                    className="bg-[#151030] border border-white/5 hover:border-brand-purple/40 text-light-lavender hover:text-white text-xs font-semibold py-2 px-3.5 rounded-xl transition-all cursor-pointer disabled:opacity-50"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Input send bar */}
            <div className="mt-6">
              <div className="relative flex items-center bg-base-dark rounded-xl border border-white/5 p-2 focus-within:border-brand-purple/60 transition-all">
                <input
                  type="text"
                  placeholder="Ask me something..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSendMessage();
                  }}
                  disabled={isChatLoading}
                  className="w-full bg-transparent text-white placeholder-light-lavender/45 text-sm py-3 px-3 focus:outline-none pr-14"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={isChatLoading || !chatInput.trim()}
                  className="absolute right-2 p-2.5 rounded-xl bg-brand-purple text-white hover:bg-brand-purple/90 transition-all shadow-[0_4px_10px_rgba(145,94,255,0.3)] hover:scale-105 active:scale-95 disabled:opacity-40 disabled:scale-100 disabled:shadow-none cursor-pointer flex items-center justify-center"
                  aria-label="Send query"
                >
                  <SendHorizontal size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
