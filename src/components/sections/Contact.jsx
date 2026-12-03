
import { useState } from "react";
import {
  Mail,
  Github,
  Linkedin,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Smartphone,
  Send,
  Loader2
} from "lucide-react";
import contact from "../../data/contact.json";

const PHONE_NUMBER = "+639458141949";
const WHATSAPP_NUMBER = "639458141949";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [formStatus, setFormStatus] = useState("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setFormStatus("loading");
    setStatusMessage("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${contact.email}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: `New Portfolio Inquiry from ${formData.name}`,
            _replyto: formData.email
          })
        }
      );

      const result = await response.json();

      if (String(result.success) !== "true") {
        throw new Error(
          result.message || "Unable to send your inquiry. Please try again."
        );
      }

      setFormStatus("success");
      setStatusMessage(
        "Your inquiry has been submitted successfully. Thank you for reaching out!"
      );

      setFormData({
        name: "",
        email: "",
        message: ""
      });
    } catch (error) {
      setFormStatus("error");
      setStatusMessage(
        error.message ||
          "Something went wrong. Please try again or contact me directly."
      );
    }
  };

  const socialLinks = [
    { icon: Github, link: contact.github, label: "GitHub" },
    { icon: Linkedin, link: contact.linkedin, label: "LinkedIn" }
  ];

  const whatsappMessage = encodeURIComponent(
    "Hello Fusen! I found your portfolio and would like to discuss a project."
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
  const smsLink = `sms:${PHONE_NUMBER}`;

  return (
    <section
      id="contact"
      className="bg-[#E8E8E8] px-6 py-24 text-[#151515] md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-16 md:mb-20">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-[2px] w-8 bg-[#F02D78]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#929292]">
              Get In Touch
            </span>
          </div>

          <h2 className="text-5xl font-black leading-[0.85] tracking-[-0.08em] sm:text-7xl lg:text-8xl">
            {contact.title}
          </h2>
        </div>

        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
          {/* Contact Information */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="mb-12 max-w-md text-lg leading-relaxed text-[#777777] md:text-xl">
                {contact.description}
              </p>

              {/* Email */}
              <a
                href={`mailto:${contact.email}`}
                className="group inline-flex items-center gap-4"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#151515] text-white transition-colors duration-300 group-hover:bg-[#F02D78]">
                  <Mail size={19} />
                </div>

                <div>
                  <span className="mb-1 block text-[9px] uppercase tracking-[0.2em] text-[#929292]">
                    Email Me
                  </span>

                  <span className="text-sm font-semibold underline decoration-[#BFC3C7] underline-offset-4 transition-colors group-hover:decoration-[#F02D78] md:text-base">
                    {contact.email}
                  </span>
                </div>

                <ArrowUpRight
                  size={17}
                  className="ml-2 text-[#929292] transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#F02D78]"
                />
              </a>

              {/* Direct Contact Options */}
              <div className="mt-12 space-y-4">
                <span className="mb-5 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#929292]">
                  Contact Me Directly
                </span>

                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex w-full items-center justify-between rounded-xl border border-[#CFCFCF] bg-transparent p-5 transition-all duration-300 hover:border-[#25D366] hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#151515] text-white transition-colors group-hover:bg-[#25D366]">
                      <MessageCircle size={19} />
                    </div>

                    <div>
                      <span className="block text-sm font-bold">
                        WhatsApp Me
                      </span>
                      <span className="text-xs text-[#929292]">
                        Chat directly with me
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#929292] transition-all group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>

                <a
                  href={smsLink}
                  className="group flex w-full items-center justify-between rounded-xl border border-[#CFCFCF] bg-transparent p-5 transition-all duration-300 hover:border-[#F02D78] hover:bg-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#151515] text-white transition-colors group-hover:bg-[#F02D78]">
                      <Smartphone size={19} />
                    </div>

                    <div>
                      <span className="block text-sm font-bold">
                        Text Me
                      </span>
                      <span className="text-xs text-[#929292]">
                        {PHONE_NUMBER}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#929292] transition-all group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-16">
              <span className="mb-5 block text-[9px] font-bold uppercase tracking-[0.25em] text-[#929292]">
                Find Me Online
              </span>

              <div className="flex gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C5C5C5] text-[#151515] transition-all duration-300 hover:-translate-y-1 hover:border-[#151515] hover:bg-[#151515] hover:text-white"
                  >
                    <social.icon size={19} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl border border-[#DADADA] bg-white p-7 shadow-[0_20px_60px_rgba(0,0,0,0.04)] md:p-12 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="mb-10 flex items-center justify-between gap-4">
                <h3 className="text-2xl font-black tracking-tight md:text-3xl">
                  Let's Talk.
                </h3>

                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#929292]">
                  Contact Form
                </span>
              </div>

              {/* Full Name */}
              <div className="space-y-3">
                <label
                  htmlFor="contact-name"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#929292]"
                >
                  Full Name
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full border-b border-[#DADADA] bg-transparent px-0 py-4 text-base font-medium transition-colors placeholder:text-[#BFC3C7] focus:border-[#F02D78] focus:outline-none"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-3">
                <label
                  htmlFor="contact-email"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#929292]"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full border-b border-[#DADADA] bg-transparent px-0 py-4 text-base font-medium transition-colors placeholder:text-[#BFC3C7] focus:border-[#F02D78] focus:outline-none"
                />
              </div>

              {/* Message */}
              <div className="space-y-3">
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#929292]"
                >
                  Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={5000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none border-b border-[#DADADA] bg-transparent px-0 py-4 text-base font-medium transition-colors placeholder:text-[#BFC3C7] focus:border-[#F02D78] focus:outline-none"
                />
              </div>

              {/* Status Message */}
              {statusMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg p-4 text-sm leading-relaxed ${
                    formStatus === "success"
                      ? "bg-green-50 text-green-700"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {statusMessage}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={formStatus === "loading"}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#151515] px-7 py-5 text-xs font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#F02D78] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {formStatus === "loading" ? (
                  <>
                    Sending Inquiry
                    <Loader2 size={17} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Inquiry
                    <Send size={17} />
                  </>
                )}
              </button>

              <p className="text-center text-xs leading-relaxed text-[#929292]">
                Your message will be sent securely through our contact form
                service. I'll get back to you using your provided email.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
