"use client";

import { useState } from "react";
import Link from "next/link";
import { HardHat, Menu, X, ChevronDown } from "lucide-react";
import { SITE_NAME, NAV_LINKS } from "@/lib/constants";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleTools = () => setIsToolsOpen(!isToolsOpen);

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-gray-200">
      <nav className="container-custom flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 font-bold text-xl md:text-2xl hover:text-primary transition-colors">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-construction">
            <HardHat className="w-6 h-6 text-white" />
          </div>
          <span className="text-gray-900">{SITE_NAME}</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <div key={link.href} className="relative group">
              <button
                onClick={() => link.hasDropdown && toggleTools()}
                className="flex items-center gap-1 text-gray-700 hover:text-primary transition-colors font-medium py-2"
              >
                {link.label}
                {link.hasDropdown && (
                  <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
                )}
              </button>
              {link.hasDropdown && (
                <div className="absolute left-0 mt-0 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                  <Link
                    href="/tools/invoice-generator"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    Générateur de devis
                  </Link>
                  <Link
                    href="/tools/invoice-template"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    Modèles de factures
                  </Link>
                  <Link
                    href="/tools/calculator"
                    className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary transition-colors"
                  >
                    Calculatrice devis
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <Link
          href="/quiz"
          className="hidden md:inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-cta text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 btn-press"
        >
          Trouver mon logiciel
          <span className="text-lg">→</span>
        </Link>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            <X className="w-6 h-6 text-gray-900" />
          ) : (
            <Menu className="w-6 h-6 text-gray-900" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white animate-fade-in">
          <div className="container-custom py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <div key={link.href}>
                <button
                  onClick={() => {
                    if (link.hasDropdown) {
                      toggleTools();
                    } else {
                      setIsOpen(false);
                    }
                  }}
                  className="w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary rounded-lg transition-colors font-medium flex items-center justify-between"
                >
                  {link.label}
                  {link.hasDropdown && (
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        isToolsOpen ? "rotate-180" : ""
                      }`}
                    />
                  )}
                </button>
                {link.hasDropdown && isToolsOpen && (
                  <div className="ml-3 mt-2 space-y-2 border-l-2 border-gray-200 pl-3">
                    <Link
                      href="/tools/invoice-generator"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-primary rounded transition-colors"
                    >
                      Générateur de devis
                    </Link>
                    <Link
                      href="/tools/invoice-template"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-primary rounded transition-colors"
                    >
                      Modèles de factures
                    </Link>
                    <Link
                      href="/tools/calculator"
                      onClick={() => setIsOpen(false)}
                      className="block px-3 py-2 text-sm text-gray-600 hover:text-primary rounded transition-colors"
                    >
                      Calculatrice devis
                    </Link>
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 border-t border-gray-200">
              <Link
                href="/quiz"
                onClick={() => setIsOpen(false)}
                className="w-full block text-center px-6 py-2.5 bg-gradient-cta text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 btn-press"
              >
                Trouver mon logiciel →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
