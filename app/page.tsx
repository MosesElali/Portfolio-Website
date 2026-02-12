"use client";

import { useState } from "react";
import Navigation from "@/components/layout/Navigation";
import HomeSection from "@/components/sections/HomeSection";
import AboutSection from "@/components/sections/AboutSection";
import AcademiaSection from "@/components/sections/AcademiaSection";
import ProfessionalSection from "@/components/sections/ProfessionalSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import BlogSection from "@/components/sections/BlogSection";
import SustainabilityPost from "@/components/sections/blog/SustainabilityPost";
import InterculturalPost from "@/components/sections/blog/InterculturalPost";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <HomeSection />;
      case "about":
        return <AboutSection />;
      case "academia":
        return <AcademiaSection />;
      case "professional":
        return <ProfessionalSection />;
      case "projects":
        return <ProjectsSection />;
      case "blog":
        return <BlogSection onPostClick={(postId) => setActiveTab(`blog-${postId}`)} />;
      case "blog-sustainability":
        return <SustainabilityPost onBackClick={() => setActiveTab("blog")} />;
      case "blog-intercultural":
        return <InterculturalPost onBackClick={() => setActiveTab("blog")} />;
      default:
        return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      <main className="pt-24">{renderContent()}</main>
    </div>
  );
}
