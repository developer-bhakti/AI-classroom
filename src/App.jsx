import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";

import Dashboard from "./Pages/Dashboard";
import LessonGenerator from "./Pages/LessonGenerator";
import WorksheetGenerator from "./Pages/WorksheetGenerator";
import QuizGenerator from "./Pages/QuizGenerator";
import Settings from "./Pages/Settings";

function App() {
  return (
    <BrowserRouter>

      <div className="flex">

        <Sidebar />

        <div className="flex-1">
          <Navbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/lessons" element={<LessonGenerator />} />
            <Route path="/worksheets" element={<WorksheetGenerator />} />
            <Route path="/quizzes" element={<QuizGenerator />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>

        </div>

      </div>

    </BrowserRouter>
  );
}

export default App;