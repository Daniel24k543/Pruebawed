import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2, Heart, PenTool, BookOpen, Calendar, Lock, Sparkles } from "lucide-react";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { useLocation } from "wouter";
import { useEffect } from "react";
import { trpc } from "@/lib/trpc";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const utils = trpc.useUtils();

  // Get or create couple
  const getOrCreateCouple = trpc.couple.getOrCreate.useMutation();
  const getCoupleStats = trpc.couple.getStatistics.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (isAuthenticated && !loading) {
      getOrCreateCouple.mutate();
    }
  }, [isAuthenticated, loading]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-800 to-purple-900">
        <Loader2 className="animate-spin text-yellow-400" size={48} />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-purple-900">
        {/* Navigation */}
        <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
          <div className="flex items-center gap-2">
            <Heart className="text-yellow-400" size={32} />
            <span className="text-2xl font-bold text-yellow-400">DuoLove</span>
          </div>
          <Button
            onClick={() => (window.location.href = getLoginUrl())}
            className="bg-yellow-400 text-purple-900 hover:bg-yellow-300"
          >
            Iniciar Sesión
          </Button>
        </nav>

        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-yellow-400 mb-4">
              Conecta con tu Pareja esta Navidad
            </h1>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              DuoLove es el espacio digital perfecto para parejas que desean fortalecer su relación, compartir momentos especiales y crear recuerdos que durarán para siempre.
            </p>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 text-lg px-8 py-6"
            >
              Comenzar Ahora - Es Gratis
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            <FeatureCard
              icon={<PenTool className="text-yellow-400" size={32} />}
              title="Pizarra Compartida"
              description="Dibujen juntos en tiempo real y expresen su amor a través del arte."
            />
            <FeatureCard
              icon={<BookOpen className="text-yellow-400" size={32} />}
              title="Diario de Pareja"
              description="Registren sus emociones y momentos especiales día a día."
            />
            <FeatureCard
              icon={<Calendar className="text-yellow-400" size={32} />}
              title="Calendario de Aniversario"
              description="Nunca olviden fechas importantes con recordatorios automáticos."
            />
            <FeatureCard
              icon={<Lock className="text-yellow-400" size={32} />}
              title="100% Privado"
              description="Seguridad de nivel bancario para proteger su amor."
            />
            <FeatureCard
              icon={<Sparkles className="text-yellow-400" size={32} />}
              title="Temas Navideños"
              description="Personalización exclusiva para la temporada festiva."
            />
            <FeatureCard
              icon={<Heart className="text-yellow-400" size={32} />}
              title="Salas Privadas"
              description="Espacios exclusivos solo para ustedes."
            />
          </div>

          {/* Stats Section */}
          <div className="grid md:grid-cols-4 gap-6 mt-20 text-center">
            <StatCard number="50K+" label="Parejas Registradas" />
            <StatCard number="1M+" label="Momentos Compartidos" />
            <StatCard number="4.9★" label="Calificación" />
            <StatCard number="99%" label="Satisfacción" />
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-black/30 py-16 mt-20">
          <div className="max-w-4xl mx-auto text-center px-6">
            <h2 className="text-4xl font-bold text-yellow-400 mb-4">
              ¿Listos para vivir una Navidad inolvidable?
            </h2>
            <p className="text-white/80 mb-8">
              Únete a más de 50,000 parejas que ya están fortaleciendo su relación con DuoLove.
            </p>
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 text-lg px-8 py-6"
            >
              Descargar DuoLove - Gratis
            </Button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-purple-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center p-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <Heart className="text-yellow-400" size={32} />
          <span className="text-2xl font-bold text-yellow-400">DuoLove</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-white">{user?.name}</span>
          <Button
            onClick={() => setLocation("/dashboard")}
            className="bg-yellow-400 text-purple-900 hover:bg-yellow-300"
          >
            Dashboard
          </Button>
        </div>
      </nav>

      {/* Dashboard Content */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h1 className="text-4xl font-bold text-yellow-400 mb-8">
          ¡Bienvenido a DuoLove, {user?.name}!
        </h1>

        {getCoupleStats.isLoading ? (
          <Loader2 className="animate-spin text-yellow-400" size={48} />
        ) : (
          <div className="grid md:grid-cols-4 gap-6">
            <StatCard
              number={getCoupleStats.data?.moments || 0}
              label="Momentos Compartidos"
            />
            <StatCard
              number={getCoupleStats.data?.drawings || 0}
              label="Dibujos"
            />
            <StatCard
              number={getCoupleStats.data?.diaryEntries || 0}
              label="Entradas de Diario"
            />
            <StatCard
              number={getCoupleStats.data?.events || 0}
              label="Eventos"
            />
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          <ActionCard
            icon={<PenTool size={32} />}
            title="Pizarra Compartida"
            description="Dibuja un mensaje para tu pareja"
            onClick={() => setLocation("/drawings")}
          />
          <ActionCard
            icon={<BookOpen size={32} />}
            title="Diario de Pareja"
            description="Escribe una entrada en el diario"
            onClick={() => setLocation("/diary")}
          />
          <ActionCard
            icon={<Calendar size={32} />}
            title="Calendario"
            description="Crea un evento importante"
            onClick={() => setLocation("/calendar")}
          />
          <ActionCard
            icon={<Lock size={32} />}
            title="Salas Privadas"
            description="Accede a tus espacios exclusivos"
            onClick={() => setLocation("/rooms")}
          />
          <ActionCard
            icon={<Sparkles size={32} />}
            title="Personalización"
            description="Elige tu tema favorito"
            onClick={() => setLocation("/customization")}
          />
          <ActionCard
            icon={<Heart size={32} />}
            title="Mi Perfil"
            description="Administra tu cuenta"
            onClick={() => setLocation("/profile")}
          />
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
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Card className="bg-white/10 backdrop-blur border-yellow-400/30 p-6 hover:bg-white/20 transition">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-yellow-400 mb-2">{title}</h3>
      <p className="text-white/80">{description}</p>
    </Card>
  );
}

function StatCard({ number, label }: { number: string | number; label: string }) {
  return (
    <div className="bg-white/10 backdrop-blur border border-yellow-400/30 rounded-lg p-6">
      <div className="text-3xl font-bold text-yellow-400 mb-2">{number}</div>
      <div className="text-white/80">{label}</div>
    </div>
  );
}

function ActionCard({
  icon,
  title,
  description,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}) {
  return (
    <Card
      className="bg-white/10 backdrop-blur border-yellow-400/30 p-6 hover:bg-white/20 transition cursor-pointer"
      onClick={onClick}
    >
      <div className="text-yellow-400 mb-4">{icon}</div>
      <h3 className="text-lg font-bold text-yellow-400 mb-2">{title}</h3>
      <p className="text-white/80">{description}</p>
    </Card>
  );
}
