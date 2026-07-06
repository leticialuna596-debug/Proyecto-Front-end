import React, { useState } from "react";
import { useApp, ProjectProposal } from "../context/AppContext";
import { Mail, User, DollarSign, Calendar, Layers, Search, Filter } from "lucide-react";

export const ProposalList: React.FC = () => {
  const { proposals, t, language } = useApp();
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const filteredProposals = proposals.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          p.contactName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || p.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "Renewable Energy": return t("form.cat.energy");
      case "Water Conservation": return t("form.cat.water");
      case "Circular Economy": return t("form.cat.waste");
      case "Reforestation / Agriculture": return t("form.cat.reforest");
      default: return cat;
    }
  };

  return (
    <div className="space-y-6" id="proposal-list-component">
      {/* Search and Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3 p-4 bg-zinc-50 dark:bg-zinc-900/40 border theme-border-color rounded-2xl">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            id="proposal-search-input"
            placeholder={language === "es" ? "Buscar propuestas por título o autor..." : "Search proposals by title or author..."}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-xs bg-white dark:bg-zinc-950 border theme-border-color rounded-xl pl-10 pr-4 py-2.5 outline-none focus:border-[var(--theme-primary)]"
          />
        </div>

        {/* Category filter dropdown */}
        <div className="relative">
          <select
            id="proposal-cat-select"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="text-xs font-semibold bg-white dark:bg-zinc-950 border theme-border-color rounded-xl px-4 py-2.5 outline-none cursor-pointer focus:border-[var(--theme-primary)]"
          >
            <option value="all">{language === "es" ? "Todas las categorías" : "All Categories"}</option>
            <option value="Renewable Energy">{t("form.cat.energy")}</option>
            <option value="Water Conservation">{t("form.cat.water")}</option>
            <option value="Circular Economy">{t("form.cat.waste")}</option>
            <option value="Reforestation / Agriculture">{t("form.cat.reforest")}</option>
          </select>
        </div>
      </div>

      {/* Grid of registered items */}
      {filteredProposals.length === 0 ? (
        <div className="eco-card text-center py-12 space-y-3" id="proposals-empty-box">
          <Layers className="w-12 h-12 text-slate-300 mx-auto animate-pulse" />
          <p className="text-sm theme-text-muted-color font-semibold">
            {t("form.list.empty")}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="proposals-display-grid">
          {filteredProposals.map((item) => (
            <div
              key={item.id}
              id={`proposal-card-${item.id}`}
              className="eco-card flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Header title */}
                <div className="flex items-start justify-between gap-2 border-b theme-border-color pb-3">
                  <h4 className="font-extrabold text-base tracking-tight theme-text-color line-clamp-1 font-sans-custom">
                    {item.title}
                  </h4>
                  <span className="inline-block flex-shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider theme-primary-bg-light theme-primary-color">
                    {getCategoryLabel(item.category)}
                  </span>
                </div>

                <p className="text-xs theme-text-muted-color leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              </div>

              {/* Specs footer inside card */}
              <div className="border-t theme-border-color pt-4 mt-4 grid grid-cols-2 gap-3 text-[10px] sm:text-xs">
                <div className="space-y-1.5">
                  <p className="theme-text-muted-color flex items-center gap-1 font-medium">
                    <User className="w-3.5 h-3.5 theme-primary-color" />
                    {item.contactName}
                  </p>
                  <p className="theme-text-muted-color font-mono truncate" title={item.contactEmail}>
                    {item.contactEmail}
                  </p>
                </div>

                <div className="space-y-1.5 text-right">
                  <p className="theme-primary-color flex items-center justify-end gap-0.5 font-bold">
                    <DollarSign className="w-3.5 h-3.5" />
                    {item.budget.toLocaleString()} USD
                  </p>
                  <p className="theme-text-muted-color flex items-center justify-end gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    {item.date}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProposalList;
