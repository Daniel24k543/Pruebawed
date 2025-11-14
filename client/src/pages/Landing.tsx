import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Landing() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [scrollY, setScrollY] = useState(0);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const newsletterMutation = trpc.newsletter.subscribe.useMutation();
  const statsQuery = trpc.newsletter.getStats.useQuery();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !name) {
      toast.error("Por favor completa todos los campos");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await newsletterMutation.mutateAsync({ email, name });
      if (result.success) {
        toast.success(result.message);
        setEmail("");
        setName("");
      } else {
        toast.error(result.message);
      }
    } catch (error) {
      toast.error("Error al suscribirse. Intenta nuevamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-pink-50">
        <div className="text-indigo-600 font-semibold">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 overflow-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur shadow-lg" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src="/icon-heart.png" alt="DuoLove" className="w-8 h-8" />
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
              DuoLove
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="text-gray-700 hover:text-indigo-600 transition font-medium">
              Características
            </a>
            <a href="#testimonios" className="text-gray-700 hover:text-indigo-600 transition font-medium">
              Testimonios
            </a>
            {isAuthenticated ? (
              <Button
                onClick={() => logout()}
                className="bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Cerrar Sesión
              </Button>
            ) : (
              <Button
                onClick={() => (window.location.href = getLoginUrl())}
                className="bg-indigo-600 text-white hover:bg-indigo-700"
              >
                Iniciar Sesión
              </Button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section with Parallax */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <img 
            src="/feature-bg.png" 
            alt="bg" 
            className="absolute inset-0 w-full h-full object-cover opacity-30"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-indigo-600 via-pink-600 to-purple-600 bg-clip-text text-transparent">
                  Fortalece tu Amor
                </span>
                <br />
                <span className="text-gray-800">con DuoLove</span>
              </h1>
              <p className="text-xl text-gray-600 max-w-lg leading-relaxed">
                La aplicación diseñada para parejas que desean crear momentos inolvidables, compartir emociones y construir una relación más fuerte cada día.
              </p>
            </div>

            <div className="flex gap-4 pt-4">
              <Button className="bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-lg hover:shadow-indigo-200 px-8 py-6 text-lg font-semibold transition-all">
                Comenzar Gratis
              </Button>
              <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50">
                Ver Demo
              </Button>
            </div>

            <div className="flex gap-12 pt-8">
              <div className="space-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                  50K+
                </div>
                <div className="text-gray-600 font-medium">Parejas Felices</div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                  4.9★
                </div>
                <div className="text-gray-600 font-medium">Calificación</div>
              </div>
              <div className="space-y-1">
                <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
                  1M+
                </div>
                <div className="text-gray-600 font-medium">Momentos</div>
              </div>
            </div>
          </div>

          <div className="relative h-96 md:h-full flex items-center justify-center">
            <img 
              src="/hero-illustration.png" 
              alt="Pareja" 
              className="w-full h-auto object-contain drop-shadow-2xl"
              style={{ transform: `translateY(${scrollY * 0.3}px)` }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Características que Fortalecen tu Relación
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubre todas las herramientas diseñadas para que compartas momentos especiales con tu pareja
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="/icon-drawing.png"
              title="Pizarra Compartida"
              description="Dibujen juntos en tiempo real, expresen su creatividad y creen arte romántico que perdure para siempre."
            />
            <FeatureCard
              icon="/icon-diary.png"
              title="Diario de Pareja"
              description="Registren sus emociones, momentos especiales y construyan una hermosa historia de amor juntos."
            />
            <FeatureCard
              icon="/icon-calendar.png"
              title="Calendario de Aniversarios"
              description="Nunca olviden fechas importantes con recordatorios automáticos que mantienen viva la magia."
            />
            <FeatureCard
              icon="/icon-room.png"
              title="Salas Privadas"
              description="Espacios exclusivos solo para ustedes dos, donde compartir momentos íntimos sin preocupaciones."
            />
            <FeatureCard
              icon="/icon-lock.png"
              title="Seguridad Total"
              description="Protección de datos de nivel bancario. Su amor está seguro con la mejor tecnología disponible."
            />
            <FeatureCard
              icon="/icon-heart.png"
              title="Personalización"
              description="Adapten la app a cada momento especial con temas y colores que reflejen su amor."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="py-24 bg-gradient-to-br from-indigo-50 to-pink-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Lo que Dicen Nuestras Parejas
            </h2>
            <p className="text-xl text-gray-600">
              Miles de parejas han fortalecido su relación con DuoLove
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <TestimonialCard
              avatar="/testimonial-avatar.png"
              quote="DuoLove cambió completamente nuestra forma de comunicarnos. La pizarra compartida se convirtió en nuestro lugar favorito para expresar amor."
              author="María y Carlos"
              location="Madrid, España"
              years="3 años juntos"
            />
            <TestimonialCard
              avatar="/testimonial-avatar.png"
              quote="El diario de pareja nos ayudó a recordar todos los momentos especiales. Es como tener un tesoro de nuestro amor en un solo lugar."
              author="Ana y Juan"
              location="Barcelona, España"
              years="5 años juntos"
            />
          </div>

          <div className="grid md:grid-cols-4 gap-6 mt-16">
            <StatCard number="50K+" label="Parejas Registradas" />
            <StatCard number="1M+" label="Momentos Compartidos" />
            <StatCard number="4.9" label="Calificación Promedio" />
            <StatCard number="99%" label="Parejas Satisfechas" />
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Mantente Conectado
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Recibe consejos para parejas, actualizaciones y ofertas exclusivas
          </p>

          <form onSubmit={handleNewsletterSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              disabled={isSubmitting}
              className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-indigo-600 focus:outline-none text-gray-900 placeholder-gray-500 transition disabled:opacity-50"
            />
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isSubmitting}
              className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-indigo-600 focus:outline-none text-gray-900 placeholder-gray-500 transition disabled:opacity-50"
            />
            <Button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-lg py-4 text-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Suscribiendo..." : "Suscribirse"}
            </Button>
          </form>

          <p className="text-gray-600 text-sm mt-6">
            Únete a más de {statsQuery.data?.activeSubscribers || "25,000"} parejas que ya reciben nuestro newsletter
          </p>
        </div>
      </section>

      {/* Footer Decoration */}
      <section className="relative py-12 bg-gradient-to-r from-indigo-600 via-pink-600 to-purple-600 overflow-hidden">
        <img 
          src="/footer-decoration.png" 
          alt="decoration" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center text-white">
          <p className="text-lg font-semibold mb-2">DuoLove</p>
          <p className="text-white/80">
            © 2025 DuoLove. Hecho con amor para parejas enamoradas.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="group p-8 rounded-2xl bg-gradient-to-br from-white to-gray-50 border-2 border-gray-100 hover:border-indigo-200 hover:shadow-xl transition-all duration-300 space-y-4">
      <img src={icon} alt={title} className="w-16 h-16 object-contain group-hover:scale-110 transition-transform" />
      <h3 className="text-2xl font-bold text-gray-900">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function TestimonialCard({
  avatar,
  quote,
  author,
  location,
  years,
}: {
  avatar: string;
  quote: string;
  author: string;
  location: string;
  years: string;
}) {
  return (
    <div className="p-8 rounded-2xl bg-white border-2 border-gray-100 hover:shadow-xl transition-all duration-300 space-y-6">
      <p className="text-lg text-gray-700 italic leading-relaxed">"{quote}"</p>
      <div className="flex items-center gap-4">
        <img src={avatar} alt={author} className="w-16 h-16 rounded-full object-cover" />
        <div>
          <p className="font-bold text-gray-900">{author}</p>
          <p className="text-sm text-gray-600">{location}</p>
          <p className="text-sm text-indigo-600 font-medium">{years}</p>
        </div>
      </div>
    </div>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="p-6 rounded-xl bg-gradient-to-br from-indigo-50 to-pink-50 border-2 border-indigo-100 text-center">
      <div className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <div className="text-gray-600 font-medium">{label}</div>
    </div>
  );
}
