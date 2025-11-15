import { useRef, useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Eraser, PenTool } from "lucide-react";
import { Link } from "wouter";

export default function Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Configurar el canvas al cargar
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
  }, []);

  const startDrawing = (e: any) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: any) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;

    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#ec4899"; // Color Rosa
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => setIsDrawing(false);
  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  return (
    <div className="min-h-screen bg-purple-50 p-4 flex flex-col items-center">
       <div className="w-full max-w-md mb-4 flex justify-between items-center">
        <Link href="/">
          <Button variant="ghost" size="sm"><ArrowLeft className="mr-2 h-4 w-4" /> Salir</Button>
        </Link>
        <h1 className="text-2xl font-bold text-purple-600">🎨 Pizarra</h1>
        <Button variant="ghost" size="sm" onClick={clearCanvas} className="text-red-500">
          <Eraser className="h-4 w-4" />
        </Button>
      </div>

      <Card className="w-full max-w-md h-[60vh] border-4 border-purple-200 rounded-xl shadow-xl overflow-hidden bg-white relative">
        <canvas
          ref={canvasRef}
          className="w-full h-full cursor-crosshair touch-none"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        <div className="absolute bottom-4 right-4 opacity-50 pointer-events-none">
            <PenTool className="h-6 w-6 text-purple-300" />
        </div>
      </Card>
      
      <p className="mt-4 text-sm text-gray-500 text-center">
        Dibuja con tu dedo o mouse. ¡Tu pareja lo verá!
      </p>
    </div>
  );
}