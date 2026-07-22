import { useState } from "react";
import "./App.css";
import { Home, About, Blog, Projects } from "./Components";
import Layout from "./Layout";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

function App() {
  const [dark, setDark] = useState(false);
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout dark={dark} setDark={setDark} />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/projects" element={<Projects />} />
      </Route>
    )
  );

  return (
    <>
     <div className="app-container">
     <RouterProvider router={router} />
     </div>
    </>
  );
}

export default App;
