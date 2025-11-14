import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    id: 1,
    category: "General",
    question: "¿Qué es DuoLove?",
    answer: "DuoLove es una aplicación diseñada para parejas que desean fortalecer su relación mediante herramientas de comunicación, compartición de momentos y creación de recuerdos. Incluye pizarras compartidas, diarios de pareja, calendarios de aniversarios y salas privadas."
  },
  {
    id: 2,
    category: "General",
    question: "¿Es DuoLove gratuita?",
    answer: "DuoLove ofrece una versión gratuita con características básicas. También disponemos de planes premium con características avanzadas y almacenamiento ilimitado."
  },
  {
    id: 3,
    category: "Cuenta",
    question: "¿Cómo creo una cuenta?",
    answer: "Puedes crear una cuenta descargando la aplicación desde Play Store o App Store, ingresando tu correo electrónico y creando una contraseña segura. Luego, invita a tu pareja usando un código de invitación único."
  },
  {
    id: 4,
    category: "Cuenta",
    question: "¿Cómo invito a mi pareja?",
    answer: "Una vez que crees tu cuenta, ve a la sección 'Invitar Pareja' y comparte el código de invitación con tu pareja. Ella puede usar ese código para unirse a tu cuenta y comenzar a usar DuoLove juntos."
  },
  {
    id: 5,
    category: "Seguridad",
    question: "¿Es segura mi información en DuoLove?",
    answer: "Sí, utilizamos encriptación SSL/TLS de nivel bancario para proteger toda tu información. Tus datos están almacenados en servidores seguros y solo tú y tu pareja pueden acceder a ellos."
  },
  {
    id: 6,
    category: "Seguridad",
    question: "¿Puedo cambiar mi contraseña?",
    answer: "Sí, puedes cambiar tu contraseña en cualquier momento desde la configuración de tu cuenta. Te recomendamos usar una contraseña fuerte que incluya letras, números y caracteres especiales."
  },
  {
    id: 7,
    category: "Características",
    question: "¿Cómo funciona la pizarra compartida?",
    answer: "La pizarra compartida te permite dibujar en tiempo real con tu pareja. Ambos pueden ver los cambios instantáneamente, perfecto para expresar creatividad y amor juntos."
  },
  {
    id: 8,
    category: "Características",
    question: "¿Qué es el diario de pareja?",
    answer: "El diario de pareja es un lugar privado donde puedes registrar momentos especiales, emociones y recuerdos con tu pareja. Ambos pueden escribir y leer las entradas para mantener viva la historia de su amor."
  },
  {
    id: 9,
    category: "Características",
    question: "¿Cómo funciona el calendario de aniversarios?",
    answer: "Puedes agregar fechas importantes como aniversarios, cumpleaños y eventos especiales. DuoLove te enviará recordatorios automáticos para que nunca olvides estas fechas significativas."
  },
  {
    id: 10,
    category: "Soporte",
    question: "¿Cómo contacto con soporte?",
    answer: "Puedes contactar con nuestro equipo de soporte a través del chat de ayuda en la aplicación, enviando un correo a support@duolove.app o visitando nuestra página de soporte."
  },
  {
    id: 11,
    category: "Soporte",
    question: "¿Cómo elimino mi cuenta?",
    answer: "Puedes eliminar tu cuenta en la configuración de tu perfil. Ten en cuenta que esto eliminará todos tus datos permanentemente. Descarga tus datos primero si deseas guardarlos."
  },
  {
    id: 12,
    category: "Privacidad",
    question: "¿Quién puede ver mi contenido?",
    answer: "Solo tú y tu pareja pueden ver el contenido que crean en DuoLove. Nadie más, ni siquiera nuestro equipo, puede acceder a tus datos privados sin tu consentimiento."
  }
];

export default function FAQ() {
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [, setLocation] = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const categories = ["General", "Cuenta", "Características", "Seguridad", "Privacidad", "Soporte"];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-bold text-gray-900">Preguntas Frecuentes</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Encuentra respuestas a las preguntas más comunes sobre DuoLove
            </p>
          </div>

          {/* Search */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <input
              type="text"
              placeholder="Busca una pregunta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-6 py-4 rounded-lg border-2 border-gray-200 focus:border-indigo-600 focus:outline-none text-gray-900 placeholder-gray-500 transition"
            />
          </div>

          {/* Categories */}
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === null
                  ? "bg-indigo-600 text-white"
                  : "bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-600"
              }`}
            >
              Todas
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  selectedCategory === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-gray-700 border-2 border-gray-200 hover:border-indigo-600"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQs */}
          <div className="space-y-4">
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map(faq => (
                <div
                  key={faq.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                >
                  <button
                    onClick={() => setExpandedId(expandedId === faq.id ? null : faq.id)}
                    className="w-full p-6 flex justify-between items-center hover:bg-gray-50 transition"
                  >
                    <div className="text-left space-y-2">
                      <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                        {faq.category}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900">{faq.question}</h3>
                    </div>
                    <ChevronDown
                      className={`w-6 h-6 text-indigo-600 transition-transform ${
                        expandedId === faq.id ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedId === faq.id && (
                    <div className="px-6 pb-6 border-t border-gray-200 bg-gray-50">
                      <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-600 text-lg">
                  No encontramos preguntas que coincidan con tu búsqueda. Intenta con otros términos.
                </p>
              </div>
            )}
          </div>

          {/* Contact Section */}
          <div className="bg-gradient-to-r from-indigo-600 to-pink-600 rounded-2xl p-12 text-white text-center space-y-4">
            <h2 className="text-3xl font-bold">¿No encontraste lo que buscas?</h2>
            <p className="text-lg opacity-90">
              Contáctanos a través del chat de ayuda o envía un correo a support@duolove.app
            </p>
            <Button className="bg-white text-indigo-600 hover:bg-gray-100 font-bold px-8 py-3">
              Contactar Soporte
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
