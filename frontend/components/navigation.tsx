import Link from "next/link"

export function Navigation() {
  const links = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Search" },
  ]

  return (
    <nav>
      <ul className="flex flex-wrap gap-x-4 gap-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-sm underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
