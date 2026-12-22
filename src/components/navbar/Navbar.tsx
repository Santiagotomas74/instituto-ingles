"use client";

import { useState, useEffect, useRef } from "react";

import Link from "next/link";
import Image from "next/image";

import {
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Calendar,
  ClipboardCheck,
  MessageSquare,
  FileText,
  Upload,
  Users,
  type LucideIcon,
} from "lucide-react";

type NavigationItem = {
  href: string;
  title: string;
  description: string;
  icon?: LucideIcon;
  private?: boolean;
};

type NavigationGroup = {
  id: string;
  title: string;
  items: NavigationItem[];
};

const navigationGroups: NavigationGroup[] = [
  {
    id: "instituto",
    title: "Instituto",
    items: [
      {
        href: "/#about",
        title: "Sobre I.N.K",
        description: "Nuestra historia, misión y visión",
      },
      {
        href: "/#features",
        title: "¿Por qué elegirnos?",
        description: "Beneficios de estudiar en nuestro instituto",
      },
      {
        href: "/#methodology",
        title: "Metodología de enseñanza",
        description: "Cómo enseñamos inglés",
      },
      {
        href: "/#cambridge",
        title: "Preparación Cambridge",
        description: "Preparación para exámenes y certificaciones",
      },
      {
        href: "/#modalities",
        title: "Modalidades de estudio",
        description: "Clases presenciales, online y personalizadas",
      },
      {
        href: "/#teachers",
        title: "Profesores de inglés",
        description: "Conocé nuestro equipo docente",
      },
      {
        href: "/#stats",
        title: "Nuestra trayectoria",
        description: "Años de experiencia y estudiantes",
      },
      {
        href: "/#testimonials",
        title: "Opiniones y testimonios",
        description: "Experiencias de estudiantes y familias",
      },
    ],
  },

  {
    id: "courses",
    title: "Cursos",
    items: [
      {
        href: "/#levels",
        title: "Inglés para niños",
        description: "Kids · Desde los 4 años",
      },
      {
        href: "/#levels",
        title: "Inglés para adolescentes",
        description: "Teens · Formación académica",
      },
      {
        href: "/#levels",
        title: "Inglés para adultos",
        description: "Adults · Inglés para la vida real",
      },
      {
        href: "/#levels",
        title: "Cursos de conversación",
        description: "Speaking · Fluidez y pronunciación",
      },
      {
        href: "/#cambridge",
        title: "Exámenes Cambridge",
        description: "Preparación para certificaciones internacionales",
      },
      {
        href: "/#modalities",
        title: "Cursos intensivos de inglés",
        description: "Programas de aprendizaje intensivo",
      },
      {
        href: "/#modalities",
        title: "Apoyo escolar de inglés",
        description: "Acompañamiento durante todo el año",
      },
      {
        href: "/#levels",
        title: "Inglés profesional",
        description: "Ingeniería, medicina y otras profesiones",
      },
      {
        href: "/#modalities",
        title: "Clases de inglés online",
        description: "Estudiá desde cualquier lugar",
      },
      {
        href: "/#modalities",
        title: "Clases personalizadas",
        description: "Programas adaptados a tus objetivos",
      },
    ],
  },

  {
    id: "students",
    title: "Estudiantes",
    items: [
      {
        href: "/boletin",
        title: "Boletín de notas",
        description: "Accedé a tus calificaciones",
        icon: FileText,
        private: true,
      },
      {
        href: "/student/dashboard",
        title: "Campus virtual",
        description: "Accedé a clases y materiales",
        icon: GraduationCap,
        private: true,
      },
      {
        href: "/student/dashboard/calendar",
        title: "Calendario académico",
        description: "Fechas y horarios",
        icon: Calendar,
        private: true,
      },
      {
        href: "/student/dashboard/homework",
        title: "Tareas y ejercicios",
        description: "Actividades y evaluaciones",
        icon: ClipboardCheck,
        private: true,
      },
      {
        href: "/student/chat",
        title: "Mensajes",
        description: "Comunicación con profesores",
        icon: MessageSquare,
        private: true,
      },
    ],
  },

  {
    id: "teachers",
    title: "Profesores",
    items: [
      {
        href: "/teacher/dashboard",
        title: "Gestión de clases",
        description: "Administrá tus cursos",
        icon: Users,
        private: true,
      },
      {
        href: "/teacher/dashboard",
        title: "Subir materiales",
        description: "Compartí contenido académico",
        icon: Upload,
        private: true,
      },
      {
        href: "/teacher/chat",
        title: "Mensajes",
        description: "Comunicación institucional",
        icon: MessageSquare,
        private: true,
      },
      {
        href: "/teacher/calendar",
        title: "Calendario académico",
        description: "Fechas y eventos del año",
        icon: Calendar,
        private: true,
      },
    ],
  },
];

