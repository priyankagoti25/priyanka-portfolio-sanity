"use client";
import { useRef } from "react";
import { motion, useInView } from "motion/react";
import ContactLeft from "../ContactLeft";
import ContactRight from "../ContactRight";

interface AboutData { email?: string; phone?: string; location?: string; linkedin?: string; }

export default function ContactSection({ about }: { about?: AboutData }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
 


  return (
    <section id="contact" ref={ref} style={{ padding: "112px 24px", background: "#faf8f5" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
          style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 64 }}>
          <span style={{ fontSize: 11, letterSpacing: "0.2em", color: "#c8956c", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>05 / Contact</span>
          <div style={{ height: 1, flex: 1, background: "#e8e4df" }} />
        </motion.div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 64 }}>
          {/* Left */}
          <ContactLeft about={about} inView={inView}></ContactLeft>

          {/* Right: form */}
          {/* <ContactRight inView={inView}/> */}
        </div>
      </div>
    </section>
  );
}
