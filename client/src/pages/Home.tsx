import { useState } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Settings, Plus, X, Image, Pen, RotateCcw, Redo, Palette } from "lucide-react";

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [rooms, setRooms] = useState([
    { id: 1, name: "Pizarra 1", isLocked: true }
  ]);
  const [activeRoom, setActiveRoom] = useState(1);
  const [brushSize, setBrushSize] = useState(4);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-gray-600">Cargando...</div>
      </div>
    );
  }

  const createNewRoom = () => {
    const newId = rooms.length + 1;
    setRooms([...rooms, { id: newId, name: `Pizarra ${newId}`, isLocked: false }]);
    setActiveRoom(newId);
  };

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">❤️</span>
          <h1 className="text-xl font-bold text-gray-800">DuoLove</h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">
            {user?.name || "Usuario"}
          </span>
          <Button onClick={() => logout()} size="sm" variant="outline">
            Cerrar Sesión
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-50 border-r border-gray-200 p-4 flex flex-col">
          {/* Message */}
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-sm text-red-700 font-medium">
              Por favor crea o únete a una sala para poder usar la pizarra.
            </p>
          </div>

          {/* Create Room Button */}
          <Button 
            onClick={createNewRoom}
            className="w-full bg-red-500 hover:bg-red-600 text-white mb-4 flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Crear sala
          </Button>

          {/* Room List */}
          <div className="flex-1 space-y-2 overflow-y-auto">
            {rooms.map((room) => (
              <button
                key={room.id}
                onClick={() => setActiveRoom(room.id)}
                className={`w-full text-left px-4 py-3 rounded-lg flex items-center justify-between transition ${
                  activeRoom === room.id
                    ? 'bg-red-100 border-2 border-red-500 text-red-700'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="font-medium">{room.name}</span>
                {room.isLocked && <span className="text-xs">🔒</span>}
              </button>
            ))}
          </div>

          {/* Settings Button */}
          <Button variant="ghost" className="w-full mt-4 justify-start gap-2">
            <Settings className="w-4 h-4" />
            Configuración
          </Button>
        </aside>

        {/* Canvas Area */}
        <main className="flex-1 flex flex-col bg-gray-100">
          {/* Toolbar */}
          <div className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="p-2">
                <X className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Image className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 bg-blue-100">
                <Pen className="w-5 h-5 text-blue-600" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <RotateCcw className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 text-gray-300">
                <Redo className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2">
                <Palette className="w-5 h-5" />
              </Button>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600">Grosor: {brushSize}</span>
              <input
                type="range"
                min="1"
                max="20"
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-32 accent-red-500"
              />
            </div>
          </div>

          {/* Canvas */}
          <div className="flex-1 p-8 flex items-center justify-center">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-5xl h-full max-h-[calc(100vh-250px)] relative overflow-hidden">
              {/* Canvas Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                <div className="text-center">
                  <Pen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                  <p className="text-lg font-medium mb-2">Canvas de dibujo</p>
                  <p className="text-sm">Haz clic en el lápiz y comienza a dibujar</p>
                </div>
              </div>
            </div>
          </div>

          {/* Mini Pizarra Flotante */}
          <div className="absolute bottom-6 right-6">
            <div className="bg-purple-100 border-2 border-purple-300 rounded-lg p-3 w-48">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-purple-700">Mini pizarra</span>
                <button className="text-purple-600 hover:text-purple-800">
                  <Settings className="w-3 h-3" />
                </button>
              </div>
              <div className="bg-white rounded h-24 flex items-center justify-center text-gray-400 text-xs">
                Vista previa
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
