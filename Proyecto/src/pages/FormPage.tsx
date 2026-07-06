import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import Banner from "../components/Banner";
import ProposalList from "../components/ProposalList";
import { ClipboardList, PlusCircle, CheckCircle } from "lucide-react";

export const FormPage: React.FC = () => {
  const { t, addProposal, language } = useApp();

  // Local Form state
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("Renewable Energy");
  const [budget, setBudget] = useState<number>(5000);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !contactName || !contactEmail) return;

    // Save proposal to global in-memory database
    addProposal({
      title,
      description,
      category,
      budget,
      contactName,
      contactEmail
    });

    setIsSuccess(true);
    
    // Reset local fields
    setTitle("");
    setDescription("");
    setCategory("Renewable Energy");
    setBudget(5000);
    setContactName("");
    setContactEmail("");

    // Automatically dismiss alert
    setTimeout(() => {
      setIsSuccess(false);
    }, 4000);
  };

  return (
    <div className="space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in" id="form-page-root">
      
      {/* Page Banner */}
      <Banner 
        title={t("form.title")} 
        subtitle={t("form.subtitle")}
        icon={<ClipboardList className="w-8 h-8 text-white" />}
      />

      {/* Two Columns: Input Form and List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="form-layout-split">
        
        {/* Left Column: Register Form */}
        <div className="lg:col-span-5" id="form-registration-panel">
          <div className="eco-card space-y-6">
            <h3 className="text-lg font-bold theme-text-color flex items-center gap-2 font-sans-custom">
              <PlusCircle className="w-5 h-5 theme-primary-color" />
              {t("form.section.new")}
            </h3>

            {isSuccess && (
              <div className="flex items-center gap-2.5 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 text-xs text-emerald-700 dark:text-emerald-400 p-4 rounded-xl animate-bounce" id="form-success-notice">
                <CheckCircle className="w-5 h-5 flex-shrink-0" />
                <span className="font-semibold">{t("form.success")}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4" id="project-registration-form">
              {/* Title */}
              <div className="space-y-1">
                <label className="text-xs font-semibold theme-text-muted-color uppercase">
                  {t("form.label.title")}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Red Solar Comunitaria"
                  className="eco-input text-xs"
                  id="form-input-title"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-xs font-semibold theme-text-muted-color uppercase">
                  {t("form.label.desc")}
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={language === "es" ? "Explica el objetivo del proyecto..." : "Explain the objective of the project..."}
                  className="eco-input text-xs resize-none"
                  id="form-input-desc"
                />
              </div>

              {/* Category */}
              <div className="space-y-1">
                <label className="text-xs font-semibold theme-text-muted-color uppercase">
                  {t("form.label.category")}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="eco-input text-xs cursor-pointer"
                  id="form-input-cat"
                >
                  <option value="Renewable Energy">{t("form.cat.energy")}</option>
                  <option value="Water Conservation">{t("form.cat.water")}</option>
                  <option value="Circular Economy">{t("form.cat.waste")}</option>
                  <option value="Reforestation / Agriculture">{t("form.cat.reforest")}</option>
                </select>
              </div>

              {/* Budget */}
              <div className="space-y-1">
                <label className="text-xs font-semibold theme-text-muted-color uppercase flex justify-between">
                  <span>{t("form.label.budget")}</span>
                  <span className="font-mono text-sm theme-primary-color font-bold">${budget.toLocaleString()}</span>
                </label>
                <input
                  type="range"
                  min="1000"
                  max="100000"
                  step="500"
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full h-1.5 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-[var(--theme-primary)]"
                  id="form-input-budget"
                />
              </div>

              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-semibold theme-text-muted-color uppercase">
                  {t("form.label.name")}
                </label>
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Sofia Henríquez"
                  className="eco-input text-xs"
                  id="form-input-contact-name"
                />
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-semibold theme-text-muted-color uppercase">
                  {t("form.label.email")}
                </label>
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="e.g. sofia@gmail.com"
                  className="eco-input text-xs font-mono"
                  id="form-input-contact-email"
                />
              </div>

              <button
                type="submit"
                id="form-submit-proposal"
                className="eco-button-primary w-full flex items-center justify-center gap-2 text-xs font-bold"
              >
                <ClipboardList className="w-4 h-4" />
                {t("btn.submit")}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Proposals List */}
        <div className="lg:col-span-7" id="form-list-panel">
          <div className="space-y-6">
            <h3 className="text-lg font-bold theme-text-color font-sans-custom">
              {t("form.list.title")}
            </h3>
            <ProposalList />
          </div>
        </div>

      </div>

    </div>
  );
};

export default FormPage;
