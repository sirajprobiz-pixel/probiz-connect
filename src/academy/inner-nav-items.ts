/** Single source for navbar destinations and URL-derived active state. */
export const innerNavItems = [
  { label: "Sales Connect", href: "/features/sales-connect" },
  { label: "Dealer Connect", href: "/features/dealer-connect" },
  { label: "Employee Connect", href: "/features/employee-connect" },
  { label: "Partner Connect", href: "/features/partner-connect" },
  { label: "Integrations", href: "/features/integrations" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
export function activeInnerNav(pathname: string) {
  const legacy: Record<string, string> = {
    "/programs/junior": "/features/sales-connect",
    "/programs/performance": "/features/dealer-connect",
    "/programs/adult": "/features/employee-connect",
    "/programs/private": "/features/partner-connect",
    "/coaches": "/features/employee-connect",
    "/facilities": "/features/integrations",
  };
  const clean = pathname.replace(/\/+$/, "") || "/";
  const path = legacy[clean] || clean;
  return innerNavItems.findIndex(item => path === item.href || path.startsWith(item.href + "/"));
}
