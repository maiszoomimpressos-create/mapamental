import Header from "@/components/Header";
import { MadeWithDyad } from "@/components/made-with-dyad";
import MindMap from "@/components/mind-map";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header variant="authenticated" />
      <main className="pt-16">
        <MindMap />
      </main>
      <MadeWithDyad />
    </div>
  );
};

export default Dashboard;