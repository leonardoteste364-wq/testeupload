import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { 
  ShieldCheck,
  Sparkles, 
  Clock, 
  CheckCircle2, 
  Star, 
  MessageCircle, 
  Sofa, 
  Bed, 
  Armchair, 
  UtensilsCrossed, 
  Waves, 
  Car,
  ChevronRight,
  Phone,
  MapPin,
  Calendar,
  X,
  Menu
} from "lucide-react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQItem } from "@/components/FAQItem";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "IN Clean — Higienização de Estofados em Santo Amaro da Imperatriz" },
      { name: "description", content: "Higienização profissional de sofás, colchões, tapetes e estofados em Santo Amaro da Imperatriz e região. Atendimento atencioso e orçamento rápido pelo WhatsApp." },
      { name: "keywords", content: "higienização de estofados, limpeza de sofá, limpeza de colchão, Santo Amaro da Imperatriz, lavagem de sofá, IN Clean" },
      { property: "og:title", content: "IN Clean — Higienização de Estofados" },
      { property: "og:description", content: "Sua casa mais limpa e saudável com a higienização profissional da IN Clean. Atendemos Santo Amaro da Imperatriz e região." },
      { property: "og:image", content: "https://api.freelovable.com.br/storage/v1/object/public/anexos/9fe0d721-55fb-4cad-8a46-cd3e228916dd.png" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "IN Clean — Higienização de Estofados" },
      { name: "twitter:description", content: "Higienização profissional de estofados em Santo Amaro da Imperatriz." },
    ],
    links: [
      { rel: "icon", type: "image/png", href: "https://api.freelovable.com.br/storage/v1/object/public/anexos/9fe0d721-55fb-4cad-8a46-cd3e228916dd.png" },
      { rel: "apple-touch-icon", href: "https://api.freelovable.com.br/storage/v1/object/public/anexos/9fe0d721-55fb-4cad-8a46-cd3e228916dd.png" },
    ],
  }),
  component: Index,
});

