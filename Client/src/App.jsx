import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home";
import Categories from "./Components/Categories/Categories";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categories" element={<Categories />} />
      </Routes>
    </>
  );
}

export default App;
