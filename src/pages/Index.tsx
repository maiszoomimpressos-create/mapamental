import { MadeWithDyad } from "@/components/made-with-dyad";
import MindMap from "@/components/mind-map";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-4">Mapa Mental</h1>
        <MindMap />
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;