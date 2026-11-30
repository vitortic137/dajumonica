import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

type NavChild = { label: string; href: string };
type NavItem = { label: string; href: string; children?: NavChild[] };

const navItems: NavItem[] = [
  { label: "Início", href: "#inicio" },
  { label: "Sua Direção", href: "#sua-direcao" },
  {
    label: "Serviços",
    href: "#servicos",
    children: [
      { label: "Visagismo", href: "#servico-visagismo" },
      { label: "Corte Autoral", href: "#servico-corte-autoral" },
      { label: "Design de Cor", href: "#servico-design-cor" },
      { label: "Modelagem de Cachos", href: "#servico-modelagem-cachos" },
      { label: "Educação & Direção Criativa", href: "#servico-educacao" },
      { label: "Produtos pra casa", href: "#servico-produtos" },
    ],
  },
  { label: "Sobre", href: "#sobre" },
  { label: "Resultados", href: "#antes-depois" },
  { label: "Experiências", href: "#depoimentos" },
  { label: "Contato", href: "#contato" },
];

function smoothScrollTo(href: string) {
  if (!href.startsWith("#")) return;
  const id = href.slice(1);
  const el = document.getElementById(id);
  if (el) {
    setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  }
}

// Tesoura dourada vertical (separador entre itens) — abertura para cima
function ScissorsDivider() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#B89A5D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="opacity-90"
    >
      <line x1="12" y1="12" x2="6" y2="3" />
      <line x1="12" y1="12" x2="18" y2="3" />
      <line x1="12" y1="12" x2="9" y2="17" />
      <line x1="12" y1="12" x2="15" y2="17" />
      <circle cx="8" cy="19" r="2" />
      <circle cx="16" cy="19" r="2" />
    </svg>
  );
}

function DajuLogoMark() {
  return (
    <a
      href="#inicio"
      aria-label="DAJU hair design — início"
      className="flex-shrink-0 inline-flex items-center justify-center rounded-full border-[1.5px] w-12 h-12 md:w-14 md:h-14 min-[1025px]:w-[52px] min-[1025px]:h-[52px] min-[1025px]:absolute min-[1025px]:top-4 min-[1025px]:left-6"
      style={{
        borderColor: "#FF4FA3",
        boxShadow: "0 0 12px rgba(255, 79, 163, 0.4)",
        backgroundColor: "transparent",
      }}
    >
      <span
        className="font-display leading-none flex flex-col items-center justify-center text-[13px] md:text-[15px] min-[1025px]:text-[14px]"
        style={{ color: "#E8DDD6", fontWeight: 400 }}
      >
        <span className="tracking-[0.1em]">DA</span>
        <span className="tracking-[0.1em]">JU</span>
      </span>
    </a>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20 min-[1025px]:h-24">
        <DajuLogoMark />

        {/* Desktop Nav (>=1025px) */}
        <nav className="hidden min-[1025px]:flex ml-auto items-center gap-6 pr-4">
          {navItems.map((item, idx) => (
            <div key={item.label} className="flex items-center gap-6">
              {item.children ? (
                <div
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setServicesOpen((v) => !v)}
                    className="font-body text-[11px] tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors flex items-center gap-1"
                  >
                    {item.label}
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  {servicesOpen && (
                    <div className="absolute top-full left-0 min-w-[240px] animate-fade-in z-[60]" style={{ paddingTop: "12px" }}>
                      <div className="bg-card border border-border rounded-lg py-2 shadow-xl pointer-events-auto">
                        {item.children.map((child) => (
                          <button
                            type="button"
                            key={child.href}
                            onClick={() => {
                              setServicesOpen(false);
                              smoothScrollTo(child.href);
                              history.replaceState(null, "", child.href);
                            }}
                            className="block w-full text-left px-4 py-2 text-sm font-body text-foreground/70 hover:text-primary hover:bg-muted transition-colors cursor-pointer"
                          >
                            {child.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  href={item.href}
                  className="font-body text-[11px] tracking-[0.2em] uppercase text-foreground/80 hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              )}
              {idx < navItems.length - 1 && <ScissorsDivider />}
            </div>
          ))}
        </nav>

        {/* Mobile/Tablet Toggle (<1025px) */}
        <button
          className="min-[1025px]:hidden ml-auto text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Abrir menu de navegação"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="min-[1025px]:hidden bg-background/98 backdrop-blur-md border-t border-border animate-fade-in">
          <nav className="container py-6 flex flex-col gap-4">
            {navItems.map((item) =>
              item.children ? (
                <div key={item.label}>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="font-body text-sm tracking-widest uppercase text-foreground/80 flex items-center gap-1"
                  >
                    {item.label}
                    <ChevronDown className={`w-3 h-3 transition-transform ${mobileServicesOpen ? "rotate-180" : ""}`} />
                  </button>
                  {mobileServicesOpen && (
                    <div className="mt-2 ml-4 flex flex-col gap-2">
                      {item.children.map((child) => (
                        <a
                          key={child.href}
                          href={child.href}
                          onClick={(e) => {
                            e.preventDefault();
                            setMobileOpen(false);
                            setMobileServicesOpen(false);
                            smoothScrollTo(child.href);
                            history.replaceState(null, "", child.href);
                          }}
                          className="text-sm font-body text-foreground/60 hover:text-primary"
                        >
                          {child.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-body text-sm tracking-widest uppercase text-foreground/80 hover:text-primary"
                >
                  {item.label}
                </a>
              )
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
