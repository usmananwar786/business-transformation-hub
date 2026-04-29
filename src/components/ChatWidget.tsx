import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, ChevronDown } from "lucide-react";

interface Msg {
  id: number;
  text: string;
  from: "bot" | "user";
  time: string;
}

const quickReplies = [
  "I have a question",
  "Tell me more",
  "Need ERP help",
  "Get a quote",
];

const now = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const getBotReply = (msg: string) => {
  const m = msg.toLowerCase();
  if (m.includes("quote") || m.includes("price") || m.includes("cost"))
    return "💰 For a custom quote, please share your business size & requirements via the Contact form. I'll respond within a few hours!";
  if (m.includes("erp") || m.includes("help"))
    return "🛠️ I provide complete ERP setup — Accounts, Inventory, HR & Sales. Tell me about your business and I'll guide you!";
  if (m.includes("hello") || m.includes("hi") || m.includes("hey"))
    return "👋 Hi there! I'm Ammar's assistant. How can I help you with your ERP needs today?";
  if (m.includes("contact") || m.includes("email") || m.includes("phone"))
    return "📧 You can reach Ammar at chammar9012@gmail.com or 📞 +92 303 6110659. Or fill the Contact form below!";
  return "Thanks for your message! 🚀 For detailed assistance, please visit our Contact section or fill the form — Ammar will get back to you shortly!";
};

const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, text: "👋 Hi! How can we help you today?", from: "bot", time: now() },
  ]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (msg: string) => {
    const text = msg.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: Date.now(), text, from: "user", time: now() }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: Date.now() + 1, text: getBotReply(text), from: "bot", time: now() }]);
    }, 900);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full gold-gradient flex items-center justify-center shadow-lg shadow-primary/30"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <ChevronDown size={20} className="text-primary-foreground" />
            </motion.span>
          ) : (
            <motion.span key="msg" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <MessageCircle size={20} className="text-primary-foreground" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-6 z-50 w-[300px] sm:w-[330px] rounded-2xl overflow-hidden glass-card shadow-2xl shadow-primary/20 border border-primary/20"
          >
            <div className="gold-gradient px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                  <MessageCircle size={16} className="text-primary-foreground" />
                </div>
                <div>
                  <p className="text-primary-foreground font-bold text-sm leading-tight">Customer Support</p>
                  <p className="text-primary-foreground/80 text-[10px] flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-primary-foreground/80 hover:text-primary-foreground">
                <X size={16} />
              </button>
            </div>

            <div ref={scrollRef} className="bg-background/80 px-4 py-4 h-[280px] overflow-y-auto flex flex-col gap-3">
              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.25 }}
                    className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-3 py-2 text-xs leading-relaxed ${
                        m.from === "user"
                          ? "gold-gradient text-primary-foreground rounded-2xl rounded-tr-sm"
                          : "bg-secondary/70 text-foreground rounded-2xl rounded-tl-sm"
                      }`}
                    >
                      {m.text}
                      <p className={`text-[10px] mt-1 ${m.from === "user" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{m.time}</p>
                    </div>
                  </motion.div>
                ))}
                {typing && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex justify-start">
                    <div className="bg-secondary/70 rounded-2xl rounded-tl-sm px-3 py-2 flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          animate={{ y: [0, -3, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                          className="w-1.5 h-1.5 rounded-full bg-primary inline-block"
                        />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {messages.length === 1 && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {quickReplies.map((q, i) => (
                    <motion.button
                      key={q}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.07 }}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => sendMessage(q)}
                      className="px-3 py-1 rounded-full border border-primary/40 text-primary text-[11px] hover:bg-primary/10 transition-colors"
                    >
                      {q}
                    </motion.button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => { e.preventDefault(); sendMessage(input); }}
              className="bg-secondary/40 border-t border-border px-3 py-2 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type here and press enter.."
                className="flex-1 bg-transparent text-foreground text-xs placeholder:text-muted-foreground outline-none py-1.5"
              />
              <button type="submit" className="w-7 h-7 rounded-full gold-gradient flex items-center justify-center hover:scale-110 transition-transform">
                <Send size={12} className="text-primary-foreground" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatWidget;
