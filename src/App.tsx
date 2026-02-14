import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Choose from "./components/Choose";
import Selection from "./components/selection";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Choose />} />
        <Route path="/selection" element={<Selection />} />
      </Routes>
    </Router>
  );
};

export default App