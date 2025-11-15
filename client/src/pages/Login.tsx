import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, Eye, EyeOff, Mail, Lock, User } from "lucide-react";

type AuthMode = "login" | "register" | null;

export default function Login() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>(null);
  const [registerData, setRegisterData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/");
    }, 1500);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert("Las contraseñas no coinciden");
      return;
    }
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setAuthMode(null);
      alert("Registro exitoso! Ahora puedes iniciar sesión");
    }, 1500);
  };

  const handleGoogleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLocation("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col px-6 py-8">
      <div className="mb-8">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-100">
            <ArrowLeft className="h-6 w-6 text-gray-800" />
          </Button>
        </Link>
      </div>

      <div className="mb-8 space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Bienvenido</h1>
        <p className="text-gray-500">
          Únete a <span className="text-pink-600 font-medium">DuoLove</span> y fortalece tu relación
        </p>
      </div>

      <div className="space-y-4">
        <Button 
          onClick={() => setAuthMode("login")}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white h-14 rounded-xl text-lg font-medium shadow-lg shadow-pink-200"
        >
          Iniciar Sesión
        </Button>

        <Button 
          onClick={() => setAuthMode("register")}
          variant="outline"
          className="w-full border-2 border-pink-600 text-pink-600 hover:bg-pink-50 h-14 rounded-xl text-lg font-medium"
        >
          Registrarse
        </Button>
      </div>

      <div className="mt-8 mb-6 relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-4 text-gray-400 font-medium">o continuar con</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50" onClick={handleGoogleAuth}>
          <svg className="h-5 w-5" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
        </Button>
        <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50">
          <svg className="h-6 w-6 text-black" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.93-.74 1.4.21 2.46.96 3.22 2.26-3.29 1.74-2.68 6.42.58 7.88-.66 1.36-1.38 2.66-2.81 2.83zm-3.36-14.8c1.98-2.22 1.63-4.35 1.59-4.48-1.72.1-4 1.31-5.17 3.26-1.28 1.96-1.02 3.96-1.02 3.96 1.87.15 3.62-1.31 4.6-2.74z" />
          </svg>
        </Button>
        <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50">
          <svg className="h-6 w-6 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        </Button>
      </div>

      <Dialog open={authMode === "login"} onOpenChange={(open) => !open && setAuthMode(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Iniciar Sesión</DialogTitle>
            <DialogDescription>Ingresa tus credenciales para acceder a tu cuenta</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <Button type="button" variant="outline" className="w-full h-12 rounded-xl border-gray-200 hover:bg-gray-50" onClick={handleGoogleAuth}>
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continuar con Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-400">o</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-email" className="text-gray-700 font-medium">Correo electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="login-email" type="email" placeholder="ejemplo@correo.com" className="pl-10 bg-gray-50 border-gray-200 focus:border-pink-500 focus:ring-pink-500 h-12 rounded-xl" required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="login-password" className="text-gray-700 font-medium">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="login-password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-10 pr-10 bg-gray-50 border-gray-200 focus:border-pink-500 focus:ring-pink-500 h-12 rounded-xl" required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox id="remember" className="border-gray-300 text-pink-600 focus:ring-pink-500 rounded" />
                <label htmlFor="remember" className="text-sm text-gray-600">Recordarme</label>
              </div>
              <a href="#" className="text-sm font-medium text-pink-600 hover:text-pink-500">¿Olvidó su contraseña?</a>
            </div>

            <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white h-12 rounded-xl font-medium" disabled={isLoading}>
              {isLoading ? "Ingresando..." : "Ingresar"}
            </Button>

            <p className="text-center text-sm text-gray-600">
              ¿No tienes cuenta? <button type="button" onClick={() => setAuthMode("register")} className="text-pink-600 font-bold hover:underline">Regístrate</button>
            </p>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={authMode === "register"} onOpenChange={(open) => !open && setAuthMode(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-gray-900">Crear Cuenta</DialogTitle>
            <DialogDescription>Completa tus datos para comenzar a fortalecer tu relación</DialogDescription>
          </DialogHeader>

          <form onSubmit={handleRegisterSubmit} className="space-y-4 mt-4">
            <Button type="button" variant="outline" className="w-full h-12 rounded-xl border-gray-200 hover:bg-gray-50" onClick={handleGoogleAuth}>
              <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Registrarse con Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-gray-400">o</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-name" className="text-gray-700 font-medium">Nombre completo</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="register-name" type="text" placeholder="Tu nombre" className="pl-10 bg-gray-50 border-gray-200 focus:border-pink-500 focus:ring-pink-500 h-12 rounded-xl" value={registerData.name} onChange={(e) => setRegisterData({...registerData, name: e.target.value})} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-email" className="text-gray-700 font-medium">Correo electrónico</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="register-email" type="email" placeholder="ejemplo@correo.com" className="pl-10 bg-gray-50 border-gray-200 focus:border-pink-500 focus:ring-pink-500 h-12 rounded-xl" value={registerData.email} onChange={(e) => setRegisterData({...registerData, email: e.target.value})} required />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="register-password" className="text-gray-700 font-medium">Contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="register-password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-10 pr-10 bg-gray-50 border-gray-200 focus:border-pink-500 focus:ring-pink-500 h-12 rounded-xl" value={registerData.password} onChange={(e) => setRegisterData({...registerData, password: e.target.value})} required />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="text-gray-700 font-medium">Confirmar contraseña</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input id="confirm-password" type={showPassword ? "text" : "password"} placeholder="••••••••" className="pl-10 bg-gray-50 border-gray-200 focus:border-pink-500 focus:ring-pink-500 h-12 rounded-xl" value={registerData.confirmPassword} onChange={(e) => setRegisterData({...registerData, confirmPassword: e.target.value})} required />
              </div>
            </div>

            <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white h-12 rounded-xl font-medium" disabled={isLoading}>
              {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
            </Button>

            <p className="text-center text-sm text-gray-600">
              ¿Ya tienes cuenta? <button type="button" onClick={() => setAuthMode("login")} className="text-pink-600 font-bold hover:underline">Inicia sesión</button>
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
