import { BrowserRouter, Routes, Route } from "react-router";
import Subjects from "./pages/Subjects";
import SmartAssistant from "./pages/SmartAssistant";
import Challenges from "./pages/Challenges";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/react/subjects" element={<Subjects />} />
        <Route path="/react/smart-assistant" element={<SmartAssistant />} />
        <Route path="/react/challenges" element={<Challenges />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
