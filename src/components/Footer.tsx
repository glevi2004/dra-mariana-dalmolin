import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            {/* Dr. Mariana's Logo */}
            <div className="w-12 h-12 rounded-full overflow-hidden shadow-elegant bg-primary flex items-center justify-center mb-4">
              <Image
                src="/logo.png"
                alt="Dra. Mariana Dalmolin"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
            </div>
            <p className="text-white/70 mb-2">Dra. Mariana Dalmolin</p>
            <p className="text-white/70">Dermatologia Clínica & Estética</p>
          </div>

          <div className="text-center md:text-right">
            <p className="text-white/70 text-sm">
              © 2024 Dra. Mariana Dalmolin. Todos os direitos reservados.
            </p>
            <p className="text-white/70 text-sm mt-1">
              RQE: 34184 | Membro da Sociedade Brasileira de Dermatologia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
