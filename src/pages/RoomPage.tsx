import { useRoute } from "wouter";

export default function RoomPage() {
  const [, params] = useRoute("/quarto/:id");
  return (
    <div className="min-h-screen bg-background text-foreground p-8 max-w-4xl mx-auto">
      <h1 className="font-luxury text-3xl mb-4">Quarto {params?.id}</h1>
      <p className="text-muted-foreground">Em construcao...</p>
    </div>
  );
}
