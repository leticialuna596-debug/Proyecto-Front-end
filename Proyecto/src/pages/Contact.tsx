import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import ContactForm from "../components/ContactForm";
import { Mail, Phone, MapPin, MessageSquare } from "lucide-react";

export const Contact: React.FC = () => {
  const { t, language } = useApp();

  const offices = [
    { city: "Potosí, Bolivia", address: "Calle Ayacucho 45, Potosí", phone: "+591 2 622 4811", email: "latam.hq@ecosphere-sol.com" },
    { city: "Copenhagen, Denmark", address: "Nørrebrogade 45, København", phone: "+45 35 22 89 00", email: "europe.hq@ecosphere-sol.com" },
    { city: "San Francisco, USA", address: "100 Pine St, San Francisco", phone: "+1 415 882 1920", email: "usa.hq@ecosphere-sol.com" }
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="contact-page-root">
      
      {/* Banner */}
      <Banner 
        title={t("contact.title")} 
        subtitle={t("contact.subtitle")}
        icon={<MessageSquare className="w-8 h-8 text-white" />}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="contact-split-layout">
        
        {/* Left Column: Office Lists & Support Info */}
        <div className="lg:col-span-5 space-y-6" id="contact-office-lists">
          <div className="eco-card space-y-6">
            <h3 className="text-lg font-bold theme-text-color font-sans-custom">
              {t("contact.info.title")}
            </h3>

            <div className="space-y-6">
              {offices.map((office, idx) => (
                <div key={idx} className="space-y-2 border-b theme-border-color pb-4 last:border-b-0 last:pb-0">
                  <h4 className="font-extrabold text-sm theme-text-color font-sans-custom">
                    {office.city}
                  </h4>
                  <div className="space-y-1.5 text-xs theme-text-muted-color">
                    <p className="flex items-center gap-1.5 font-medium">
                      <MapPin className="w-3.5 h-3.5 theme-primary-color flex-shrink-0" />
                      {office.address}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 theme-primary-color flex-shrink-0" />
                      {office.phone}
                    </p>
                    <p className="flex items-center gap-1.5 font-mono">
                      <Mail className="w-3.5 h-3.5 theme-primary-color flex-shrink-0" />
                      {office.email}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="eco-card space-y-3" id="contact-hours-card">
            <h4 className="font-bold text-sm theme-text-color font-sans-custom">
              {t("contact.hours.title")}
            </h4>
            <p className="text-xs theme-text-muted-color leading-relaxed font-medium">
              {t("contact.hours.desc")}
            </p>
          </div>
        </div>

        {/* Right Column: Reusable ContactForm */}
        <div className="lg:col-span-7" id="contact-form-side">
          <ContactForm />
        </div>

      </div>

    </div>
  );
};

export default Contact;
