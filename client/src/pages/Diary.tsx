import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Save } from "lucide-react";
import { Link } from "wouter";

export default function Diary() {
  const [entries, setEntries] = useState<{title: string, content: string}[]>([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const saveEntry = () => {
    if (!content) return;
    setEntries([{ title, content }, ...entries]);
    setTitle("");
    setContent("");
  };

  return (
    <div className="min-h-screen bg-pink-50 p-4 md:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Botón para volver */}
        <Link href="/">
          <Button variant="ghost" className="mb-4 text-pink-600">
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver al Inicio
          </Button>
        </Link>

        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold text-pink-600">📖 Diario de Amor</h1>
          <p className="text-gray-500">Escribe tus pensamientos y recuerdos aquí.</p>
        </div>

        {/* Formulario */}
        <Card className="border-pink-200 shadow-md">
          <CardHeader>
            <CardTitle>Nueva Entrada</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input 
              placeholder="Título del día..." 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              className="border-pink-100 focus:ring-pink-500"
            />
            <Textarea 
              placeholder="¿Cómo te sientes hoy?" 
              value={content} 
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[150px] border-pink-100 focus:ring-pink-500"
            />
            <Button onClick={saveEntry} className="w-full bg-pink-500 hover:bg-pink-600">
              <Save className="mr-2 h-4 w-4" /> Guardar Recuerdo
            </Button>
          </CardContent>
        </Card>

        {/* Lista de entradas */}
        <div className="grid gap-4">
          {entries.map((entry, i) => (
            <Card key={i} className="bg-white/90">
              <CardHeader>
                <CardTitle className="text-lg text-pink-700">{entry.title || "Sin título"}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 whitespace-pre-wrap">{entry.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}