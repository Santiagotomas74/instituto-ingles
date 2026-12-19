"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ElementType } from "react";
import { createPortal } from "react-dom";

import {
  GraduationCap,
  Users,
  School,
  ClipboardCheck,
  FileText,
  CalendarDays,
  MessageCircle,
  CreditCard,
  ShieldCheck,
  Menu,
  X,
} from "lucide-react";

/* ========================================= */
/* ITEMS DEL SIDEBAR */
/* ========================================= */

const items = [
  {
    label: "Students",
    href: "/admin/students",
    icon: GraduationCap,
  },
  {
    label: "Teachers",
    href: "/admin/teachers",
    icon: Users,
  },
  {
    label: "Classrooms",
    href: "/admin/classrooms",
    icon: School,
  },
  {
    label: "Inscripciones",
    href: "/admin/inscripciones",
    icon: ClipboardCheck,
  },
  {
    label: "Boletines",
    href: "/admin/boletines",
    icon: FileText,
  },
  {
    label: "Calendario",
    href: "/admin/calendar",
    icon: CalendarDays,
  },
  {
    label: "Chats",
    href: "/admin/chat",
    icon: MessageCircle,
  },
  {
    label: "Pagos",
    href: "/admin/payments",
    icon: CreditCard,
  },
];

/* ========================================= */
/* SIDEBAR PRINCIPAL */
/* ========================================= */

export default function AdminSidebar() {
  const pathname = usePathname();

  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  /* ========================================= */
  /* MONTAJE DEL COMPONENTE */
  /* ========================================= */

  useEffect(() => {
    setMounted(true);
  }, []);

  /* ========================================= */
  /* BLOQUEAR SCROLL EN MOBILE */
  /* ========================================= */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /* ========================================= */
  /* CERRAR CON ESCAPE */
  /* ========================================= */

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  /* ========================================= */
  /* CERRAR AL PASAR A ESCRITORIO */
  /* ========================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsOpen(false);
      }
    };

    handleResize();

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  /* ========================================= */
  /* CERRAR AL CAMBIAR DE RUTA */
  /* ========================================= */

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* ========================================= */}
      {/* SIDEBAR DESKTOP */}
      {/* ========================================= */}

      <aside
        style={{
          backgroundColor: "#020617",
          borderColor: "#1e293b",
        }}
        className="
          hidden lg:flex
          relative
          isolate
          z-30

          h-screen
          h-dvh

          w-[260px]
          xl:w-[280px]
          2xl:w-80

          shrink-0
          flex-col

          border-r
          overflow-hidden
        "
      >
        <SidebarContent pathname={pathname} />
      </aside>

      {/* ========================================= */}
      {/* SIDEBAR MOBILE MEDIANTE PORTAL */}
      {/* ========================================= */}

      {mounted &&
        createPortal(
          <>
            {/* ========================================= */}
            {/* BOTÓN HAMBURGUESA */}
            {/* ========================================= */}

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Abrir menú de administración"
              aria-expanded={isOpen}
              aria-controls="admin-mobile-sidebar"
              style={{
                backgroundColor: "#020617",
                color: "#ffffff",
                zIndex: 999,
              }}
              className="
                lg:hidden
                fixed
                top-4 left-4

                w-11 h-11

                rounded-xl

                flex
                items-center
                justify-center

                shadow-lg
                hover:opacity-90

                transition-all
                duration-200
                active:scale-95

                cursor-pointer
              "
            >
              <Menu size={23} />
            </button>

            {/* ========================================= */}
            {/* FONDO OSCURO */}
            {/* ========================================= */}

            <div
              aria-hidden="true"
              onClick={() => setIsOpen(false)}
              style={{
                zIndex: 1000,
                backgroundColor: "rgba(0, 0, 0, 0.60)",
              }}
              className={`
                fixed inset-0
                lg:hidden

                backdrop-blur-sm

                transition-opacity
                duration-300

                ${
                  isOpen
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
                }
              `}
            />

            {/* ========================================= */}
            {/* SIDEBAR MOBILE */}
            {/* ========================================= */}

            <aside
              id="admin-mobile-sidebar"
              role="dialog"
              aria-label="Menú de administración"
              aria-modal={isOpen ? true : undefined}
              aria-hidden={!isOpen}
              inert={!isOpen}
              style={{
                zIndex: 1001,
                backgroundColor: "#020617",
                borderColor: "#1e293b",
                height: "100dvh",
                maxWidth: "85vw",
              }}
              className={`
                lg:hidden

                fixed
                top-0
                left-0

                w-[260px]

                flex
                flex-col

                border-r
                shadow-2xl

                isolate
                overflow-hidden

                transition-transform
                duration-300
                ease-in-out

                ${
                  isOpen
                    ? "translate-x-0 pointer-events-auto"
                    : "-translate-x-full pointer-events-none"
                }
              `}
            >
              <SidebarContent
                pathname={pathname}
                mobile
                onClose={() => setIsOpen(false)}
              />
            </aside>
          </>,
          document.body,
        )}
    </>
  );
}

/* ========================================= */
/* CONTENIDO COMPARTIDO DEL SIDEBAR */
/* ========================================= */

type SidebarContentProps = {
  pathname: string;
  mobile?: boolean;
  onClose?: () => void;
};

