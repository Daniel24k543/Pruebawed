import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-pink-800 to-purple-900">
        <div className="text-white">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-purple-900">
      {/* Navigation */}
      <nav className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <span className="text-3xl">❤️</span>
          <span className="text-2xl font-bold text-white">DuoLove</span>
        </div>
        <div className="flex items-center gap-6">
          <a href="#features" className="text-white hover:text-yellow-400 transition">
            Características
          </a>
          <a href="#testimonios" className="text-white hover:text-yellow-400 transition">
            Testimonios
          </a>
          <a href="#galeria" className="text-white hover:text-yellow-400 transition">
            Galería
          </a>
          {isAuthenticated ? (
            <Button
              onClick={() => logout()}
              className="bg-yellow-400 text-purple-900 hover:bg-yellow-300"
            >
              Cerrar Sesión
            </Button>
          ) : (
            <Button
              onClick={() => (window.location.href = getLoginUrl())}
              className="bg-yellow-400 text-purple-900 hover:bg-yellow-300"
            >
              Descargar App
            </Button>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Conecta con<br />
            tu pareja<br />
            esta <span className="text-yellow-400">Navidad</span>
          </h1>
          <p className="text-lg text-white/90 mb-8">
            DuoLove es la aplicación perfecta para fortalecer tu relación durante las fiestas navideñas. Comparte momentos especiales, crea recuerdos únicos y mantén viva la magia del amor.
          </p>
          <div className="flex gap-4 mb-8">
            <Button className="bg-black text-white hover:bg-black/80 px-6 py-3">
              🍎 Descargar en App Store
            </Button>
            <Button className="bg-green-600 text-white hover:bg-green-700 px-6 py-3">
              ▶ Disponible en Google Play
            </Button>
          </div>
          <div className="flex gap-12">
            <div>
              <div className="text-4xl font-bold text-yellow-400">50K+</div>
              <div className="text-white/80">Parejas felices</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400">4.9</div>
              <div className="text-white/80">Calificación</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-yellow-400">100%</div>
              <div className="text-white/80">Privado y seguro</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="relative w-80 h-96 bg-gradient-to-br from-pink-400 to-purple-600 rounded-3xl shadow-2xl flex items-center justify-center">
            <div className="text-6xl">📱</div>
            <div className="absolute top-4 right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center text-3xl shadow-lg">
              ❤️
            </div>
            <div className="absolute bottom-4 left-4 w-12 h-12 bg-red-500 rounded-full flex items-center justify-center text-xl shadow-lg">
              🏠
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-black/20 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Funciones que fortalecen el amor
          </h2>
          <p className="text-center text-white/80 mb-12 max-w-2xl mx-auto">
            Descubre todas las herramientas que DuoLove tiene para hacer de tu relación algo extraordinario durante esta temporada navideña y todo el año.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureBox title="Pizarra Compartida" description="Dibujen juntos en tiempo real y creen arte romántico que perdure para siempre. Expresen su amor a través del arte." />
            <FeatureBox title="Salas Privadas" description="Espacios exclusivos solo para ustedes dos. Compartan momentos íntimos sin preocupaciones de privacidad." />
            <FeatureBox title="Diario de Pareja" description="Registren sus emociones y momentos especiales día a día. Construyan una hermosa historia de amor juntos." />
            <FeatureBox title="Calendario de Aniversario" description="Nunca olviden fechas importantes. Recordatorios automáticos para mantener viva la magia de su relación." />
            <FeatureBox title="Personalización Navideña" description="Temas visuales especiales: Navidad, Invierno, Romántico y Dorado. Adapten la app a cada momento especial." />
            <FeatureBox title="Seguridad Total" description="Login seguro y protección de datos de nivel bancario. Su amor está protegido con la mejor tecnología." />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center">
        <div className="text-4xl mb-4">🎄 ❄️ ⭐</div>
        <h2 className="text-4xl font-bold text-white mb-4">
          ¿Listos para vivir una Navidad inolvidable?
        </h2>
        <p className="text-white/80 mb-8 max-w-2xl mx-auto">
          Únanse a miles de parejas que ya están creando recuerdos mágicos con DuoLove
        </p>
        <Button className="bg-yellow-400 text-purple-900 hover:bg-yellow-300 px-8 py-3 text-lg font-bold">
          Comenzar ahora gratis
        </Button>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className="bg-black/20 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Parejas que ya viven el amor con DuoLove
          </h2>
          <p className="text-center text-white/80 mb-12">
            Descubre cómo miles de parejas han fortalecido su relación y creado recuerdos inolvidables durante las fiestas navideñas con nuestra aplicación.
          </p>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <div className="text-2xl mb-4">🎄 ❄️</div>
              <blockquote className="text-xl text-white italic mb-4">
                "DuoLove ha transformado nuestra relación. La pizarra compartida nos permite expresar nuestro amor de formas que nunca imaginamos. ¡Es perfecta para esta Navidad!"
              </blockquote>
              <div className="font-bold text-white mb-2">María y Carlos</div>
              <div className="text-white/80 mb-6">Madrid, España • 3 años juntos</div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <StatBox number="50K+" label="Parejas registradas" />
              <StatBox number="1M+" label="Momentos compartidos" />
              <StatBox number="4.9" label="Calificación promedio" />
              <StatBox number="99%" label="Parejas satisfechas" />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeria" className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-white text-center mb-4">
            Explora la magia de DuoLove
          </h2>
          <p className="text-center text-white/80 mb-12">
            Descubre cada función de nuestra aplicación a través de estas capturas de pantalla. Cada detalle está diseñado para fortalecer el amor entre ustedes.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <GalleryItem title="Pizarra Compartida" subtitle="Dibujen juntos en tiempo real" />
            <GalleryItem title="Diario de Pareja" subtitle="Registren sus momentos especiales" />
            <GalleryItem title="Calendario de Aniversario" subtitle="Nunca olviden fechas importantes" />
            <GalleryItem title="Salas Privadas" subtitle="Espacios exclusivos para ustedes" />
            <GalleryItem title="Temas Navideños" subtitle="Personalización festiva" />
            <GalleryItem title="Perfil de Pareja" subtitle="Su historia de amor" />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-black/20 py-16 text-center">
        <div className="text-3xl mb-4">🎁 🎄 ⭐ ❄️</div>
        <h2 className="text-4xl font-bold text-white mb-4">
          ¿Listos para comenzar su historia de amor navideña?
        </h2>
        <p className="text-white/80 mb-8">
          Descarga DuoLove ahora y crea recuerdos mágicos que durarán para siempre
        </p>
        <div className="flex justify-center gap-4">
          <Button className="bg-black text-white hover:bg-black/80 px-6 py-3">
            🍎 Descargar en App Store
          </Button>
          <Button className="bg-green-600 text-white hover:bg-green-700 px-6 py-3">
            ▶ Disponible en Google Play
          </Button>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <div className="text-2xl mb-4">🎄 ❄️ 🎁 ⭐ 💝</div>
          <h2 className="text-4xl font-bold text-white mb-4">
            Mantente al día con las novedades navideñas
          </h2>
          <p className="text-white/80 mb-8">
            Sé el primero en conocer las nuevas funciones navideñas, consejos para parejas y ofertas especiales de DuoLove durante esta temporada festiva.
          </p>
          <div className="space-y-4 mb-8">
            <input
              type="text"
              placeholder="Tu nombre"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50"
            />
            <input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50"
            />
            <Button className="w-full bg-yellow-400 text-purple-900 hover:bg-yellow-300 py-3 font-bold">
              Suscribirse al newsletter navideño
            </Button>
          </div>
          <p className="text-white/60 text-sm mb-4">Sin spam, prometido</p>
          <div className="flex justify-center gap-8 text-white/80">
            <div>✨ Ofertas exclusivas</div>
            <div>💡 Consejos para parejas</div>
          </div>
          <p className="text-white/60 text-sm mt-8">
            Únete a más de <strong>25,000 parejas</strong> que ya reciben nuestro newsletter
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">❤️</span>
                <span className="font-bold text-white">DuoLove</span>
              </div>
              <p className="text-white/60 text-sm">
                La aplicación perfecta para parejas que quieren fortalecer su amor y crear recuerdos inolvidables durante la Navidad y todo el año.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Producto</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#" className="hover:text-white transition">Características</a></li>
                <li><a href="#" className="hover:text-white transition">Precios</a></li>
                <li><a href="#" className="hover:text-white transition">Actualizaciones</a></li>
                <li><a href="#" className="hover:text-white transition">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Soporte</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#" className="hover:text-white transition">Centro de ayuda</a></li>
                <li><a href="#" className="hover:text-white transition">Contacto</a></li>
                <li><a href="#" className="hover:text-white transition">Reportar problema</a></li>
                <li><a href="#" className="hover:text-white transition">Estado del servicio</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-white mb-4">Legal</h3>
              <ul className="space-y-2 text-white/60 text-sm">
                <li><a href="#" className="hover:text-white transition">Política de privacidad</a></li>
                <li><a href="#" className="hover:text-white transition">Términos de servicio</a></li>
                <li><a href="#" className="hover:text-white transition">Cookies</a></li>
                <li><a href="#" className="hover:text-white transition">Licencias</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 pt-8 text-center text-white/60 text-sm">
            <p className="mb-2">© 2025 DuoLove. Todos los derechos reservados.</p>
            <p>Hecho con ❤️ para parejas enamoradas | Powered by Readdy</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureBox({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-6 hover:bg-white/20 transition">
      <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
      <p className="text-white/80">{description}</p>
    </div>
  );
}

function StatBox({ number, label }: { number: string; label: string }) {
  return (
    <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-4 text-center">
      <div className="text-3xl font-bold text-yellow-400 mb-2">{number}</div>
      <div className="text-white/80 text-sm">{label}</div>
    </div>
  );
}

function GalleryItem({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="bg-white/10 backdrop-blur border border-white/20 rounded-lg p-6 text-center hover:bg-white/20 transition">
      <div className="text-4xl mb-4">📱</div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-white/80 text-sm">{subtitle}</p>
    </div>
  );
}
