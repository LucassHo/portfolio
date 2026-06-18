import React, { useState, useEffect } from "react";
import { Mail, Send, CheckCircle2, AlertCircle, Clock, Trash2, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Inquiry } from "../types";

export default function ContactForm() {
  // Input fields state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Collaboration / Project Proposal");
  const [message, setMessage] = useState("");

  // Validation / interaction state
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showInquiryLogs, setShowInquiryLogs] = useState(false);

  // Load persisted in-browser submitted tests on startup
  useEffect(() => {
    try {
      const saved = localStorage.getItem("lucas_portfolio_inquiries");
      if (saved) {
        setInquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Failed to load local storage inquiries", e);
    }
  }, []);

  // Save to locale storage helper
  const saveInquiriesToStore = (newInquiries: Inquiry[]) => {
    setInquiries(newInquiries);
    localStorage.setItem("lucas_portfolio_inquiries", JSON.stringify(newInquiries));
  };

  // Inline dynamic validator
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters long";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please provide a valid email address (e.g. name@domain.com)";
    }

    if (!message.trim()) {
      newErrors.message = "Message text is required";
    } else if (message.trim().length < 10) {
      newErrors.message = "Message details must be at least 10 characters long";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate actual asynchronous network api delay for high polish
    setTimeout(() => {
      const newInquiry: Inquiry = {
        id: "inq-" + Math.random().toString(36).substring(2, 9),
        name: name.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
          month: "short",
          day: "numeric",
          year: "numeric"
        }),
        replied: false,
      };

      const freshList = [newInquiry, ...inquiries];
      saveInquiriesToStore(freshList);

      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Clear values but keep subject default
      setName("");
      setEmail("");
      setMessage("");
      setErrors({});
    }, 1200);
  };

  const handleDeleteInquiry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = inquiries.filter((inq) => inq.id !== id);
    saveInquiriesToStore(updated);
  };

  const handleClearAllInquiries = () => {
    if (window.confirm("Are you sure you want to clear your submitted message history logs?")) {
      saveInquiriesToStore([]);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 border-t border-gray-100 dark:border-neutral-800/80">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="space-y-2 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white tracking-tight flex items-center gap-1.5 flex-wrap">
            <Mail className="text-teal-500" size={20} />
            Let's Collaborate
          </h2>
          <p className="text-xs text-gray-400 font-mono tracking-wider">SECURE CUSTOM INQUIRIES ROUTER</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          {/* Pitch Info Left Block */}
          <div className="md:col-span-5 space-y-6">
            <div className="bg-teal-500/5 dark:bg-teal-500/5 border border-teal-500/10 dark:border-teal-400/10 p-6 rounded-2xl space-y-4">
              <h3 className="text-sm font-bold text-teal-600 dark:text-teal-400 font-mono uppercase tracking-wider">Hiring Quickspecs</h3>
              <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                Currently located in <strong>Vancouver, BC</strong> (Open to global remote contracts, hybrid arrangements inside Vancouver BC or co-op relocation terms).
              </p>
              
              <div className="space-y-2.5 text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  <span>Summer/Fall 2026 Co-op opportunities</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  <span>Full-Stack Development (TypeScript, Next.js)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                  <span>Data Science pipelines (Python, Pandas, ML frameworks)</span>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              * By submitting this inquiry, your input persists locally in your client's Sandboxed Database logs so you can preview, delete, or inspect the submitted data payload structure directly.
            </p>
          </div>

          {/* Actual Contact Form Block */}
          <div className="md:col-span-7">
            
            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  key="success-box"
                  id="inquiry-success-container"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 dark:border-emerald-900/30 p-8 rounded-2xl text-center space-y-4"
                >
                  <div className="flex justify-center">
                    <span className="p-3 bg-emerald-500/10 dark:bg-emerald-500/20 rounded-full text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={32} />
                    </span>
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-base font-bold text-emerald-800 dark:text-emerald-400">Message Dispatched Securely!</h3>
                    <p className="text-xs text-emerald-700/80 dark:text-emerald-300 max-w-sm mx-auto leading-relaxed">
                      Thank you! Your message payload has been generated and appended. It is logged below under "My Submissions Archive" for verification.
                    </p>
                  </div>

                  <button
                    id="btn-back-to-form"
                    onClick={() => { setSubmitSuccess(false); setShowInquiryLogs(true); }}
                    className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-800 dark:hover:bg-emerald-700 text-xs font-semibold shadow-xs hover:shadow-xs transition-all cursor-pointer"
                  >
                    Send Another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  id="actual-contact-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-name" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Full Name
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      placeholder="e.g. Jessica Chen"
                      value={name}
                      onChange={(e) => { setName(e.target.value); if(errors.name) validateForm(); }}
                      className={`w-full text-xs bg-white dark:bg-neutral-900 border rounded-xl px-4 py-3 outline-hidden focus:border-teal-500 dark:focus:border-teal-500 font-medium transition-colors ${
                        errors.name 
                          ? "border-red-400 dark:border-red-900 bg-red-50/10" 
                          : "border-gray-200 dark:border-neutral-800 text-gray-800 dark:text-white"
                      }`}
                    />
                    {errors.name && (
                      <span className="text-[10px] text-red-500 dark:text-red-400 flex items-center gap-1 font-semibold pl-1">
                        <AlertCircle size={10} />
                        {errors.name}
                      </span>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-email" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Email Address
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      placeholder="e.g. jessica.chen@company.com"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if(errors.email) validateForm(); }}
                      className={`w-full text-xs bg-white dark:bg-neutral-900 border rounded-xl px-4 py-3 outline-hidden focus:border-teal-500 dark:focus:border-teal-500 font-medium transition-colors ${
                        errors.email 
                          ? "border-red-400 dark:border-red-900 bg-red-50/10" 
                          : "border-gray-200 dark:border-neutral-800 text-gray-800 dark:text-white"
                      }`}
                    />
                    {errors.email && (
                      <span className="text-[10px] text-red-500 dark:text-red-400 flex items-center gap-1 font-semibold pl-1">
                        <AlertCircle size={10} />
                        {errors.email}
                      </span>
                    )}
                  </div>

                  {/* Subject Dropdown Select */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-subject" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Inquiry Category
                    </label>
                    <select
                      id="inquiry-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full text-xs bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-800 rounded-xl px-4 py-3 pointer-events-auto outline-hidden focus:border-teal-500 dark:focus:border-teal-500 font-medium text-gray-800 dark:text-white cursor-pointer"
                    >
                      <option value="Collaboration / Project Proposal">Collaboration / Project Proposal</option>
                      <option value="Full-time Work Offer">Full-time Offer</option>
                      <option value="Internship / Co-op Opportunity">Internship or Co-op Option</option>
                      <option value="General Conversation / Say Hello!">Just Saying Hello 👋</option>
                    </select>
                  </div>

                  {/* Message Input */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-message" className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Message Details
                    </label>
                    <textarea
                      id="inquiry-message"
                      rows={5}
                      placeholder="Hi Lucas, let's chat about a role or collaboration proposal, or share details about your target project..."
                      value={message}
                      onChange={(e) => { setMessage(e.target.value); if(errors.message) validateForm(); }}
                      className={`w-full text-xs bg-white dark:bg-neutral-900 border rounded-xl px-4 py-3 outline-hidden focus:border-teal-500 dark:focus:border-teal-500 font-medium transition-colors ${
                        errors.message 
                          ? "border-red-400 dark:border-red-900 bg-red-50/10" 
                          : "border-gray-200 dark:border-neutral-800 text-gray-800 dark:text-white"
                      }`}
                    />
                    {errors.message && (
                      <span className="text-[10px] text-red-500 dark:text-red-400 flex items-center gap-1 font-semibold pl-1 font-sans">
                        <AlertCircle size={10} />
                        {errors.message}
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-inquiry-button"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-between px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-600 disabled:opacity-75 text-white text-xs font-semibold shadow-xs hover:shadow-xs transition-all cursor-pointer active:scale-95"
                  >
                    <span>{isSubmitting ? "Dispatched Transmission..." : "Send Secure Message"}</span>
                    <Send size={13} className={isSubmitting ? "animate-pulse" : ""} />
                  </button>

                </motion.form>
              )}
            </AnimatePresence>

          </div>

        </div>

        {/* Local Sandboxed Database Archive */}
        <div className="mt-16 pt-8 border-t border-gray-200/20 dark:border-neutral-800/40">
          <div className="flex items-center justify-between mb-4">
            <button
              id="toggle-submissions-btn"
              onClick={() => setShowInquiryLogs(!showInquiryLogs)}
              className="text-xs font-mono font-bold text-gray-500 hover:text-gray-800 dark:hover:text-gray-200 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Clock size={12} />
              {showInquiryLogs ? "Hide" : "Show"} My Submissions Archive ({inquiries.length})
            </button>

            {inquiries.length > 0 && showInquiryLogs && (
              <button
                id="clear-submissions-btn"
                onClick={handleClearAllInquiries}
                className="text-[10px] font-mono text-red-500 hover:text-red-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Trash2 size={10} />
                Reset Sandbox Logs
              </button>
            )}
          </div>

          <AnimatePresence>
            {showInquiryLogs && (
              <motion.div
                id="submissions-drawer"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden space-y-3"
              >
                {inquiries.length === 0 ? (
                  <p className="text-xs text-gray-400 italic py-2 bg-gray-50/50 dark:bg-neutral-900/40 border border-gray-100 dark:border-neutral-800/50 px-4 rounded-xl text-center">
                    No submitted inquiries logged in local cache yet. Use the form above to post one!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 gap-3 max-h-[300px] overflow-y-auto pr-1">
                    {inquiries.map((inq) => (
                      <div 
                        key={inq.id}
                        className="bg-gray-50 dark:bg-neutral-900 border border-gray-200/50 dark:border-neutral-800 rounded-xl p-4 flex items-start justify-between gap-4 relative group"
                      >
                        <div className="space-y-1.5 flex-1 select-text">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-xs text-gray-900 dark:text-white">{inq.name}</span>
                            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-mono">({inq.email})</span>
                          </div>
                          
                          <div className="text-[10px] font-bold text-teal-600 dark:text-teal-400 font-mono uppercase">
                            RE: {inq.subject}
                          </div>

                          <p className="text-xs text-gray-600 dark:text-gray-300 italic whitespace-pre-wrap leading-relaxed">
                            "{inq.message}"
                          </p>

                          <div className="text-[9px] font-mono text-gray-400 dark:text-gray-500 flex items-center gap-1">
                            <Clock size={9} />
                            <span>Received {inq.timestamp}</span>
                          </div>
                        </div>

                        <button
                          id={`delete-inquiry-${inq.id}`}
                          onClick={(e) => handleDeleteInquiry(inq.id, e)}
                          className="p-1 px-1.5 rounded-md hover:bg-red-50 dark:hover:bg-red-950/20 text-gray-400 hover:text-red-500 border border-transparent hover:border-red-100 dark:hover:border-red-900/20 transition-all cursor-pointer opacity-70 group-hover:opacity-100"
                          title="Delete inquiry from locally stored database logs"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