function SidebarContent({
  pathname,
  mobile = false,
  onClose,
}: SidebarContentProps) {
  return (
    <>
      {/* ========================================= */}
      {/* LOGO INSTITUCIONAL */}
      {/* ========================================= */}

      <div
        style={{
          borderColor: "#1e293b",
        }}
        className="
          relative
          shrink-0

          px-4
          xl:px-5
          2xl:px-6

          py-4
          xl:py-5
          2xl:py-7

          border-b
        "
      >
        <Link href="/" onClick={onClose}>
          <div
            style={{
              backgroundColor: "#ffffff",
            }}
            className="
              h-20
              xl:h-24
              2xl:h-28

              rounded-2xl
              xl:rounded-3xl

              flex
              items-center
              justify-center

              overflow-hidden

              transition-all
              duration-200

              hover:scale-[1.02]
              hover:shadow-xl
            "
          >
            <img
              src="/logo3.png"
              alt="Instituto New Knowledge"
              className="
                block
                w-full h-full

                object-contain

                p-2
                xl:p-2.5
                2xl:p-3
              "
            />
          </div>
        </Link>

        {/* ========================================= */}
        {/* CERRAR MENÚ MOBILE */}
        {/* ========================================= */}

        {mobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú de administración"
            style={{
              backgroundColor: "#0f172a",
              color: "#cbd5e1",
            }}
            className="
              absolute
              top-2.5
              right-2.5
              z-10

              w-8 h-8

              rounded-lg

              flex
              items-center
              justify-center

              shadow-md

              hover:opacity-80
              transition-all

              cursor-pointer
            "
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* ========================================= */}
      {/* NAVEGACIÓN */}
      {/* ========================================= */}

      <nav
        aria-label="Navegación administrativa"
        className="
          flex-1
          min-h-0
          min-w-0

          px-3
          xl:px-4
          2xl:px-5

          py-4
          xl:py-5
          2xl:py-6

          space-y-1.5
          xl:space-y-2

          overflow-y-auto
          overflow-x-hidden

          overscroll-contain
        "
      >
        {items.map((item) => (
          <SidebarItem
            key={item.href}
            href={item.href}
            label={item.label}
            icon={item.icon}
            active={
              pathname === item.href || pathname.startsWith(`${item.href}/`)
            }
            onClick={onClose}
          />
        ))}
      </nav>

      {/* ========================================= */}
      {/* FOOTER DEL SIDEBAR */}
      {/* ========================================= */}

      <div
        style={{
          borderColor: "#1e293b",
        }}
        className="
          shrink-0

          border-t

          p-3
          xl:p-4
          2xl:p-5
        "
      >
        <div
          style={{
            backgroundColor: "#0f172a",
            borderColor: "#1e293b",
          }}
          className="
            min-w-0

            rounded-xl
            2xl:rounded-2xl

            border

            p-3
            2xl:p-4

            flex
            items-center

            gap-2.5
            xl:gap-3
          "
        >
          {/* ICONO */}

          <div
            style={{
              backgroundColor: "#0891b2",
              color: "#ffffff",
            }}
            className="
              w-9 h-9
              xl:w-10 xl:h-10
              2xl:w-12 2xl:h-12

              rounded-xl
              2xl:rounded-2xl

              flex
              items-center
              justify-center

              shrink-0
            "
          >
            <ShieldCheck
              className="
                w-[18px] h-[18px]
                xl:w-5 xl:h-5
                2xl:w-[22px] 2xl:h-[22px]
              "
            />
          </div>

          {/* INFORMACIÓN */}

          <div className="flex-1 min-w-0">
            <p
              style={{
                color: "#ffffff",
              }}
              className="
                text-sm
                xl:text-[15px]
                2xl:text-base

                font-semibold

                truncate
              "
            >
              Administrador
            </p>

            <span
              style={{
                color: "#94a3b8",
              }}
              className="
                block

                text-xs
                xl:text-[13px]
                2xl:text-sm

                truncate
              "
            >
              INK Dashboard
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

/* ========================================= */
/* SIDEBAR ITEM */
/* ========================================= */

type SidebarItemProps = {
  href: string;
  label: string;
  icon: ElementType;
  active?: boolean;
  onClick?: () => void;
};

function SidebarItem({
  href,
  label,
  icon: Icon,
  active = false,
  onClick,
}: SidebarItemProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      style={
        active
          ? {
              backgroundColor: "#0891b2",
              color: "#ffffff",
            }
          : {
              color: "#cbd5e1",
            }
      }
      className={`
        relative

        flex
        items-center

        min-w-0

        gap-3
        xl:gap-3.5
        2xl:gap-4

        h-11
        xl:h-12
        2xl:h-14

        px-3
        xl:px-4
        2xl:px-5

        rounded-xl
        2xl:rounded-2xl

        transition-all
        duration-200

        group

        ${active ? "shadow-lg shadow-cyan-900/40" : "hover:bg-slate-900"}
      `}
    >
      {/* ========================================= */}
      {/* INDICADOR ACTIVO */}
      {/* ========================================= */}

      {active && (
        <div
          style={{
            backgroundColor: "#ffffff",
          }}
          className="
            absolute

            left-0
            top-3
            bottom-3

            w-1

            rounded-r-full
          "
        />
      )}

      {/* ========================================= */}
      {/* ICONO */}
      {/* ========================================= */}

      <Icon
        size={18}
        style={{
          color: active ? "#ffffff" : "#94a3b8",
        }}
        className="
          shrink-0

          transition-colors

          xl:w-5 xl:h-5
          2xl:w-[21px] 2xl:h-[21px]
        "
      />

      {/* ========================================= */}
      {/* TEXTO */}
      {/* ========================================= */}

      <span
        className="
          min-w-0

          text-sm
          xl:text-[15px]
          2xl:text-base

          font-medium
          tracking-wide

          truncate
        "
      >
        {label}
      </span>
    </Link>
  );
}
