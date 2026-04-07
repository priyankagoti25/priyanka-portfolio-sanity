import {
  PaperAirplaneIcon,
  CheckCircleIcon,
} from "@heroicons/react/24/outline";
import { motion } from "motion/react";
import { useState } from "react";

function ContactRight({ inView }: { inView: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const inputClass =
    "w-full px-4 py-[13px] rounded-xl bg-[#faf8f5] border border-[#e8e4df] text-sm text-[#1a1a1a] outline-none font-sans transition focus:border-[#c8956c] focus:shadow-[0_0_0_3px_rgba(200,149,108,0.1)]";

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: 0.2, ease: "easeOut" }}
    >
      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-[#e8e4df] p-12 flex flex-col items-center justify-center text-center min-h-100"
        >
          <CheckCircleIcon className="w-16 h-16 text-green-500 mb-4" />

          <h3 className="font-display text-2xl font-bold text-[#1a1a1a] mb-2">
            Message sent!
          </h3>

          <p className="text-sm text-[#6b6b6b]">
            Thank you! I&apos;ll get back to you as soon as possible.
          </p>

          <button
            onClick={() => setStatus("idle")}
            className="mt-8 px-7 py-3 rounded-full bg-[#1a1a1a] text-white text-sm font-medium transition hover:bg-[#c8956c]"
          >
            Send another
          </button>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border border-[#e8e4df] p-8 flex flex-col gap-5"
        >
          <div className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4">
            {[
              {
                name: "name",
                label: "Your name",
                placeholder: "Jane Smith",
                type: "text",
              },
              {
                name: "email",
                label: "Email address",
                placeholder: "jane@company.com",
                type: "email",
              },
            ].map((f) => (
              <div key={f.name}>
                <label className="block text-[11px] text-[#9b9b9b] mb-1.5 font-mono">
                  {f.label}
                </label>

                <input
                  type={f.type}
                  name={f.name}
                  value={(form as Record<string, string>)[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  required
                  className={inputClass}
                />
              </div>
            ))}
          </div>

          <div>
            <label className="block text-[11px] text-[#9b9b9b] mb-1.5 font-mono">
              Message
            </label>

            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or opportunity…"
              required
              rows={6}
              className={`${inputClass} resize-none`}
            />
          </div>

          {status === "error" && (
            <p className="text-[13px] text-red-500">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className={`flex items-center justify-center gap-2 px-6 py-4 rounded-xl text-sm font-medium text-white transition
        ${
          status === "loading"
            ? "bg-[#9b9b9b] cursor-not-allowed"
            : "bg-[#1a1a1a] hover:bg-[#c8956c]"
        }`}
          >
            {status === "loading" ? (
              <>
                <svg
                  className="w-4 h-4 animate-spin"
                  viewBox="0 0 24 24"
                  fill="none"
                >
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    opacity="0.25"
                  />
                  <path
                    fill="currentColor"
                    opacity="0.75"
                    d="M4 12a8 8 0 018-8v8z"
                  />
                </svg>
                Sending…
              </>
            ) : (
              <>
                Send message
                <PaperAirplaneIcon className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default ContactRight;
