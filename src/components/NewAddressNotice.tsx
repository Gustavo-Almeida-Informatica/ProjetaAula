import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Megaphone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NEW_SITE_URL = "https://projetaaula.ai.studio/";
const DISMISS_KEY = "projetaaula_new_address_notice_dismissed";

export function NewAddressNotice() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      setOpen(localStorage.getItem(DISMISS_KEY) !== "1");
    } catch {
      setOpen(true);
    }
  }, []);

  const dismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // storage indisponível: apenas fecha o aviso para esta visita
    }
  };

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -10, height: 0 }}
          transition={{ duration: 0.25 }}
          className="container overflow-hidden pt-4"
          role="status"
          aria-label="Aviso sobre o novo endereço do site"
        >
          <div className="glass warm-glow-sm relative flex flex-col gap-3 px-4 py-3.5 ring-1 ring-primary/25 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 shrink-0 rounded-lg bg-primary/10 p-2">
                <Megaphone className="h-4 w-4 text-primary" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-sm font-bold text-foreground">
                  O Projeta Aula tem um novo endereço
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  Agora o site fica em{" "}
                  <a
                    href={NEW_SITE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary underline-offset-2 hover:underline"
                  >
                    projetaaula.ai.studio
                  </a>
                  . Salve o novo link nos favoritos.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:pl-4">
              <a
                href={NEW_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary/10 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary/20"
              >
                Ir para o novo site
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={dismiss}
                aria-label="Fechar aviso do novo endereço"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
