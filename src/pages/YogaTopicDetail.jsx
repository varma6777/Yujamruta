import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Calendar,
  Clock,
  MessageCircle,
  Award
} from "lucide-react";
import { TraditionalMandala } from "../components/BotanicalElements";
import { LEARNING_ILLUSTRATIONS } from "../components/WhatYouWillLearnSection";
import { YOGA_LEARNING_TOPICS } from "../data/yogaLearningData";
import { BRAND_INFO, getYogaClassDetails } from "../data/siteData";
import { useLanguage } from "../context/LanguageContext";

export default function YogaTopicDetail() {
  const { topicId } = useParams();
  const { language } = useLanguage();
  const isKn = language === "kn";
  const classDetails = getYogaClassDetails(language);

  const topic =
    YOGA_LEARNING_TOPICS.find((item) => item.id === topicId) ||
    YOGA_LEARNING_TOPICS[0];

  const otherTopics = YOGA_LEARNING_TOPICS.filter((item) => item.id !== topic.id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [topicId]);

  const topicTitle = isKn ? topic.titleKn : topic.title;
  const whatsappText = isKn
    ? `ನಮಸ್ಕಾರ! ಯುಜಾಮೃತ ಯೋಗ ತರಗತಿಗಳಲ್ಲಿ "${topic.titleKn}" ಕುರಿತು ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಬೇಕಿದೆ.`
    : `Namaste! I would like to learn more about "${topic.title}" in Yujamrutha's Yoga classes.`;
  const whatsappUrl = `https://wa.me/${BRAND_INFO.rawPhone}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="relative overflow-hidden bg-cream">
      {/* ===================== HERO SECTION ===================== */}
      <section className="relative bg-forest-950 text-cream py-14 sm:py-20 overflow-hidden border-b-2 border-honey/30">
        <div className="absolute inset-0 bg-mandala opacity-25 pointer-events-none"></div>
        <TraditionalMandala className="absolute -top-20 -right-20 opacity-20 pointer-events-none" size={320} />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            to="/yoga"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-honey-light hover:text-honey transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isKn ? "ಯೋಗ ಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ" : "Back to Yoga Page"}</span>
          </Link>

          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 sm:gap-8">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-cream border-2 border-honey flex items-center justify-center shadow-elevated shrink-0">
              {LEARNING_ILLUSTRATIONS[topic.iconKey]}
            </div>

            <div className="text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-honey/15 border border-honey/40 text-honey-light text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5 text-honey" />
                <span>{isKn ? topic.levelKn : topic.level}</span>
              </div>

              <p className="font-decorative italic text-honey text-base sm:text-lg mb-1">
                {topic.sanskrit}
              </p>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-3 leading-tight">
                {topicTitle}
              </h1>

              <p className="text-cream/85 text-sm sm:text-base max-w-2xl leading-relaxed">
                {isKn ? topic.overviewKn : topic.overview}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== CURRICULUM & BENEFITS ===================== */}
      <section className="py-12 sm:py-16 bg-cream-soft relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Techniques Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-honey/25 shadow-soft">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-forest-900 text-honey flex items-center justify-center">
                  <Award className="w-5 h-5" />
                </div>
                <h2 className="font-heading text-xl sm:text-2xl font-bold text-forest-900">
                  {isKn ? "ಪ್ರಮುಖ ಅಭ್ಯಾಸಗಳು ಮತ್ತು ತಂತ್ರಗಳು" : "Key Techniques & Drills"}
                </h2>
              </div>

              <ul className="space-y-3.5">
                {(isKn ? topic.techniquesKn : topic.techniques).map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-earth">
                    <CheckCircle2 className="w-5 h-5 text-forest-800 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits Card */}
            <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-honey/25 shadow-soft flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-honey/20 text-forest-900 flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-honey-dark" />
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold text-forest-900">
                    {isKn ? "ಪ್ರಮುಖ ಪ್ರಯೋಜನಗಳು" : "Core Benefits"}
                  </h2>
                </div>

                <ul className="space-y-3.5 mb-6">
                  {(isKn ? topic.benefitsKn : topic.benefits).map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-earth">
                      <CheckCircle2 className="w-5 h-5 text-honey-dark shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-cream-soft rounded-2xl p-4 border border-honey/30 text-xs sm:text-sm text-forest-900 space-y-1.5">
                <div className="flex items-center gap-2 font-semibold">
                  <Clock className="w-4 h-4 text-honey-dark" />
                  <span>{classDetails.timing}</span>
                </div>
                <div className="flex items-center gap-2 text-earth/85">
                  <Calendar className="w-4 h-4 text-honey-dark" />
                  <span>{classDetails.schedule}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTA */}
          <div className="mt-10 bg-forest-950 text-cream rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-honey/40 shadow-elevated flex flex-col sm:flex-row items-center justify-between gap-5">
            <div className="text-center sm:text-left">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-white mb-1">
                {isKn ? `${topicTitle} ತರಗತಿಗೆ ಸೇರಿ` : `Start Learning ${topicTitle}`}
              </h3>
              <p className="text-xs sm:text-sm text-cream/80">
                {isKn
                  ? "ಅಭಿನಂದನ್ ಕೆ ಕೆ ಅವರ ಮಾರ್ಗದರ್ಶನದಲ್ಲಿ ಲೈವ್ ಆನ್‌ಲೈನ್ ಯೋಗ ಬ್ಯಾಚ್‌ಗಳಿಗೆ ನೋಂದಾಯಿಸಿ."
                  : "Join live interactive online batches guided by Abhinandan K K."}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                to="/yoga-registration"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-honey hover:bg-honey-light text-forest-950 font-bold text-sm shadow-md transition-all"
              >
                <span>{isKn ? "ಯೋಗಕ್ಕೆ ನೋಂದಾಯಿಸಿ" : "Join Yoga Classes"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-forest-800 hover:bg-forest-700 text-white font-semibold text-sm border border-honey/30 transition-all"
              >
                <MessageCircle className="w-4 h-4 text-honey" />
                <span>{isKn ? "ವಾಟ್ಸಾಪ್ ವಿಚಾರಣೆ" : "Ask on WhatsApp"}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== OTHER TOPICS ===================== */}
      <section className="py-12 sm:py-16 bg-cream border-t border-honey/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-forest-900 text-center mb-8">
            {isKn ? "ಇತರೆ ಯೋಗ ಕಲಿಕಾ ವಿಭಾಗಗಳು" : "Explore Other Learning Sections"}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {otherTopics.map((item) => (
              <Link
                key={item.id}
                to={`/yoga/${item.id}`}
                className="group bg-white rounded-2xl p-4 border border-honey/25 shadow-soft hover:shadow-elevated hover:border-honey/60 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-full bg-cream border border-honey/35 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  {LEARNING_ILLUSTRATIONS[item.iconKey]}
                </div>
                <h3 className="font-heading text-sm font-bold text-forest-900 group-hover:text-forest-700 leading-snug">
                  {isKn ? item.titleKn : item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
