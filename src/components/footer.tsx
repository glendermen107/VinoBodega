import Link from "next/link"
import { Wine } from "lucide-react"

export function AppFooter() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Wine className="h-6 w-6 text-primary" />
          <p className="text-center text-sm leading-loose md:text-left">
            © {new Date().getFullYear()} VinoBodega. Todos los derechos reservados.
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/nosotros" className="hover:text-foreground">Nosotros</Link>
          <Link href="/ayuda" className="hover:text-foreground">Ayuda</Link>
        </div>
      </div>
    </footer>
  )
}
