import { LucideIcon, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  whatsappMessage: string;
  isConfirmNeeded?: boolean;
}

export const ServiceCard = ({
  title,
  description,
  icon: Icon,
  whatsappMessage,
  isConfirmNeeded,
}: ServiceCardProps) => {
  const whatsappUrl = `https://wa.me/5548984328642?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white p-8 rounded-3xl border border-border/50 shadow-soft hover:shadow-xl transition-all duration-300 hover-lift flex flex-col h-full"
    >
      <div className="w-14 h-14 bg-bg-alt rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
        <Icon className="w-7 h-7 text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground text-sm mb-6 flex-grow leading-relaxed">
        {description}
        {isConfirmNeeded && (
          <span className="block mt-2 text-xs font-medium text-primary/70 italic">
            * Serviço sujeito a confirmação de disponibilidade
          </span>
        )}
      </p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline group-hover:gap-3 transition-all"
      >
        Pedir orçamento
        <MessageCircle className="w-4 h-4" />
      </a>
    </motion.div>
  );
};
