import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function PrivacyPolicy() {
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
            <h1 className="text-5xl font-bold text-gray-900">Política de Privacidad</h1>
            <p className="text-gray-600 text-lg">Última actualización: Noviembre 2025</p>
          </div>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">1. Introducción</h2>
              <p>
                En DuoLove, respetamos tu privacidad y nos comprometemos a proteger tus datos personales. Esta Política de Privacidad explica cómo recopilamos, usamos, divulgamos y salvaguardamos tu información cuando utilizas nuestra aplicación.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">2. Información que Recopilamos</h2>
              <p>
                Recopilamos información que nos proporcionas directamente, incluyendo:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Nombre, correo electrónico y número de teléfono</li>
                <li>Información de perfil y foto de perfil</li>
                <li>Contenido que creas (dibujos, diario, mensajes)</li>
                <li>Información de pago (procesada de forma segura)</li>
                <li>Datos de ubicación (si lo permites)</li>
                <li>Información del dispositivo (tipo, sistema operativo, identificadores únicos)</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">3. Cómo Usamos Tu Información</h2>
              <p>
                Utilizamos tu información para:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Proporcionar, mantener y mejorar nuestros servicios</li>
                <li>Procesar transacciones y enviar confirmaciones</li>
                <li>Enviar actualizaciones, notificaciones y comunicaciones de soporte</li>
                <li>Personalizar tu experiencia en la aplicación</li>
                <li>Detectar y prevenir fraude y actividades no autorizadas</li>
                <li>Cumplir con obligaciones legales y regulatorias</li>
                <li>Realizar análisis y mejoras de nuestros servicios</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">4. Compartir Tu Información</h2>
              <p>
                No vendemos, alquilamos ni compartimos tu información personal con terceros para fines de marketing. Sin embargo, podemos compartir información con:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Tu pareja (si estás en una pareja en DuoLove)</li>
                <li>Proveedores de servicios que nos ayudan a operar la aplicación</li>
                <li>Autoridades legales si es requerido por ley</li>
                <li>Socios de negocio con tu consentimiento explícito</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">5. Seguridad de Datos</h2>
              <p>
                Implementamos medidas de seguridad técnicas, administrativas y físicas para proteger tu información personal. Utilizamos encriptación SSL/TLS, contraseñas seguras y acceso restringido a datos sensibles. Sin embargo, ningún método de transmisión por Internet es 100% seguro.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">6. Retención de Datos</h2>
              <p>
                Retenemos tu información personal durante el tiempo que sea necesario para proporcionar nuestros servicios y cumplir con obligaciones legales. Puedes solicitar la eliminación de tu cuenta y datos en cualquier momento.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">7. Tus Derechos</h2>
              <p>
                Tienes derecho a:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Acceder a tu información personal</li>
                <li>Corregir información inexacta</li>
                <li>Solicitar la eliminación de tus datos</li>
                <li>Optar por no recibir comunicaciones de marketing</li>
                <li>Exportar tus datos en un formato legible</li>
                <li>Revocar tu consentimiento en cualquier momento</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">8. Cookies y Tecnologías de Seguimiento</h2>
              <p>
                Utilizamos cookies y tecnologías similares para mejorar tu experiencia, recordar tus preferencias y analizar el uso de la aplicación. Puedes controlar las cookies a través de la configuración de tu dispositivo.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">9. Cambios en Esta Política</h2>
              <p>
                Podemos actualizar esta Política de Privacidad periódicamente. Te notificaremos sobre cambios significativos enviándote un correo electrónico o publicando un aviso en la aplicación.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-bold text-gray-900">10. Contacto</h2>
              <p>
                Si tienes preguntas sobre esta Política de Privacidad o tus datos personales, contáctanos en:
              </p>
              <div className="bg-indigo-50 p-4 rounded-lg space-y-2">
                <p><strong>Email:</strong> privacy@duolove.app</p>
                <p><strong>Dirección:</strong> Madrid, España</p>
                <p><strong>Oficial de Protección de Datos:</strong> dpo@duolove.app</p>
              </div>
            </section>
          </div>

          <div className="border-t pt-8">
            <p className="text-sm text-gray-600">
              © 2025 DuoLove. Todos los derechos reservados. Cumplimos con GDPR, CCPA y otras regulaciones de privacidad internacionales.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
