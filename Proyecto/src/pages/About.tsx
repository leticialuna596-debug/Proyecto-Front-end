import React from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import { HelpCircle, Star, Target, Users, BookOpen } from "lucide-react";

export const About: React.FC = () => {
  const { t, language } = useApp();

  const values = [
    {
      id: "val-1",
      icon: <Target className="w-5 h-5 text-emerald-500" />,
      titleKey: "about.value.sustainability",
      descKey: "about.value.sustainability.desc"
    },
    {
      id: "val-2",
      icon: <Star className="w-5 h-5 text-blue-500" />,
      titleKey: "about.value.innovation",
      descKey: "about.value.innovation.desc"
    },
    {
      id: "val-3",
      icon: <HelpCircle className="w-5 h-5 text-amber-500" />,
      titleKey: "about.value.integrity",
      descKey: "about.value.integrity.desc"
    }
  ];

  const team = [
    {
      name: "Dra. Elena Rostova",
      roleKey: "about.team.role1",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Ing. Marcus Vance",
      roleKey: "about.team.role2",
      avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "MSc. Camila Silva",
      roleKey: "about.team.role3",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80"
    }
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="about-page-root">
      
      {/* Page Banner */}
      <Banner 
        title={t("about.title")} 
        subtitle={t("about.subtitle")}
        icon={<BookOpen className="w-8 h-8 text-white" />}
      />

      {/* History and academic background */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center" id="about-history">
        <div className="space-y-4">
          <h2 className="text-2xl font-extrabold tracking-tight theme-text-color font-sans-custom">
            {t("about.history.title")}
          </h2>
          <p className="text-sm theme-text-muted-color leading-relaxed font-medium">
            {t("about.history.desc")}
          </p>
          <div className="bg-zinc-50 dark:bg-zinc-900/40 p-4 rounded-xl border border-dashed theme-border-color text-xs theme-text-muted-color font-mono">
            {language === "es"
              ? "Cátedra: Ingeniería de Software Web (INF460). Tutoría y desarrollo integral por alumnos."
              : "Course: Web Software Engineering (INF460). Integrally tutored and developed by students."}
          </div>
        </div>

        {/* Decorative graphic */}
        <div className="relative aspect-video rounded-3xl overflow-hidden border theme-border-color shadow-sm" id="about-img-box">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80" 
            alt="EcoSphere lab"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent" />
        </div>
      </div>

      {/* Corporate Values */}
      <div className="space-y-6" id="about-values">
        <h3 className="text-xl font-extrabold tracking-tight text-center theme-text-color font-sans-custom">
          {t("about.values.title")}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v) => (
            <div key={v.id} className="eco-card space-y-4" id={`value-card-${v.id}`}>
              <div className="w-10 h-10 rounded-xl theme-primary-bg-light flex items-center justify-center theme-primary-color">
                {v.icon}
              </div>
              <h4 className="text-base font-bold theme-text-color font-sans-custom">
                {t(v.titleKey)}
              </h4>
              <p className="text-xs theme-text-muted-color leading-relaxed">
                {t(v.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership Team list */}
      <div className="space-y-6" id="about-team">
        <h3 className="text-xl font-extrabold tracking-tight text-center theme-text-color font-sans-custom">
          {t("about.team.title")}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {team.map((member, idx) => (
            <div key={idx} className="eco-card text-center space-y-4" id={`team-member-${idx}`}>
              <div className="w-20 h-20 rounded-full overflow-hidden mx-auto border-2 border-[var(--theme-primary)]">
                <img 
                  src={member.avatar} 
                  alt={member.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-tight theme-text-color font-sans-custom">
                  {member.name}
                </h4>
                <p className="text-[10px] uppercase font-bold tracking-wider theme-primary-color mt-0.5">
                  {t(member.roleKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default About;
