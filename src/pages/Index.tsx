import Header from "@/components/Header";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header variant="guest" />
      <main className="pt-16">
        <div className="container mx-auto flex flex-col items-center justify-center text-center py-24 sm:py-32">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Organize suas ideias com <span className="text-blue-600">MindFlow</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Crie mapas mentais de forma intuitiva e colabore em tempo real. Transforme o caos em clareza.
          </p>
          <div className="mt-10">
            <Button size="lg" asChild>
              <Link to="/dashboard">Comece a criar gratuitamente</Link>
            </Button>
          </div>
        </div>
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default Index;