export default function MobileNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [desktopDropdown, setDesktopDropdown] = useState<string | null>(null);

  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  const headerRef = useRef<HTMLElement>(null);

  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const desktopButtonRefs = useRef<Record<string, HTMLButtonElement | null>>(
    {},
  );

  const closeMenus = () => {
    setMenuOpen(false);
    setDesktopDropdown(null);
    setMobileDropdown(null);
  };

  const toggleMobileMenu = () => {
    setMenuOpen((current) => !current);
    setMobileDropdown(null);
    setDesktopDropdown(null);
  };

  const toggleMobileDropdown = (id: string) => {
    setMobileDropdown((current) => (current === id ? null : id));
  };

  /* CERRAR AL HACER CLIC FUERA */
  useEffect(() => {
    const handleOutsideClick = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
        setDesktopDropdown(null);
        setMobileDropdown(null);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, []);

  /* CERRAR CON ESCAPE */
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (desktopDropdown) {
        desktopButtonRefs.current[desktopDropdown]?.focus();

        setDesktopDropdown(null);
        return;
      }

      if (menuOpen) {
        setMenuOpen(false);
        setMobileDropdown(null);
        mobileButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [desktopDropdown, menuOpen]);

  /* CERRAR MENÚS AL CAMBIAR DE RESOLUCIÓN */
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleBreakpointChange = () => {
      setMenuOpen(false);
      setDesktopDropdown(null);
      setMobileDropdown(null);
    };

    mediaQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      mediaQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur-md"
    >
      {/* NAVEGACIÓN PRINCIPAL */}
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-16 lg:h-[72px] 2xl:h-20 max-w-7xl items-center justify-between gap-2 px-4 sm:px-5 xl:gap-4"
      >
        {/* LOGO */}
        <Link
          href="/"
          onClick={closeMenus}
          aria-label="I.N.K Instituto de Inglés - Inicio"
          className="relative flex shrink-0 items-center w-[110px] h-12 xl:w-[125px] xl:h-14 2xl:w-[145px] 2xl:h-16"
        >
          <Image
            src="/logo-ink.png"
            alt="I.N.K Instituto New Knowledge"
            fill
            sizes="(min-width: 1536px) 145px, (min-width: 1280px) 125px, 110px"
            className="object-contain object-left"
          />
        </Link>

        {/* NAVEGACIÓN DESKTOP */}
        <ul className="hidden lg:flex min-w-0 flex-1 items-center justify-center gap-2 xl:gap-4 2xl:gap-6 whitespace-nowrap text-xs xl:text-sm 2xl:text-[15px] font-medium text-gray-700">
          {/* INICIO */}
          <li>
            <Link
              href="/"
              onClick={closeMenus}
              className="inline-flex items-center py-3 hover:text-blue-700 transition-colors"
            >
              Inicio
            </Link>
          </li>

          {/* MENÚS DESPLEGABLES */}
          {navigationGroups.map((group) => {
            const isOpen = desktopDropdown === group.id;

            return (
              <li
                key={group.id}
                className="relative"
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") {
                    setDesktopDropdown(group.id);
                  }
                }}
                onPointerLeave={(event) => {
                  if (
                    event.pointerType === "mouse" &&
                    !event.currentTarget.contains(document.activeElement)
                  ) {
                    setDesktopDropdown((current) =>
                      current === group.id ? null : current,
                    );
                  }
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setDesktopDropdown((current) =>
                      current === group.id ? null : current,
                    );
                  }
                }}
              >
                <button
                  ref={(element) => {
                    desktopButtonRefs.current[group.id] = element;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`desktop-${group.id}`}
                  onClick={() => {
                    setDesktopDropdown((current) =>
                      current === group.id ? null : group.id,
                    );
                  }}
                  className={`flex items-center gap-1 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-md ${
                    isOpen ? "text-blue-700" : "hover:text-blue-700"
                  }`}
                >
                  {group.title}

                  <ChevronDown
                    aria-hidden="true"
                    className={`h-3.5 w-3.5 xl:h-4 xl:w-4 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* DROPDOWN */}
                <div
                  id={`desktop-${group.id}`}
                  hidden={!isOpen}
                  className="absolute left-1/2 -translate-x-1/2 top-full z-50 w-[290px] xl:w-80 pt-2"
                >
                  <ul className="max-h-[min(450px,70dvh)] overflow-y-auto overscroll-contain rounded-2xl border border-gray-200 bg-white p-2 shadow-xl whitespace-normal">
                    {group.items.map((item) => (
                      <li key={item.title}>
                        <NavigationLink item={item} onClick={closeMenus} />
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}

          {/* CONTACTO */}
          <li>
            <Link
              href="/#contact"
              onClick={closeMenus}
              className="inline-flex items-center py-3 hover:text-blue-700 transition-colors"
            >
              Contacto
            </Link>
          </li>
        </ul>

        {/* BOTONES DESKTOP */}
        <div className="hidden lg:flex shrink-0 items-center gap-1.5 xl:gap-3">
          <Link
            href="/login"
            prefetch={false}
            onClick={closeMenus}
            className="inline-flex items-center justify-center whitespace-nowrap rounded-xl px-2.5 py-2.5 xl:px-4 xl:py-3 text-xs xl:text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
          >
            Iniciar sesión
          </Link>

          <Link
            href="/inscriptions"
            onClick={closeMenus}
            className="inline-flex w-[145px] xl:w-[185px] 2xl:w-[220px] shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-900 px-2.5 py-2.5 xl:px-4 xl:py-3 text-center text-[11px] xl:text-xs 2xl:text-sm font-semibold leading-snug text-white shadow-md hover:from-blue-700 hover:to-blue-950 transition-colors"
          >
            Información sobre los cursos
          </Link>
        </div>

        {/* BOTÓN MENÚ MÓVIL */}
        <button
          ref={mobileButtonRef}
          type="button"
          onClick={toggleMobileMenu}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-300 text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-colors lg:hidden"
        >
          {menuOpen ? (
            <X aria-hidden="true" className="h-5 w-5" />
          ) : (
            <Menu aria-hidden="true" className="h-5 w-5" />
          )}
        </button>
      </nav>

      {/* MENÚ MÓVIL */}
      <nav
        id="mobile-navigation"
        aria-label="Navegación móvil"
        hidden={!menuOpen}
        className="lg:hidden absolute top-full left-0 right-0 max-h-[calc(100dvh-64px)] overflow-y-auto overscroll-contain border-t border-gray-200 bg-white shadow-xl"
      >
        <div className="px-4 sm:px-6 pt-2 pb-6">
          <ul className="space-y-1">
            {/* INICIO */}
            <li>
              <Link
                href="/"
                onClick={closeMenus}
                className="block rounded-lg px-2 py-3 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-blue-700"
              >
                Inicio
              </Link>
            </li>

            {/* GRUPOS */}
            {navigationGroups.map((group) => {
              const isOpen = mobileDropdown === group.id;

              return (
                <li key={group.id} className="border-b border-gray-100">
                  <button
                    type="button"
                    onClick={() => toggleMobileDropdown(group.id)}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-${group.id}`}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-2 py-3 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                  >
                    {group.title}

                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <ul
                    id={`mobile-${group.id}`}
                    hidden={!isOpen}
                    className="pb-2 pl-2 space-y-1"
                  >
                    {group.items.map((item) => (
                      <li key={item.title}>
                        <NavigationLink
                          item={item}
                          onClick={closeMenus}
                          mobile
                        />
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}

            {/* CONTACTO */}
            <li>
              <Link
                href="/#contact"
                onClick={closeMenus}
                className="block rounded-lg px-2 py-3 text-sm font-semibold text-gray-800 hover:bg-blue-50 hover:text-blue-700"
              >
                Contacto
              </Link>
            </li>
          </ul>

          {/* BOTONES MÓVILES */}
          <div className="space-y-3 pt-5">
            <Link
              href="/login"
              prefetch={false}
              onClick={closeMenus}
              className="flex min-h-11 w-full items-center justify-center rounded-xl border border-blue-600 px-4 py-3 text-sm font-semibold text-blue-700 hover:bg-blue-50 transition-colors"
            >
              Iniciar sesión
            </Link>

            <Link
              href="/inscriptions"
              onClick={closeMenus}
              className="flex min-h-11 w-full items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-blue-900 px-4 py-3 text-center text-sm font-semibold text-white shadow-md hover:from-blue-700 hover:to-blue-950 transition-colors"
            >
              Quiero recibir información sobre los cursos
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}

/* COMPONENTE REUTILIZABLE PARA LOS ENLACES */

type NavigationLinkProps = {
  item: NavigationItem;
  onClick: () => void;
  mobile?: boolean;
};

function NavigationLink({
  item,
  onClick,
  mobile = false,
}: NavigationLinkProps) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      prefetch={item.private ? false : undefined}
      onClick={onClick}
      className={`group flex items-start gap-3 rounded-xl transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600 ${
        mobile ? "px-3 py-2.5" : "px-3 py-3"
      }`}
    >
      {Icon && (
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
          <Icon aria-hidden="true" className="h-4 w-4" />
        </div>
      )}

      <div className="min-w-0">
        <p className="text-sm font-medium text-gray-900 group-hover:text-blue-800">
          {item.title}
        </p>

        <p className="mt-1 text-xs leading-relaxed text-gray-500">
          {item.description}
        </p>
      </div>
    </Link>
  );
}
