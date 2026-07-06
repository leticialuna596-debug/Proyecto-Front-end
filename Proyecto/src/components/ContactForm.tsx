import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Send, CheckCircle } from "lucide-react";

export const ContactForm: React.FC = () => {
  const { t, language } = useApp();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    // Simulate sending
    setIsSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMessage("");
    }, 2000);
  };

  return (
    <div className="eco-card" id="contact-form-widget">
      {isSubmitted ? (
        <div className="py-12 text-center space-y-4 animate-fade-in" id="contact-form-success">
          <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto animate-bounce" />
          <h3 className="text-xl font-bold theme-text-color font-sans-custom">
            {language === "es" ? "¡Mensaje Enviado!" : "Message Sent!"}
          </h3>
          <p className="text-xs theme-text-muted-color max-w-sm mx-auto font-medium">
            {t("contact.form.success")}
          </p>
          <button
            id="btn-new-contact-msg"
            onClick={() => setIsSubmitted(false)}
            className="eco-button-secondary text-xs mt-4"
          >
            {language === "es" ? "Enviar otro mensaje" : "Send another message"}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" id="contact-form-fields">
          <h3 className="text-lg font-extrabold theme-text-color mb-2 font-sans-custom">
            {t("contact.form.title")}
          </h3>

          {/* Name Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold theme-text-muted-color uppercase">
              {t("contact.form.name")}
            </label>
            <input
              type="text"
              id="contact-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Jean-Luc Picard"
              className="eco-input text-xs"
            />
          </div>

          {/* Email Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold theme-text-muted-color uppercase">
              {t("contact.form.email")}
            </label>
            <input
              type="email"
              id="contact-email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. captain@starfleet.org"
              className="eco-input text-xs"
            />
          </div>

          {/* Message Field */}
          <div className="space-y-1">
            <label className="text-xs font-semibold theme-text-muted-color uppercase">
              {t("contact.form.message")}
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={language === "es" ? "Escribe tu consulta aquí..." : "Write your inquiry here..."}
              className="eco-input text-xs resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            id="contact-submit-btn"
            type="submit"
            className="eco-button-primary w-full flex items-center justify-center gap-2 text-xs font-bold"
          >
            <Send className="w-3.5 h-3.5" />
            {language === "es" ? "Enviar Mensaje" : "Send Message"}
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
