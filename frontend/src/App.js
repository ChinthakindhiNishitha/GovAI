import React from "react";
import Chatbot from "./components/Chatbot";
import SchemesPage from "./pages/SchemesPage";

function App() {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>
        Govt Schemes AI Dashboard
      </h2>

      <SchemesPage />
      <Chatbot />
    </div>
  );
}

export default App;