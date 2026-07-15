import { Phone, MapPin, MessageCircle, PaintBucket } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

export function Footer() {
  return (
    <footer id="contato" className="bg-ink pt-16">
      <div className="mx-auto max-w-7xl px-6 pb-10 lg:px-10">
        <div className="grid grid-cols-1 gap-12 border-b border-cream/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <PaintBucket className="h-5 w-5 text-magenta" />
              <span className="font-display text-xl font-semibold text-cream">
                Pintare
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/50">
              Pintura residencial e comercial com acabamento de alto padrão.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">
              Contato
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-magenta" />
                (11) 4002-8922
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-magenta" />
                WhatsApp: (11) 90000-0000
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">
              Endereço
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-cream/70">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-magenta" />
                Rua das Palmeiras, 245 — São Paulo, SP
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-cream/40">
              Redes sociais
            </h4>
            <a
              href="https://instagram.com/pintareacabamentos"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-cream/70 transition-colors hover:text-magenta"
            >
              <FaInstagram className="h-4 w-4" />
              @pintareacabamentos
            </a>
          </div>
        </div>

        <p className="pt-8 text-center text-xs text-cream/40">
          © {new Date().getFullYear()} Pintare Acabamentos. Todos os direitos
          reservados.
        </p>
      </div>
    </footer>
  );
}
