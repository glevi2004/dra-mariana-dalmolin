import Link from "next/link";
import Image from "next/image";
import WhatsAppButton from "@/components/WhatsAppButton";

interface NavProps {
  currentPage?: "home" | "servicos" | "sobre" | "contato";
}

export default function Nav({ currentPage = "home" }: NavProps) {
  // currentPage can be used for future active state highlighting
  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="transition-opacity hover:opacity-80">
              {/* Dr. Mariana's Logo */}
              <div className="w-12 h-12 rounded-full overflow-hidden shadow-elegant bg-primary flex items-center justify-center">
                <Image
                  src="/logo.png"
                  alt="Dra. Mariana Dalmolin"
                  width={40}
                  height={40}
                  className="w-10 h-10 object-contain"
                />
              </div>
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link
                href="/#sobre"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Sobre
              </Link>
              <Link
                href="/#servicos"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Serviços
              </Link>
              <Link
                href="/#depoimentos"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Depoimentos
              </Link>
              <Link
                href="/#clinica"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Clínica
              </Link>
              <Link
                href="/#contato"
                className="text-foreground hover:text-primary transition-colors font-medium"
              >
                Contato
              </Link>
            </div>
          </div>

          <WhatsAppButton className="text-sm px-4 py-2">
            Agendar Consulta
          </WhatsAppButton>
        </div>
      </div>
    </nav>
  );
}
