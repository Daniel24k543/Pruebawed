import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function TermsOfService() {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur shadow-lg" : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <button onClick={() => setLocation("/")} className="flex items-center gap-3 hover:opacity-80 transition">
            <img src="/icon-heart.png" alt="DuoLove" className="w-8 h-8" />
            <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
              DuoLove
            </span>
          </button>
          <Button
            onClick={() => setLocation("/")}
            variant="outline"
            className="border-indigo-600 text-indigo-600 hover:bg-indigo-50"
          >
            Volver
          </Button>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-24 pt-32">
        <div className="bg-white rounded-2xl shadow-xl p-12 space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl font-bold text-gray-900">Términos y Condiciones</h1>
            <p className="text-gray-600 text-lg">Última actualización: Noviembre 2025</p>
          </div>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">1. Aceptación de Términos</h2>
              <p>
                Al acceder y utilizar DuoLove, aceptas estar vinculado por estos Términos y Condiciones. Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestro servicio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">2. Descripción del Servicio</h2>
              <p>
                DuoLove es una aplicación móvil diseñada para parejas que desean fortalecer su relación mediante herramientas de comunicación, compartición de momentos y creación de recuerdos. Nuestro servicio incluye pizarras compartidas, diarios de pareja, calendarios de aniversarios, salas privadas y otras características.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">3. Elegibilidad</h2>
              <p>
                Debes tener al menos 18 años de edad para utilizar DuoLove. Al registrarte, garantizas que toda la información proporcionada es precisa, actual y completa. Eres responsable de mantener la confidencialidad de tu contraseña y cuenta.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">4. Derechos de Propiedad Intelectual</h2>
              <p>
                Todo el contenido de DuoLove, incluyendo texto, gráficos, logos, imágenes y software, es propiedad de DuoLove o de sus proveedores de contenido y está protegido por leyes internacionales de derechos de autor. No puedes reproducir, distribuir o transmitir ningún contenido sin nuestro consentimiento previo por escrito.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">5. Conducta del Usuario</h2>
              <p>
                Al utilizar DuoLove, aceptas no:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Utilizar la aplicación para actividades ilegales o no autorizadas</li>
                <li>Acosar, amenazar, difamar o abusar de otros usuarios</li>
                <li>Compartir contenido sexual, violento o discriminatorio</li>
                <li>Intentar acceder a sistemas o redes sin autorización</li>
                <li>Usar bots, scripts o herramientas de automatización no autorizadas</li>
                <li>Violar los derechos de propiedad intelectual de terceros</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">6. Limitación de Responsabilidad</h2>
              <p>
                DuoLove se proporciona "tal cual" sin garantías de ningún tipo. No somos responsables por daños indirectos, incidentales, especiales o consecuentes que resulten del uso o la imposibilidad de usar nuestro servicio. Nuestra responsabilidad total no excederá el monto que pagaste por el servicio en los últimos 12 meses.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">7. Modificaciones del Servicio</h2>
              <p>
                Nos reservamos el derecho de modificar, suspender o discontinuar DuoLove en cualquier momento, con o sin previo aviso. No seremos responsables por ninguna modificación, suspensión o discontinuación del servicio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">8. Terminación de Cuenta</h2>
              <p>
                Podemos terminar tu cuenta en cualquier momento si violamos estos Términos y Condiciones. Puedes solicitar la eliminación de tu cuenta en cualquier momento contactando a nuestro equipo de soporte.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">9. Ley Aplicable</h2>
              <p>
                Estos Términos y Condiciones se rigen por las leyes de España y están sujetos a la jurisdicción exclusiva de los tribunales españoles.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">10. Contacto</h2>
              <p>
                Si tienes preguntas sobre estos Términos y Condiciones, contáctanos en:
              </p>
              <div className="bg-indigo-50 p-4 rounded-lg space-y-2">
                <p><strong>Email:</strong> legal@duolove.app</p>
                <p><strong>Dirección:</strong> Madrid, España</p>
                <p><strong>Teléfono:</strong> +34 XXX XXX XXX</p>
              </div>
            </section>
          </div>

          <div className="border-t pt-8">
            <p className="text-sm text-gray-600">
              © 2025 DuoLove. Todos los derechos reservados. Estos Términos y Condiciones pueden cambiar en cualquier momento sin previo aviso.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
