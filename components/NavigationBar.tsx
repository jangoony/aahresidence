"use client";

import { useState, useEffect } from "react";

export default function NavigationBar() {
  const [activeSection, setActiveSection] = useState("");

  const menuItems = [
    { id: "intro", label: "소개" },
    { id: "location-selector", label: "지점선택" },
    { id: "facilities", label: "공용시설" },
    { id: "location", label: "오시는길" },
    { id: "inquiry", label: "입실문의" },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // 네비게이션 바 높이만큼 오프셋
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = menuItems.map((item) => item.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const sectionTop = section.offsetTop;
          if (scrollPosition >= sectionTop) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-4 right-4 z-50 hidden md:block">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-2 border-gray-100 px-5 py-4">
        <ul className="flex flex-col gap-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => scrollToSection(item.id)}
                className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-sky-300 to-sky-400 text-white shadow-lg scale-105"
                    : "text-gray-700 hover:bg-sky-50 hover:text-sky-600"
                }`}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
