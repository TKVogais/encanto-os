"use client";
import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSidebar } from "../context/SidebarContext";
import { IoIosArrowDown } from "react-icons/io";
import { HiDotsHorizontal } from "react-icons/hi";
import { MdFormatAlignLeft } from "react-icons/md";
import { Permissao } from "@/types/types.auth";
import { useAuth } from "@/context/context.auth";
import { PiPlantDuotone } from "react-icons/pi";
import { MdDashboardCustomize } from "react-icons/md";
// 🔹 Tipo atualizado com permissões
type NavItem = {
  name: string;
  icon: React.ReactNode;
  path?: string;
  requiredPermissions?: string[];
  subItems?: {
    name: string;
    path: string;
    pro?: boolean;
    new?: boolean;
    requiredPermissions?: string[];
  }[];
};

// 🔹 Exemplo de permissões do usuário

// 🔹 Itens do menu
const navItems: NavItem[] = [
  {
    icon: <MdFormatAlignLeft size={25} fontWeight={800} />,
    name: "Cadastros",
    subItems: [
      { name: "Pessoas", path: "/cadastros/pessoas", requiredPermissions: ["usuario"] },
      { name: "Lotes", path: "/cadastros/lotes", requiredPermissions: ["editar_projetos"] },
      { name: "Áreas", path: "/cadastros/areas", requiredPermissions: ["CADASTRAR_AREAS"] },
      { name: "Usuários", path: "/cadastros/usuarios", requiredPermissions: ["CADASTRAR_USUARIOS"] },
      { name: "Bancos", path: "/cadastros/bancos", requiredPermissions: ["CADASTRAR_BANCOS"] },
      { name: "Permissões", path: "/cadastros/permissoes", requiredPermissions: ["GERENCIAR_PERMISSOES"] },
      { name: "Fitas", path: "/cadastros/fitas", requiredPermissions: ["gerenciar_fitas"] },
      { name: "Médias Áreas", path: "/cadastros/mediasareas", requiredPermissions: ["gerenciar_medias"] },
    ],
  },
  {
    icon: <PiPlantDuotone size={25} fontWeight={800} />,
    name: "Geren. de Colheita",
    subItems: [
      { name: "Corte de Corações", path: "/gerenciamento/cortecoracao", requiredPermissions: ["admin", "ADMIN"] },
      { name: "Colheitas", path: "/gerenciamento/colheitas", requiredPermissions: ["admin", "ADMIN"] },
      { name: "Previsão de Colheita", path: "/gerenciamento/previsoes", requiredPermissions: ["admin", "ADMIN"] },

    ],
  },
  {
    icon: <MdDashboardCustomize size={25} fontWeight={800} />,
    name: "Dashboards",
    subItems: [
      { name: "Corte de Coração", path: "/dashboard/cortecoracao", requiredPermissions: ["admin", "ADMIN"] },
      { name: "Inventário de Cachos", path: "/dashboard/inventariocachos", requiredPermissions: ["admin", "ADMIN"] },
      { name: "Médias das Áreas", path: "/dashboard/mediasareas", requiredPermissions: ["admin", "ADMIN"] },
      { name: "Toneladas por Hectare", path: "/dashboard/toneladashect", requiredPermissions: ["admin", "ADMIN"] },
      { name: "Previsão de Colheita", path: "/dashboard/previsaocolheita", requiredPermissions: ["admin", "ADMIN"] },
    ],
  },
];

// 🔹 Checagem de permissões
const hasPermission = (userPermissions: Permissao[], requiredPermissions?: string[]) => {
  if (!requiredPermissions || requiredPermissions.length === 0) return true;

  // ADMIN sempre tem acesso
  if (userPermissions.some((p) => p.permissao === "ADMIN" || p.permissao === "admin")) return true;

  // Verifica se o usuário tem pelo menos 1 das permissões exigidas
  return requiredPermissions.some((perm) =>
    userPermissions.some((p) => p.permissao === perm)
  );
};

