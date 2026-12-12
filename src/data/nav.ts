import type { NavLink } from "@/lib/types";

export const navLinks: NavLink[] = [
  { label: "Services", href: "#services", id: "services", menu: "services" },
  { label: "Industries", href: "#industries", id: "industries", menu: "industries" },
  { label: "Solutions", href: "/solutions", id: "solutions", menu: "solutions" },
  { label: "Platform", href: "#process", id: "platform", menu: "platform" },
  { label: "Resources", href: "/solutions#keep-evaluating", id: "resources", menu: "resources" },
  { label: "Labs", href: "/labs", id: "labs" },
  { label: "About", href: "#about", id: "about", menu: "about" },
];

export const navCta = { label: "Contact", href: "#contact", id: "contact" };
