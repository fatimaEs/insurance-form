import type { ReactElement } from "react";
import AgentRegistrationPage from "./pages/AgentRegisterationPage";
import { Toaster } from "./components/ui/sonner";

function App(): ReactElement {
  return (
    <>
      <Toaster />
      <div className="flex min-h-screen bg-gray">
        <div className="h-[200px] w-full bg-primary absolute top-0 rounded-b-4xl"></div>
        <AgentRegistrationPage />
      </div>
    </>
  );
}

export default App;