const AppSidebar: React.FC = () => {
  const { isExpanded, isMobileOpen, isHovered, setIsHovered } = useSidebar();
  const pathname = usePathname();

  const [openSubmenu, setOpenSubmenu] = useState<{ type: "main" | "others"; index: number } | null>(null);
  const subMenuRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const { libs, states } = useAuth()
  // 🔹 Fecha submenus automaticamente ao recolher a sidebar
  useEffect(() => {
    libs.loadDataUser()
    if (!isExpanded && !isHovered) {
      setOpenSubmenu(null)
    };
    
  }, [isExpanded, isHovered]);

  // 🔹 Filtra itens do menu com base nas permissões
  const filteredNavItems = useMemo(() => {
    return navItems
      .map((nav) => {
        if (!hasPermission(states.permissoes, nav.requiredPermissions)) return null;
        const allowedSubItems = nav.subItems?.filter((sub) =>
          hasPermission(states.permissoes, sub.requiredPermissions)
        );
        if (nav.subItems && (!allowedSubItems || allowedSubItems.length === 0)) return null;
        return { ...nav, subItems: allowedSubItems };
      })
      .filter(Boolean) as NavItem[];
  }, [states.permissoes]);

  const isActive = useCallback((path: string) => path === pathname, [pathname]);

  const handleSubmenuToggle = useCallback((index: number, menuType: "main" | "others") => {
    setOpenSubmenu((prev) =>
      prev?.type === menuType && prev.index === index ? null : { type: menuType, index }
    );
  }, []);

  const renderMenuItems = useCallback(
    (items: NavItem[], menuType: "main" | "others") => {
      return (
        <ul className="flex flex-col gap-4">
          {items
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((nav, index) => (
              <li key={nav.name}>
                {nav.subItems ? (
                  <>
                    <button
                      onClick={() => handleSubmenuToggle(index, menuType)}
                      className={`menu-item group ${openSubmenu?.type === menuType && openSubmenu?.index === index
                        ? "menu-item-active"
                        : "menu-item-inactive"
                        } cursor-pointer ${!isExpanded && !isHovered ? "lg:justify-center" : "lg:justify-start"
                        }`}
                    >
                      <span>{nav.icon}</span>
                      {(isExpanded || isHovered || isMobileOpen) && (
                        <>
                          <span className="menu-item-text">{nav.name}</span>
                          <IoIosArrowDown
                            className={`ml-auto w-5 h-5 transition-transform duration-200 ${openSubmenu?.type === menuType && openSubmenu?.index === index
                              ? "rotate-180 text-brand-500"
                              : ""
                              }`}
                          />
                        </>
                      )}
                    </button>

                    <div
                      ref={(el: HTMLDivElement | null) => {
                        subMenuRefs.current[`${menuType}-${index}`] = el; // ✅ apenas atribuição
                      }}
                      className="overflow-hidden transition-all duration-300"
                      style={{
                        maxHeight:
                          openSubmenu?.type === menuType && openSubmenu?.index === index
                            ? `${subMenuRefs.current[`${menuType}-${index}`]?.scrollHeight || 0}px`
                            : "0px",
                      }}
                    >
                      <ul
                        className={`mt-2 space-y-1 ${isExpanded || isHovered || isMobileOpen ? "ml-9" : "ml-2"
                          }`}
                      >
                        {nav.subItems.map((subItem) => (
                          <li key={subItem.name}>
                            <Link
                              href={subItem.path}
                              className={`menu-dropdown-item ${isActive(subItem.path)
                                ? "menu-dropdown-item-active"
                                : "menu-dropdown-item-inactive"
                                }`}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  nav.path && (
                    <Link
                      href={nav.path}
                      className={`menu-item group ${isActive(nav.path) ? "menu-item-active" : "menu-item-inactive"
                        }`}
                    >
                      <span>{nav.icon}</span>
                      {(isExpanded || isHovered || isMobileOpen) && (
                        <span className="menu-item-text">{nav.name}</span>
                      )}
                    </Link>
                  )
                )}
              </li>
            ))}
        </ul>
      );
    },
    [handleSubmenuToggle, isActive, openSubmenu, isExpanded, isHovered, isMobileOpen]
  );

  return (
    <aside
      className={`fixed mt-16 flex flex-col lg:mt-0 top-0 px-5 left-0 bg-white dark:bg-gray-900 dark:border-gray-800 text-gray-900 h-screen transition-all duration-300 ease-in-out z-50 border-r border-gray-200
        ${isExpanded || isMobileOpen ? "w-[290px]" : isHovered ? "w-[290px]" : "w-[90px]"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      onMouseEnter={() => !isExpanded && setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Logo */}
      <div className={`py-8 flex ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"}`}>
        <Link href="/">
          {isExpanded || isHovered || isMobileOpen ? (
            <>
              <Image className="dark:hidden" src="/images/logo/logo_encanto_os_horiz.png" alt="Logo" width={200} height={50} />
              <Image className="hidden dark:block" src="/images/logo/logo-dark.svg" alt="Logo" width={150} height={40} />
            </>
          ) : (
            <Image src="/images/logo/logo-icon-os.png" alt="Logo" width={45} height={45} />
          )}
        </Link>
      </div>

      {/* Menus */}
      <div className="flex flex-col overflow-y-auto duration-300 ease-linear no-scrollbar">
        <nav className="mb-6">
          <div className="flex flex-col gap-4">
            <div>
              <h2
                className={`mb-4 text-xs uppercase flex leading-[20px] text-gray-400 ${!isExpanded && !isHovered ? "lg:justify-center" : "justify-start"
                  }`}
              >
                {isExpanded || isHovered || isMobileOpen ? "Menu" : <HiDotsHorizontal />}
              </h2>
              {renderMenuItems(filteredNavItems, "main")}
            </div>
          </div>
        </nav>
      </div>
    </aside>
  );
};

export default AppSidebar;