function Index() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const currentYear = new Date().getFullYear();

  const services = [
    {
      title: "Higienização de sofás",
      description: "Limpeza profunda que remove sujeira, ácaros e odores, renovando o conforto da sua sala.",
      icon: Sofa,
      whatsappMessage: "Olá! Gostaria de pedir um orçamento para higienização de sofá.",
    },
    {
      title: "Higienização de colchões",
      description: "Cuidado essencial para sua saúde, eliminando alérgenos e garantindo noites de sono mais puras.",
      icon: Bed,
      whatsappMessage: "Olá! Tenho interesse em higienização de colchão.",
    },
    {
      title: "Higienização de poltronas",
      description: "Recupere o brilho e a maciez das suas poltronas favoritas com nossa técnica especializada.",
      icon: Armchair,
      whatsappMessage: "Olá! Gostaria de um orçamento para higienização de poltrona.",
      isConfirmNeeded: true,
    },
    {
      title: "Higienização de cadeiras",
      description: "Ideal para cadeiras de jantar ou escritório, removendo manchas e revitalizando o tecido.",
      icon: UtensilsCrossed,
      whatsappMessage: "Olá! Tenho interesse em higienização de cadeiras estofadas.",
      isConfirmNeeded: true,
    },
    {
      title: "Higienização de tapetes",
      description: "Tratamento completo para diferentes tipos de fibras, mantendo a higiene e durabilidade.",
      icon: Waves,
      whatsappMessage: "Olá! Gostaria de saber sobre higienização de tapetes.",
      isConfirmNeeded: true,
    },
    {
      title: "Bancos automotivos",
      description: "Limpeza detalhada para o interior do seu veículo, proporcionando um ambiente renovado.",
      icon: Car,
      whatsappMessage: "Olá! Tenho interesse em higienização de bancos automotivos.",
      isConfirmNeeded: true,
    },
  ];

  const steps = [
    { title: "Envie uma foto", description: "Mande uma foto do estofado pelo WhatsApp para nossa equipe avaliar." },
    { title: "Diga o que precisa", description: "Conte qual o tipo de peça e o estado geral de conservação." },
    { title: "Receba a avaliação", description: "Enviamos o valor e a disponibilidade para o seu serviço." },
    { title: "Combine a visita", description: "Agendamos o melhor horário para realizar a higienização." },
  ];

  const reviews = [
    { text: "Profissionais atenciosos e eficientes.", stars: 5 },
    { text: "Trabalho impecável e preço justo.", stars: 5 },
    { text: "O sofá ficou novo e o colchão também.", stars: 5 },
  ];

  const navLinks = [
    { label: "Início", href: "#" },
    { label: "Serviços", href: "#servicos" },
    { label: "Sobre", href: "#sobre" },
    { label: "Avaliações", href: "#avaliacoes" },
    { label: "FAQ", href: "#faq" },
    { label: "Contato", href: "#contato" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "IN Clean — Higienização de Estofados",
    "image": "https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?auto=format&fit=crop&q=80&w=1200",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "R. Procópio Lohn — Varginha",
      "addressLocality": "Santo Amaro da Imperatriz",
      "addressRegion": "SC",
      "postalCode": "88140-000",
      "addressCountry": "BR"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -27.6872,
      "longitude": -48.7772
    },
    "url": "https://inclean.lovable.app",
    "telephone": "+5548984328642",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday"
        ],
        "opens": "08:00",
        "closes": "18:00"
      }
    ]
  };

  return (
    <div className={`bg-background text-foreground overflow-x-hidden ${isMobileMenuOpen ? 'h-screen overflow-hidden' : ''}`}>
      <script type="application/ld+json">
        {JSON.stringify(jsonLd)}
      </script>
      
      {/* Navbar manually integrated for better state control */}
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 px-6 py-4 ${
          isMobileMenuOpen ? "bg-white" : "glass-header"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://api.freelovable.com.br/storage/v1/object/public/anexos/9fe0d721-55fb-4cad-8a46-cd3e228916dd.png" 
              alt="IN Clean Logo" 
              className="h-10 w-10 object-contain"
            />
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-primary leading-none">
                IN Clean
              </span>
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">
                Higienização de Estofados
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-foreground/80 hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5548984328642?text=Olá!%20Vim%20pelo%20site%20da%20IN%20Clean%20e%20gostaria%20de%20pedir%20um%20orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2"
            >
              Pedir orçamento
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden text-foreground p-2 z-[110]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed inset-0 bg-white z-[105] lg:hidden transition-all duration-500 flex flex-col p-8 pt-24 ${
            isMobileMenuOpen ? "opacity-100 pointer-events-auto translate-x-0" : "opacity-0 pointer-events-none translate-x-full"
          }`}
        >
          <nav className="flex flex-col gap-6 text-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-2xl font-bold text-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/5548984328642?text=Olá!%20Vim%20pelo%20site%20da%20IN%20Clean%20e%20gostaria%20de%20pedir%20um%20orçamento."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full text-lg font-bold shadow-lg flex items-center justify-center gap-2 mt-4"
            >
              <MessageCircle size={20} />
              Pedir orçamento
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-36 lg:pt-48 pb-16 lg:pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left z-10"
          >
            <div className="inline-flex items-center gap-2 bg-bg-alt px-4 py-2 rounded-full mb-8 shadow-sm">
              <div className="flex text-yellow-500">
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
              <span className="text-xs font-bold text-primary">5,0 no Google</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-6 lg:mb-8 leading-[1.2] lg:leading-[1.1] tracking-tight">
              Seu estofado <br />
              <span className="text-primary italic">limpo de verdade.</span>
            </h1>
            
            <p className="text-lg lg:text-xl text-muted-foreground mb-10 lg:mb-12 max-w-xl leading-relaxed">
              Higienização cuidadosa para deixar sofás, colchões e estofados mais limpos, cheirosos e agradáveis.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
              <a 
                href="https://wa.me/5548984328642?text=Olá!%20Vim%20pelo%20site%20da%20IN%20Clean%20e%20gostaria%20de%20pedir%20um%20orçamento."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent hover:bg-accent-hover text-white px-10 py-5 rounded-full text-lg font-black transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 group w-full sm:w-auto justify-center"
              >
                Pedir orçamento
                <MessageCircle size={24} className="group-hover:scale-110 transition-transform" />
              </a>
              <a 
                href="#servicos"
                className="bg-white hover:bg-bg-alt text-foreground px-10 py-5 rounded-full text-lg font-bold transition-all border border-border flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                Ver serviços
              </a>
            </div>

            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-8 opacity-80">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <CheckCircle2 size={18} className="text-primary" /> Atendimento atencioso
              </div>
              <div className="flex items-center gap-2 font-semibold text-sm">
                <CheckCircle2 size={18} className="text-primary" /> Trabalho caprichoso
              </div>
              <div className="flex items-center gap-2 font-semibold text-sm">
                <CheckCircle2 size={18} className="text-primary" /> Preço justo
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex-1 relative w-full"
          >
            {/* Elegant Hero Image Placeholder */}
            <div className="relative aspect-[4/5] lg:aspect-[3/4] rounded-[2.5rem] overflow-hidden shadow-2xl z-0">
              <div className="absolute inset-0 bg-primary/5 mix-blend-multiply z-10" />
              <img 
                src="https://api.freelovable.com.br/storage/v1/object/public/anexos/81f5b4aa-630d-4dec-82b2-f8e6a19bfb3c.webp" 
                alt="Seu estofado limpo de verdade"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 lg:-left-16 bg-white p-8 rounded-[2rem] shadow-2xl border border-border/50 max-w-[280px] z-20 hidden sm:block"
            >
              <div className="bg-bg-alt w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
                <Sparkles className="text-primary w-6 h-6" />
              </div>
              <h4 className="text-lg font-black mb-2 leading-tight">Cuidado em cada detalhe</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Clientes destacam atenção, eficiência e capricho no serviço.
              </p>
            </motion.div>

            {/* Decorative element */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Trust Bar (Faixa de Confiança) */}
      <section className="px-6 py-12 lg:py-16 bg-white border-y border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            <div className="flex items-start gap-4">
              <div className="bg-bg-alt p-3 rounded-xl"><Phone size={24} className="text-primary" /></div>
              <div>
                <h5 className="font-bold text-foreground">Atendimento cuidadoso</h5>
                <p className="text-sm text-muted-foreground">Pronto para tirar suas dúvidas.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-bg-alt p-3 rounded-xl"><ShieldCheck size={24} className="text-primary" /></div>
              <div>
                <h5 className="font-bold text-foreground">Produtos adequados</h5>
                <p className="text-sm text-muted-foreground">Segurança para sua família.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-bg-alt p-3 rounded-xl"><Sparkles size={24} className="text-primary" /></div>
              <div>
                <h5 className="font-bold text-foreground">Limpeza com capricho</h5>
                <p className="text-sm text-muted-foreground">Resultado que você percebe.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-bg-alt p-3 rounded-xl"><MessageCircle size={24} className="text-primary" /></div>
              <div>
                <h5 className="font-bold text-foreground">Orçamento pelo WhatsApp</h5>
                <p className="text-sm text-muted-foreground">Rápido, fácil e sem burocracia.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicos" className="py-24 lg:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16 lg:mb-24 max-w-2xl">
            <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">Cuidado para cada tipo de estofado.</h2>
            <p className="text-lg text-muted-foreground">
              Escolha o serviço e envie uma foto pelo WhatsApp para receber uma avaliação personalizada.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 lg:py-32 px-6 bg-bg-alt relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          <div className="flex-1 relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-2xl z-10">
               <img 
                src="https://api.freelovable.com.br/storage/v1/object/public/anexos/070e6263-1d20-421f-a88f-838bc6d2fbf3.png" 
                alt="Ambiente limpo e higienizado"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-full h-full border-[12px] border-white rounded-[2.5rem] -z-0 hidden lg:block" />
          </div>
          
          <div className="flex-1 order-1 lg:order-2">
            <span className="text-primary font-black uppercase tracking-widest text-sm mb-4 block">Quem somos</span>
            <h2 className="text-4xl lg:text-5xl font-black mb-8 tracking-tight">Por que clientes confiam na IN Clean.</h2>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Quem contrata uma higienização quer ver resultado sem dor de cabeça. Por isso, o cuidado começa no atendimento e continua em cada etapa do serviço.
              </p>
              <p>
                As avaliações destacam profissionais atenciosos, limpeza caprichosa e respeito pelo ambiente, inclusive com cuidado para não deixar sujeira no chão ou nas paredes.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mt-12">
              <div className="flex flex-row sm:flex-col items-center text-left sm:text-center gap-4 sm:gap-3 p-5 bg-white rounded-2xl shadow-sm border border-border/50 lg:border-none">
                <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                <span className="font-bold text-sm">Atendimento atencioso</span>
              </div>
              <div className="flex flex-row sm:flex-col items-center text-left sm:text-center gap-4 sm:gap-3 p-5 bg-white rounded-2xl shadow-sm border border-border/50 lg:border-none">
                <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                <span className="font-bold text-sm">Execução cuidadosa</span>
              </div>
              <div className="flex flex-row sm:flex-col items-center text-left sm:text-center gap-4 sm:gap-3 p-5 bg-white rounded-2xl shadow-sm border border-border/50 lg:border-none">
                <CheckCircle2 className="text-primary flex-shrink-0" size={24} />
                <span className="font-bold text-sm">Respeito pelo ambiente</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="avaliacoes" className="py-24 lg:py-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-8">
            {[...Array(5)].map((_, i) => <Star key={i} size={24} className="text-yellow-400 fill-current" />)}
          </div>
          <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">O que dizem sobre a IN Clean</h2>
          <p className="text-lg text-muted-foreground mb-16">
            14 avaliações com nota 5,0 no Google
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {reviews.map((review, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 lg:p-10 rounded-[2rem] border border-border/50 shadow-soft"
              >
                <p className="text-xl font-bold text-foreground leading-snug mb-6">
                  "{review.text}"
                </p>
                <div className="flex justify-center text-yellow-500">
                  {[...Array(review.stars)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 lg:py-32 px-6 bg-primary text-white overflow-hidden relative">
        {/* Abstract background shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full -ml-48 -mb-48 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-12 lg:mb-24 text-center">
            <h2 className="text-4xl lg:text-5xl font-black mb-6 tracking-tight">Simples do começo ao fim.</h2>
            <p className="text-lg opacity-80 max-w-2xl mx-auto">
              Veja como é fácil transformar a higiene dos seus estofados.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative group h-full">
                <div className="bg-white/10 backdrop-blur-sm p-8 lg:p-10 rounded-[2.5rem] h-full border border-white/10 hover:bg-white/20 transition-all flex flex-col">
                  <span className="text-5xl lg:text-6xl font-black opacity-20 block mb-4 lg:mb-6">{index + 1}</span>
                  <h4 className="text-xl lg:text-2xl font-bold mb-3 lg:mb-4">{step.title}</h4>
                  <p className="text-sm lg:text-base opacity-80 leading-relaxed flex-grow">{step.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 translate-x-1/2 -translate-y-1/2 z-20">
                    <ChevronRight size={32} className="opacity-30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-24 lg:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-black mb-12 tracking-tight text-center">Perguntas frequentes</h2>
          <div className="bg-white rounded-[2.5rem] p-8 lg:p-12 border border-border/50 shadow-soft">
            <FAQItem 
              question="Quanto custa a higienização?" 
              answer="O valor depende do tipo, tamanho e estado do estofado. Envie uma foto pelo WhatsApp para receber uma avaliação mais precisa." 
            />
            <FAQItem 
              question="Quanto tempo o estofado leva para secar?" 
              answer="O tempo varia conforme o tecido, o clima e a ventilação do ambiente. A orientação específica é passada no atendimento." 
            />
            <FAQItem 
              question="A IN Clean atende em domicílio?" 
              answer="Consulte pelo WhatsApp a disponibilidade de atendimento para o seu endereço." 
            />
            <FAQItem 
              question="Toda mancha pode ser removida?" 
              answer="Cada mancha reage de uma forma. Antes do serviço, é feita uma avaliação para explicar o resultado possível." 
            />
            <FAQItem 
              question="Como faço para pedir um orçamento?" 
              answer="Envie uma foto do estofado, informe o tipo de peça e o bairro onde será realizado o atendimento." 
            />
          </div>
        </div>
      </section>

      {/* Final CTA Block */}
      <section className="py-20 lg:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-bg-alt rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-soft border border-border/30">
            <div className="flex-1 p-8 sm:p-12 lg:p-20 flex flex-col justify-center">
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-black mb-6 lg:mb-8 leading-tight tracking-tight">Seu estofado merece esse cuidado.</h2>
              <p className="text-lg lg:text-xl text-muted-foreground mb-10 lg:mb-12 max-w-lg leading-relaxed">
                Envie uma foto pelo WhatsApp e consulte o orçamento para sua casa, empresa ou veículo.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <a 
                  href="https://wa.me/5548984328642?text=Olá!%20Gostaria%20de%20conversar%20sobre%20a%20higienização%20de%20um%20estofado."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-accent hover:bg-accent-hover text-white px-8 lg:px-10 py-4 lg:py-5 rounded-full text-base lg:text-lg font-black transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 w-full sm:w-auto justify-center order-2 sm:order-1"
                >
                  Pedir orçamento no WhatsApp
                  <MessageCircle size={22} className="lg:w-6 lg:h-6" />
                </a>
                <span className="text-xl lg:text-2xl font-black text-primary order-1 sm:order-2">(48) 98432-8642</span>
              </div>
            </div>
            <div className="flex-1 relative min-h-[300px] lg:min-h-[400px]">
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply z-10" />
              <img 
                src="https://api.freelovable.com.br/storage/v1/object/public/anexos/7a8de0d3-26ff-43da-bfe5-dd18febaef32.webp" 
                alt="Higienização de estofados profissional"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 lg:py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
            <div>
              <h2 className="text-4xl lg:text-5xl font-black mb-12 tracking-tight">Contato</h2>
              
              <div className="space-y-12">
                <div className="flex gap-6">
                  <div className="bg-bg-alt p-4 rounded-2xl h-fit"><MapPin size={28} className="text-primary" /></div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Endereço</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      R. Procópio Lohn — Varginha<br />
                      Santo Amaro da Imperatriz — SC<br />
                      88140-000
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-bg-alt p-4 rounded-2xl h-fit"><Clock size={28} className="text-primary" /></div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Horário</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Consulte a disponibilidade pelo WhatsApp
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="bg-bg-alt p-4 rounded-2xl h-fit"><Calendar size={28} className="text-primary" /></div>
                  <div>
                    <h4 className="text-xl font-bold mb-2">Área de atendimento</h4>
                    <p className="text-muted-foreground leading-relaxed">
                      Santo Amaro da Imperatriz e região<br />
                      <span className="text-xs font-medium italic">* Área exata a confirmar no atendimento.</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-full min-h-[400px] bg-[#25D366] rounded-[3rem] overflow-hidden shadow-2xl flex items-center justify-center p-8 text-center relative group">
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
              <div className="relative z-10 flex flex-col items-center">
                <div className="bg-white/20 p-6 rounded-full mb-8 backdrop-blur-sm group-hover:scale-110 transition-transform duration-500">
                  <MessageCircle size={64} className="text-white" fill="currentColor" />
                </div>
                <h3 className="text-3xl lg:text-4xl font-black text-white mb-6 leading-tight">Solicite seu orçamento gratuito</h3>
                <p className="text-white/90 mb-10 text-lg leading-relaxed max-w-xs font-medium">
                  Clique no botão abaixo para conversar com nossa equipe agora mesmo.
                </p>
                <a 
                  href="https://wa.me/5548984328642?text=Olá!%20Vim%20pelo%20site%20da%20IN%20Clean%20e%20gostaria%20de%20pedir%20um%20orçamento."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#25D366] hover:bg-bg-alt px-10 py-5 rounded-full text-xl font-black transition-all shadow-xl hover:shadow-2xl flex items-center gap-3 active:scale-95"
                >
                  WhatsApp
                  <ChevronRight size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 mb-16">
            <div className="flex items-center gap-4">
              <img 
                src="https://api.freelovable.com.br/storage/v1/object/public/anexos/9fe0d721-55fb-4cad-8a46-cd3e228916dd.png" 
                alt="IN Clean Logo" 
                className="h-14 w-14 object-contain"
              />
              <div>
                <span className="text-3xl font-black text-primary block mb-1">IN Clean</span>
                <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Higienização de Estofados</span>
              </div>
            </div>
            
            <nav className="flex flex-wrap gap-8 text-sm font-bold">
              <a href="#" className="hover:text-primary transition-colors">Início</a>
              <a href="#servicos" className="hover:text-primary transition-colors">Serviços</a>
              <a href="#sobre" className="hover:text-primary transition-colors">Sobre</a>
              <a href="#avaliacoes" className="hover:text-primary transition-colors">Avaliações</a>
              <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
              <a href="#contato" className="hover:text-primary transition-colors">Contato</a>
            </nav>
          </div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-8 border-t border-border/50 text-sm text-muted-foreground">
            <p>© {currentYear} IN Clean. Todos os direitos reservados.</p>
            <p>Site desenvolvido com cuidado.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

