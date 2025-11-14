import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { Eye, EyeOff } from "lucide-react";
import { getLoginUrl } from "@/const";

export default function Login() {
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    // Simulate login
    setTimeout(() => {
      if (email && password) {
        // In a real app, this would authenticate with your backend
        window.location.href = getLoginUrl();
      } else {
        setError("Por favor completa todos los campos");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-12">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center justify-center gap-3 mx-auto mb-8 hover:opacity-80 transition"
          >
            <img src="/icon-heart.png" alt="DuoLove" className="w-12 h-12" />
            <span className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-pink-600 bg-clip-text text-transparent">
              DuoLove
            </span>
          </button>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bienvenido de Vuelta</h1>
          <p className="text-gray-600">Inicia sesión para continuar con tu pareja</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-900">Correo Electrónico</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@email.com"
                className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-indigo-600 focus:outline-none text-gray-900 placeholder-gray-500 transition"
                disabled={isLoading}
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-900">Contraseña</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-indigo-600 focus:outline-none text-gray-900 placeholder-gray-500 transition"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 transition"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                <span className="text-gray-600">Recuérdame</span>
              </label>
              <button
                type="button"
                onClick={() => setLocation("/")}
                className="text-indigo-600 hover:text-indigo-700 font-medium transition"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-600 to-pink-600 text-white hover:shadow-lg py-3 text-lg font-semibold transition-all disabled:opacity-50"
            >
              {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">O continúa con</span>
            </div>
          </div>

          {/* OAuth Button */}
          <Button
            type="button"
            onClick={() => (window.location.href = getLoginUrl())}
            className="w-full border-2 border-indigo-600 text-indigo-600 bg-white hover:bg-indigo-50 py-3 text-lg font-semibold transition-all"
          >
            Manus OAuth
          </Button>
        </div>

        {/* Sign Up Link */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            ¿No tienes cuenta?{" "}
            <button
              onClick={() => setLocation("/")}
              className="text-indigo-600 hover:text-indigo-700 font-bold transition"
            >
              Regístrate aquí
            </button>
          </p>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 space-y-2 text-sm text-gray-600">
          <div className="flex justify-center gap-4">
            <button onClick={() => setLocation("/privacy")} className="hover:text-indigo-600 transition">
              Privacidad
            </button>
            <span>•</span>
            <button onClick={() => setLocation("/terms")} className="hover:text-indigo-600 transition">
              Términos
            </button>
            <span>•</span>
            <button onClick={() => setLocation("/faq")} className="hover:text-indigo-600 transition">
              FAQ
            </button>
          </div>
          <p>© 2025 DuoLove. Todos los derechos reservados.</p>
        </div>
      </div>
    </div>
  );
}
