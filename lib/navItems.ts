import { CalendarDays, FileText, Home, Stethoscope, User, Settings } from "lucide-react";

export const navItems = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/historial", label: "Historial", icon: CalendarDays },
  { href: "/insights", label: "Síntomas", icon: Stethoscope },
  { href: "/reporte", label: "Reportes", icon: FileText },
] as const;

export const secondaryNavItems = [
  { href: "/perfil", label: "Mi perfil", icon: User },
  { href: "/configuracion", label: "Configuración", icon: Settings },
] as const;
