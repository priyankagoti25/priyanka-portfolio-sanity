import { motion } from "motion/react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

interface AboutData {
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
}

function ContactLeft({
  about,
  inView,
}: {
  about?: AboutData;
  inView: boolean;
}) {
  const email = about?.email || "goti.priyanka25@gmail.com";
  const phone = about?.phone || "+91 8128804251";
  const location = about?.location || "Surat, Gujarat, India";
  const linkedin =
    about?.linkedin || "https://www.linkedin.com/in/priyanka-goti-/";

  return (
    <div>
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="font-display text-[clamp(32px,4vw,48px)] font-bold text-[#1a1a1a] leading-[1.15] mb-5"
      >
        Let&apos;s build{" "}
        <span className="text-[#c8956c] italic">something great.</span>
      </motion.h2>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="text-[#6b6b6b] leading-[1.75] mb-10 text-[15px]"
      >
        I&apos;m open to freelance projects and full-time opportunities. Whether
        you have a project in mind or just want to say hi — my inbox is always
        open.
      </motion.p>

      {/* Contact items */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.3 }}
        className="flex flex-col gap-5 mb-10"
      >
        {[
          {
            Icon: EnvelopeIcon,
            label: "Email",
            value: email,
            href: `mailto:${email}`,
          },
          {
            Icon: PhoneIcon,
            label: "Phone",
            value: phone,
            href: `tel:${phone.replace(/\s/g, "")}`,
          },
          { Icon: MapPinIcon, label: "Location", value: location, href: null },
        ].map(({ Icon, label, value, href }) => (
          <div key={label} className="flex items-center gap-4">
            {/* Icon */}
            <div className="w-12 h-12 rounded-full bg-white border border-[#e8e4df] flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-[#c8956c]" />
            </div>

            {/* Text */}
            <div>
              <div className="text-[11px] text-[#9b9b9b] mb-[2px] font-mono">
                {label}
              </div>

              {href ? (
                <a
                  href={href}
                  className="text-[14px] text-[#2d2d2d] font-medium transition-colors duration-200 hover:text-[#c8956c]"
                >
                  {value}
                </a>
              ) : (
                <span className="text-[14px] text-[#2d2d2d] font-medium">
                  {value}
                </span>
              )}
            </div>
          </div>
        ))}
      </motion.div>

      {/* CTA Button */}
      <motion.a
        href={linkedin}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.55, delay: 0.4 }}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1a1a] text-white text-[14px] font-medium transition-colors duration-300 hover:bg-[#c8956c]"
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-2.238-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
        Connect on LinkedIn
      </motion.a>
    </div>
  );
}

export default ContactLeft;
