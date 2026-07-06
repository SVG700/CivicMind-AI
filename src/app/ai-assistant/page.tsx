"use client";

import React, { useState, useEffect, useRef } from "react";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { jsPDF } from "jspdf";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Sparkles, 
  Eye, 
  Lightbulb, 
  FileText, 
  Loader2, 
  ArrowRight, 
  Paperclip, 
  CheckCircle, 
  Download, 
  BrainCircuit, 
  User
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
  result?: any;
  isProcessing?: boolean;
}

interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
}

function AnimatedValue({ value }: { value: string | number }) {
  const numStr = String(value).match(/\d+/)?.[0];
  const num = numStr ? parseInt(numStr) : null;
  const suffix = numStr ? String(value).split(numStr)[1] || "" : "";
  const prefix = numStr ? String(value).split(numStr)[0] || "" : "";
  
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    if (num === null) return;
    let start = 0;
    const duration = 300;
    const steps = 15;
    const stepTime = duration / steps;
    const increment = num / steps;
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= num) {
        clearInterval(timer);
        setCount(num);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);
    
    return () => clearInterval(timer);
  }, [num]);
  
  if (num === null) return <span>{value}</span>;
  return <span>{prefix}{count}{suffix}</span>;
}

export default function AIAssistant() {
  const { 
    theme,
    runQuerySimulation, 
    isQueryRunning, 
    currentResult, 
    agents,
    addSystemAlert
  } = useApp();

  const [inputVal, setInputVal] = useState("");
  const [visionFile, setVisionFile] = useState<string | null>(null);
  const [successActionMsg, setSuccessActionMsg] = useState<string | null>(null);

  // ChatGPT style conversation history state
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "flood-default",
      title: "Flood Risk Analysis",
      messages: [
        {
          id: "welcome",
          sender: "assistant",
          text: "Hello! I am your CivicMind AI assistant. Ask me to predict municipal risks, look up datasets, or generate mitigation actions for flood, waste, health, traffic, or energy.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    }
  ]);
  const [activeConvId, setActiveConvId] = useState<string>("flood-default");
  const [activeMsgId, setActiveMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sampleQuestions = [
    { label: "🌧 Predict Flood Risk", text: "Predict flood risk." },
    { label: "🗑 Waste Optimization", text: "Which areas need waste collections tomorrow?" },
    { label: "🏥 Healthcare Resources", text: "Check healthcare and PM2.5 anomalies." },
    { label: "🚦 Traffic Analysis", text: "Provide traffic congestion analysis." },
    { label: "⚡ Energy Forecast", text: "Inspect smart grid energy load status." }
  ];

  // Get active conversation object
  const activeConv = conversations.find(c => c.id === activeConvId) || conversations[0] || { id: "flood-default", title: "Chat", messages: [] };
  const activeMessages = activeConv.messages;

  // Auto scroll
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeMessages, isQueryRunning]);

  // Handle incoming simulation results
  useEffect(() => {
    if (currentResult && activeMsgId && !isQueryRunning) {
      setConversations(prev => 
        prev.map(c => {
          if (c.id === activeConvId) {
            return {
              ...c,
              messages: c.messages.map(m => 
                m.id === activeMsgId ? { ...m, result: currentResult, isProcessing: false } : m
              )
            };
          }
          return c;
        })
      );
      setActiveMsgId(null);
    }
  }, [currentResult, isQueryRunning, activeMsgId, activeConvId]);

  // Create a new conversation history block
  const handleNewChat = () => {
    if (isQueryRunning) return;
    const newId = `conv-${Date.now()}`;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations(prev => [
      ...prev,
      {
        id: newId,
        title: "New Conversation",
        messages: [
          {
            id: "welcome",
            sender: "assistant",
            text: "Hello! I am your CivicMind AI assistant. Ask me to predict municipal risks, look up datasets, or generate mitigation actions for flood, waste, health, traffic, or energy.",
            timestamp: nowTime
          }
        ]
      }
    ]);
    setActiveConvId(newId);
    setSuccessActionMsg(null);
  };

  // Delete conversation
  const handleDeleteChat = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isQueryRunning) return;
    
    let nextActiveId = activeConvId;
    setConversations(prev => {
      const filtered = prev.filter(c => c.id !== id);
      if (filtered.length === 0) {
        const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        nextActiveId = "default-new";
        return [
          {
            id: "default-new",
            title: "Default Chat",
            messages: [
              {
                id: "welcome",
                sender: "assistant",
                text: "Hello! I am your CivicMind AI assistant. Ask me to predict municipal risks, look up datasets, or generate mitigation actions for flood, waste, health, traffic, or energy.",
                timestamp: nowTime
              }
            ]
          }
        ];
      }
      if (activeConvId === id) {
        nextActiveId = filtered[0].id;
      }
      return filtered;
    });

    setActiveConvId(nextActiveId);
    setSuccessActionMsg(null);
  };

  // Rename conversation title
  const handleRenameChat = (id: string, currentTitle: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (isQueryRunning) return;
    const newTitle = prompt("Enter new conversation title:", currentTitle);
    if (newTitle && newTitle.trim()) {
      setConversations(prev =>
        prev.map(c => c.id === id ? { ...c, title: newTitle.trim() } : c)
      );
    }
  };

  // Clear all chats history
  const handleClearAll = () => {
    if (isQueryRunning) return;
    if (!confirm("Are you sure you want to clear all conversation history?")) return;
    
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setConversations([
      {
        id: "default-cleared",
        title: "Default Chat",
        messages: [
          {
            id: "welcome",
            sender: "assistant",
            text: "Hello! I am your CivicMind AI assistant. Ask me to predict municipal risks, look up datasets, or generate mitigation actions for flood, waste, health, traffic, or energy.",
            timestamp: nowTime
          }
        ]
      }
    ]);
    setActiveConvId("default-cleared");
    setSuccessActionMsg(null);
  };

  const triggerSearch = (queryText: string) => {
    if (isQueryRunning) return;
    
    const userMsgId = `user-${Date.now()}`;
    const assistantMsgId = `assistant-${Date.now()}`;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    // Append to active messages. Rename title if it's currently default "New Conversation"
    setConversations(prev =>
      prev.map(c => {
        if (c.id === activeConvId) {
          const updatedMessages: ChatMessage[] = [
            ...c.messages,
            { id: userMsgId, sender: "user", text: queryText, timestamp: nowTime },
            { id: assistantMsgId, sender: "assistant", text: "", timestamp: nowTime, isProcessing: true }
          ];
          const newTitle = c.title === "New Conversation" || c.title === "Default Chat" || c.title.startsWith("Chat at")
            ? (queryText.length > 25 ? queryText.substring(0, 25) + "..." : queryText)
            : c.title;
          return {
            ...c,
            title: newTitle,
            messages: updatedMessages
          };
        }
        return c;
      })
    );

    setActiveMsgId(assistantMsgId);
    runQuerySimulation(queryText);
    setSuccessActionMsg(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || isQueryRunning) return;
    triggerSearch(inputVal);
    setInputVal("");
  };

  const handleSuggestionClick = (questionText: string) => {
    if (isQueryRunning) return;
    triggerSearch(questionText);
  };

  const handleMockAttachment = () => {
    setVisionFile("satellite_grid_4B.png");
  };

  const handleNextActionClick = (actionName: string) => {
    setSuccessActionMsg(`Action Approved: "${actionName}" has been authorized and dispatched to operational nodes.`);
    
    addSystemAlert({
      title: "Manual Director Authorization",
      message: `Director signed off on: ${actionName}. Telemetry logs locked.`,
      priority: "medium",
      category: "energy",
      ward: "Command HQ"
    });

    setTimeout(() => {
      setSuccessActionMsg(null);
    }, 5000);
  };

  // Browser PDF generation
  const generatePDF = (result: any, queryText: string) => {
    try {
      const doc = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      doc.setFillColor(6, 182, 212); // #06b6d4
      doc.rect(0, 0, 210, 8, "F");

      doc.setTextColor(15, 23, 42); 
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("CIVICMIND AI DECISION PLATFORM", 14, 25);

      doc.setFontSize(9);
      doc.setFont("helvetica", "normal");
      doc.setTextColor(100, 116, 139); 
      doc.text(`Generated: ${new Date().toLocaleString()} | Classification: RESTRICTED`, 14, 31);
      doc.text(`Prompt Query: "${queryText}"`, 14, 36);

      doc.setDrawColor(226, 232, 240); 
      doc.line(14, 40, 196, 40);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("1. EXECUTIVE SUMMARY", 14, 49);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85); 
      const splitSummary = doc.splitTextToSize(result.summary || "No summary provided.", 180);
      doc.text(splitSummary, 14, 55);

      const tableY = 90;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("2. PRIORITIZED MITIGATION MATRIX", 14, tableY);

      doc.setFillColor(248, 250, 252); 
      doc.rect(14, tableY + 4, 182, 6, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105); 
      doc.text("ID", 16, tableY + 8);
      doc.text("LOCATION WARD", 26, tableY + 8);
      doc.text("RECOMMENDED INTERVENTION", 65, tableY + 8);
      doc.text("PRIORITY", 170, tableY + 8);

      doc.setDrawColor(226, 232, 240);
      doc.line(14, tableY + 11, 196, tableY + 11);

      doc.setFont("helvetica", "normal");
      doc.setTextColor(51, 65, 85);
      let rowY = tableY + 16;

      if (result.recommendations && result.recommendations.length > 0) {
        result.recommendations.forEach((rec: any, idx: number) => {
          doc.text(String(idx + 1), 16, rowY);
          doc.text(rec.ward || "All Wards", 26, rowY);
          
          const actionText = rec.action || String(rec);
          const splitAction = doc.splitTextToSize(actionText, 98);
          doc.text(splitAction, 65, rowY);
          
          const priorityText = (rec.priority || "low").toUpperCase();
          if (priorityText === "HIGH" || priorityText === "CRITICAL") {
            doc.setTextColor(239, 68, 68); 
          } else if (priorityText === "MEDIUM") {
            doc.setTextColor(245, 158, 11); 
          } else {
            doc.setTextColor(71, 85, 105);
          }
          doc.text(priorityText, 170, rowY);
          doc.setTextColor(51, 65, 85);
          rowY += Math.max(7, splitAction.length * 4.2);
        });
      } else {
        doc.text("-", 16, rowY);
        doc.text("All Wards", 26, rowY);
        doc.text("Maintain standard sensor telemetry monitoring", 65, rowY);
        doc.setTextColor(71, 85, 105);
        doc.text("LOW", 170, rowY);
      }

      const evY = Math.min(rowY + 10, 240);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("3. EVIDENCE & DECISION SYSTEM METRICS", 14, evY);

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(`Overall Decision Confidence Score: ${result.confidence || 95}%`, 14, evY + 6);
      
      const splitEvidence = doc.splitTextToSize(`Supporting Telemetry: ${result.evidence || "No evidence logged."}`, 180);
      doc.text(splitEvidence, 14, evY + 11);

      doc.setFontSize(7);
      doc.setTextColor(148, 163, 184); 
      doc.text("CivicMind AI Platform — Confidential Decision Report", 14, 287);
      doc.text("Page 1 of 1", 185, 287);

      doc.save(`CivicMind_Report_${new Date().toISOString().slice(0,10)}_${Math.floor(Math.random() * 1000)}.pdf`);
    } catch (e) {
      console.error("PDF generation failed:", e);
    }
  };

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return "👋 Good Morning";
    if (hours < 17) return "👋 Good Afternoon";
    return "👋 Good Evening";
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-stretch min-h-[calc(100vh-8.5rem)] pb-6">
      
      {/* LEFT PANEL: Conversation History Sidebar (~25% width) */}
      <div className={cn(
        "w-full lg:w-[25%] bg-slate-950/20 border border-slate-900/40 rounded-3xl p-5 flex flex-col justify-between shrink-0 shadow-sm glass-panel",
        theme === "light" && "bg-white border-slate-200 shadow-sm"
      )}>
        <div className="space-y-4 overflow-y-auto flex-1 pr-1 flex flex-col">
          {/* New Conversation Button */}
          <button
            onClick={handleNewChat}
            className="w-full py-2.5 px-4 bg-slate-900/60 hover:bg-slate-800/80 text-cyan-405 font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm select-none border border-slate-800/40"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>New Conversation</span>
          </button>

          {/* List of past conversations */}
          <div className="space-y-1 mt-4 flex-1">
            <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider block px-2 mb-2 font-bold">Conversations</span>
            <div className="space-y-1 max-h-[380px] overflow-y-auto pr-0.5">
              {conversations.map((conv) => {
                const isActive = conv.id === activeConvId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => { if (!isQueryRunning) setActiveConvId(conv.id); }}
                    className={cn(
                      "group flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer border border-transparent",
                      isActive 
                        ? "bg-slate-900/50 text-cyan-405 font-bold" 
                        : "text-slate-450 hover:bg-slate-900/20 hover:text-slate-250",
                      theme === "light" && (isActive ? "bg-slate-100 border-slate-200 text-cyan-700 font-bold" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900")
                    )}
                  >
                    <span className="truncate pr-1 select-none flex-1">
                      {conv.title}
                    </span>
                    
                    <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                      {/* Rename */}
                      <button
                        onClick={(e) => handleRenameChat(conv.id, conv.title, e)}
                        className="p-1 rounded hover:bg-slate-800/60 text-slate-400 hover:text-white"
                        title="Rename Chat"
                      >
                        <FileText className="w-3.5 h-3.5" />
                      </button>
                      {/* Delete */}
                      <button
                        onClick={(e) => handleDeleteChat(conv.id, e)}
                        className="p-1 rounded hover:bg-slate-800/60 text-slate-400 hover:text-rose-455"
                        title="Delete Chat"
                      >
                        <span className="text-xs">×</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clear History Button */}
        <button
          onClick={handleClearAll}
          className="mt-6 w-full py-2 px-4 border border-slate-850 hover:bg-slate-950/20 text-slate-500 hover:text-rose-455 font-bold text-[10px] rounded-xl transition-all cursor-pointer"
        >
          Clear History
        </button>
      </div>

      {/* RIGHT PANEL: Chat Area (~75% width visual centerpiece) */}
      <div className={cn(
        "w-full lg:w-[75%] flex-1 bg-slate-950/15 border border-slate-900/40 rounded-3xl p-5 md:p-6 flex flex-col justify-between overflow-hidden relative shadow-sm glass-panel",
        theme === "light" && "bg-white border-slate-200 shadow-sm"
      )}>
        
        {/* MULTI-AGENT PIPELINE VISUALIZER (Collapsing progress list while processing) */}
        <div className="mb-4">
          <AnimatePresence mode="wait">
            {isQueryRunning ? (
              <motion.div 
                key="pipeline-animating"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 28 }}
                className="p-5 bg-slate-950/40 border border-slate-900/40 rounded-2xl space-y-4 mb-2 overflow-hidden glass-panel"
              >
                <div className="flex items-center justify-between text-[10px] font-mono font-bold tracking-wider text-cyan-405">
                  <div className="flex items-center gap-1.5">
                    <BrainCircuit className="w-4 h-4 animate-pulse" />
                    <span>ORCHESTRATING MULTI-AGENT EXECUTION</span>
                  </div>
                  <span className="animate-pulse">STREAM RUNNING...</span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {agents.map((agent) => {
                    const isFinished = agent.status === "success" || agent.status === "error";
                    const isWorking = agent.status === "working";
                    
                    let progressPercent = 0;
                    if (isFinished) progressPercent = 100;
                    else if (isWorking) progressPercent = 55;

                    return (
                      <div key={agent.id} className="space-y-1.5 bg-slate-900/20 p-2.5 rounded-xl border border-slate-900/30">
                        <div className="flex justify-between text-[9px] font-mono font-bold">
                          <span className={cn(
                            isFinished ? "text-emerald-450" : isWorking ? "text-cyan-405 animate-pulse" : "text-slate-500"
                          )}>
                            {isFinished ? "✓ " : isWorking ? "● " : "○ "}
                            {agent.name}
                          </span>
                          <span className="text-slate-500">{progressPercent}%</span>
                        </div>
                        
                        <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            transition={{ duration: 0.3 }}
                            className={cn(
                              "h-full rounded-full",
                              isFinished ? "bg-emerald-500" : isWorking ? "bg-cyan-500" : "bg-slate-800"
                            )}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              // Collapsed status single line
              activeMessages.length > 1 && (
                <motion.div 
                  key="pipeline-completed"
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex items-center gap-2 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/20 border border-emerald-900/15 px-3.5 py-1.5 rounded-xl mb-4 self-start select-none w-fit shadow-sm"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>✓ Multi-Agent Analysis Complete</span>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>

        {/* Message Stream Area */}
        <div className="flex-1 overflow-y-auto pr-1 max-h-[500px] mb-6 flex flex-col justify-start">
          <AnimatePresence>
            {activeMessages.length <= 1 ? (
              /* Beautiful empty state welcoming AI Copilot */
              <motion.div 
                key="chat-empty-state"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4 max-w-xl mx-auto space-y-8 select-none"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-white border border-cyan-500/20">
                  <BrainCircuit className="w-8 h-8 text-cyan-400" />
                </div>
                
                <div className="space-y-2">
                  <h2 className={cn(
                    "text-2xl font-extrabold text-slate-100 tracking-tight",
                    theme === "light" && "text-slate-800"
                  )}>
                    {getGreeting()}
                  </h2>
                  <p className="text-slate-400 text-xs font-semibold leading-relaxed max-w-sm">
                    What decision can CivicMind AI help you make today?
                  </p>
                </div>

                {/* Suggestions prompt Grid */}
                <div className="space-y-3 w-full pt-4">
                  <span className="text-[9px] text-slate-500 font-mono font-bold uppercase tracking-wider block">Suggested Inquiries</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto">
                    {sampleQuestions.map((q, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSuggestionClick(q.text)}
                        className={cn(
                          "p-3 rounded-xl bg-slate-900/30 border border-slate-900/60 hover:border-cyan-500/50 text-slate-400 hover:text-white transition-all text-xs font-semibold cursor-pointer flex justify-between items-center group text-left",
                          theme === "light" && "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 hover:border-cyan-600"
                        )}
                      >
                        <span>{q.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0 ml-1.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              /* Conversation Messages stream */
              <div className="space-y-8">
                {activeMessages.map((message) => {
                  const isUser = message.sender === "user";
                  
                  return (
                    <motion.div 
                      key={message.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className={cn(
                        "flex gap-3.5 text-sm",
                        isUser ? "justify-end" : "justify-start"
                      )}
                    >
                      {!isUser && (
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500/10 to-blue-600/10 flex items-center justify-center text-white shrink-0 mt-0.5 border border-cyan-500/20 shadow-sm">
                          <BrainCircuit className="w-4 h-4 text-cyan-400" />
                        </div>
                      )}

                      <div className={cn(
                        "flex flex-col gap-1 max-w-[82%]",
                        isUser ? "items-end max-w-[62%]" : "items-start"
                      )}>
                        <span className="text-[9px] font-mono text-slate-500 font-bold">
                          {isUser ? "Operations Director" : "AI Copilot"} &bull; {message.timestamp}
                        </span>

                        <div className={cn(
                          "leading-relaxed text-slate-200 font-medium text-xs md:text-sm shadow-none",
                          isUser 
                            ? "p-3 bg-slate-900/60 border border-slate-800/40 text-slate-100 rounded-2xl rounded-tr-none" 
                            : "p-4.5 bg-slate-950/20 border border-transparent rounded-2xl rounded-tl-none",
                          !isUser && theme === "light" && "bg-slate-50/50 text-slate-805",
                          isUser && theme === "light" && "bg-slate-100 border-slate-200 text-slate-900 font-semibold"
                        )}>
                          <p className="text-slate-200 font-medium leading-relaxed">{message.text}</p>

                          {/* Typing indicator */}
                          {message.isProcessing && (
                            <div className="flex flex-col gap-3 mt-4 select-none">
                              <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-405">
                                <Loader2 className="w-3 h-3 animate-spin" />
                                <span>Gemini orchestrating multi-agent decision core...</span>
                              </div>
                              <div className="space-y-2.5 animate-pulse mt-1.5 w-72 md:w-96">
                                <div className="h-3 bg-slate-905 bg-slate-900/60 rounded w-[90%]" />
                                <div className="h-3 bg-slate-905 bg-slate-900/60 rounded w-[75%]" />
                                <div className="h-3 bg-slate-905 bg-slate-900/60 rounded w-[85%]" />
                              </div>
                            </div>
                          )}

                          {/* Response formatted reports (TYPOGRAPHY FIRST, NO CARD NESTING) */}
                          {message.result && (
                            <div className="mt-6 space-y-6 text-left max-w-3xl">
                              
                              {/* Executive Summary Section */}
                              <div className="space-y-1.5">
                                <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-[9px] font-mono tracking-wider uppercase">
                                  <FileText className="w-3.5 h-3.5" />
                                  <span>Executive Summary</span>
                                </div>
                                <p className={cn("text-xs md:text-sm text-slate-350 leading-relaxed font-normal", theme === "light" && "text-slate-700")}>
                                  {message.result.summary}
                                </p>
                              </div>

                              {/* Key Recommendations Section */}
                              <div className="space-y-3 pt-2">
                                <div className="flex items-center gap-1.5 text-cyan-405 font-bold text-[9px] font-mono tracking-wider uppercase">
                                  <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                                  <span>Key Recommendations</span>
                                </div>
                                <div className="space-y-3.5">
                                  {message.result.recommendations.map((rec: any, idx: number) => {
                                    const isHigh = rec.priority === "high" || rec.priority === "critical";
                                    const isMed = rec.priority === "medium";
                                    return (
                                      <div 
                                        key={idx} 
                                        className="text-xs space-y-1 pl-3.5 border-l-2 border-slate-900"
                                      >
                                        <div className="flex justify-between items-start gap-2">
                                          <span className={cn("font-bold text-slate-200 leading-snug", theme === "light" && "text-slate-800")}>
                                            {idx + 1}. {rec.action || String(rec)}
                                          </span>
                                          <span className={cn(
                                            "px-1.5 py-0.5 rounded text-[8px] font-bold font-mono uppercase shrink-0 border",
                                            isHigh ? "bg-rose-500/10 text-rose-455 border-rose-500/20" :
                                            isMed ? "bg-amber-500/10 text-amber-455 border-amber-500/20" :
                                            "bg-blue-500/10 text-blue-455 border-blue-500/20"
                                          )}>
                                            {rec.priority || "low"}
                                          </span>
                                        </div>
                                        {rec.ward && (
                                          <p className="text-[9.5px] text-slate-500 font-semibold leading-relaxed">
                                            Ward: {rec.ward} &bull; Evidence: {rec.evidence}
                                          </p>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Confidence Score & Evidence Metrics Row */}
                              <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pt-3.5 border-t border-slate-900/30 text-xs font-mono">
                                <div className="flex items-center gap-2">
                                  <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider">Confidence Score:</span>
                                  <span className="text-sm font-extrabold text-cyan-405"><AnimatedValue value={message.result.confidence + "%"} /></span>
                                </div>
                                {message.result.evidence && (
                                  <div className="text-[9.5px] text-slate-500 font-bold max-w-sm truncate">
                                    Metrics: {message.result.evidence}
                                  </div>
                                )}
                              </div>

                              {/* Action Bar */}
                              <div className="flex flex-wrap items-center gap-3 pt-2">
                                <button
                                  type="button"
                                  onClick={() => generatePDF(message.result, message.text)}
                                  className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600/10 hover:bg-cyan-650/20 border border-cyan-500/15 text-cyan-405 text-[10px] font-bold rounded-xl transition-all cursor-pointer select-none"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Download Technical PDF</span>
                                </button>
                              </div>

                              {/* Collapsible telemetry */}
                              <details className="border-t border-slate-900/30 pt-3">
                                <summary className="text-[9px] font-mono font-bold tracking-wider text-cyan-505 hover:text-cyan-400 cursor-pointer select-none outline-none uppercase">
                                  Show telemetry variables
                                </summary>
                                
                                <div className="mt-3 space-y-3 pl-2 border-l border-slate-900 font-mono text-[10px] text-slate-400">
                                  {/* IoT Telemetry Metrics */}
                                  <div className="space-y-1 bg-slate-950/20 p-2.5 rounded-xl border border-slate-900/40">
                                    <span className="text-[9px] text-slate-500 font-bold block uppercase">IoT Metrics</span>
                                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[9px]">
                                      <div>Flood Risk: <span className="text-cyan-400">{message.result.riskAnalysis?.floodRisk}%</span></div>
                                      <div>Waste Index: <span className="text-amber-500">{message.result.riskAnalysis?.wasteIndex}</span></div>
                                      <div>Clinic alert: <span className="text-emerald-450">{message.result.riskAnalysis?.healthcareAnomaly ? "Anomaly Detected" : "Nominal"}</span></div>
                                      <div>Congestion: <span className="text-blue-400">{message.result.riskAnalysis?.trafficCongestionLevel}</span></div>
                                    </div>
                                    {message.result.riskAnalysis?.criticalFactor && (
                                      <div className="text-[9px] text-slate-500 mt-1">
                                        Driver: <span className="text-slate-400">"{message.result.riskAnalysis.criticalFactor}"</span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Insights log */}
                                  <div className="space-y-1 bg-slate-950/20 p-2.5 rounded-xl border border-slate-900/40">
                                    <span className="text-[9px] text-slate-500 font-bold block uppercase">Telemetry Logs</span>
                                    <ul className="space-y-1 text-[9px] list-disc pl-3">
                                      {message.result.insights.map((ins: string, iIdx: number) => (
                                        <li key={iIdx}>{ins}</li>
                                      ))}
                                    </ul>
                                  </div>

                                  {/* Authorize dispatches */}
                                  {message.result.nextActions && message.result.nextActions.length > 0 && (
                                    <div className="space-y-2 bg-slate-950/20 p-2.5 rounded-xl border border-slate-900/40">
                                      <span className="text-[9px] text-slate-500 font-bold block uppercase">Dispatch Operations</span>
                                      {successActionMsg && (
                                        <div className="p-2 bg-emerald-550/10 border border-emerald-500/20 text-emerald-455 text-[9px] rounded flex gap-1">
                                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                                          <span>{successActionMsg}</span>
                                        </div>
                                      )}
                                      <div className="flex flex-wrap gap-1.5 pt-1">
                                        {message.result.nextActions.map((action: string, aIdx: number) => (
                                          <button
                                            key={aIdx}
                                            onClick={() => handleNextActionClick(action)}
                                            className="px-2.5 py-1 bg-slate-900/60 border border-slate-800 hover:border-cyan-500 hover:text-white rounded-lg text-[9px] font-bold transition-all cursor-pointer text-slate-350"
                                          >
                                            Authorize {action}
                                          </button>
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </details>
                            </div>
                          )}
                        </div>
                      </div>

                      {isUser && (
                        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-slate-450 shrink-0 mt-0.5 border border-slate-800/40 shadow-sm">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
          <div ref={messagesEndRef} />
        </div>

        {/* BOTTOM PANEL: Suggested Prompts Grid + Custom text search form */}
        <div className="space-y-4 pt-4 border-t border-slate-900/20 dark:border-slate-900/20 light:border-slate-100">
          
          {/* Suggestions block: visible only when chat hasn't started */}
          {activeMessages.length <= 1 && !isQueryRunning && (
            <div className="space-y-2 animate-in fade-in duration-300">
              <div className="flex items-center gap-1.5 text-cyan-400 font-bold text-[9px] font-mono tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Suggested Decisions</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {sampleQuestions.map((q, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(q.text)}
                    className={cn(
                      "px-3.5 py-2 rounded-xl bg-slate-900/30 border border-slate-900/60 hover:border-cyan-500/50 text-slate-400 hover:text-white transition-all text-xs font-semibold cursor-pointer flex items-center gap-1.5 group select-none",
                      theme === "light" && "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900 hover:border-cyan-600"
                    )}
                  >
                    <span>{q.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-30 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form input bar */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="relative flex items-center">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask CivicMind AI Copilot (e.g. Predict flood risk, collect sanitation waste, check grid load...)"
                disabled={isQueryRunning}
                className={cn(
                  "w-full h-12 pl-4 pr-24 rounded-2xl bg-slate-950/40 border border-slate-900/60 text-xs text-slate-250 placeholder-slate-550 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/10 transition-all duration-200",
                  theme === "light" && "bg-slate-100 border-slate-200 text-slate-850 placeholder-slate-400 focus:border-cyan-600",
                  isQueryRunning && "opacity-50 cursor-not-allowed"
                )}
              />
              
              <div className="absolute right-2.5 flex items-center gap-1.5">
                {/* Image upload icon */}
                <button
                  type="button"
                  onClick={handleMockAttachment}
                  disabled={isQueryRunning}
                  className={cn(
                    "p-2 rounded-lg text-slate-550 hover:text-slate-350 hover:bg-slate-800/20 transition-all cursor-pointer",
                    theme === "light" && "hover:bg-slate-200"
                  )}
                  title="Upload spatial telemetry"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                
                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isQueryRunning || !inputVal.trim()}
                  className={cn(
                    "h-8.5 px-3.5 rounded-xl bg-cyan-650 hover:bg-cyan-600 text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed border border-cyan-550/10",
                    theme === "light" && "bg-cyan-700 hover:bg-cyan-600"
                  )}
                >
                  <Send className="w-3 h-3" />
                  <span>Send</span>
                </button>
              </div>
            </div>

            {visionFile && (
              <div className="flex items-center gap-2 text-[9px] text-cyan-405 font-mono bg-cyan-950/15 border border-cyan-900/20 self-start px-2.5 py-1 rounded-lg animate-in fade-in duration-200">
                <Eye className="w-3.5 h-3.5 animate-pulse" />
                <span>Spatial telemetry loaded: {visionFile}</span>
                <button type="button" onClick={() => setVisionFile(null)} className="text-slate-500 hover:text-white font-bold ml-1.5">×</button>
              </div>
            )}
          </form>
        </div>

      </div>

    </div>
  );
}
