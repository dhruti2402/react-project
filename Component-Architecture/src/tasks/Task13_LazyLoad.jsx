import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "../components/lazyLoad/Home";

const About = lazy(() => import("../components/lazyLoad/About"));
const Contact = lazy(() => import("../components/lazyLoad/Contact"));

const Task13_LazyLoad = () => {
  return (
    <BrowserRouter>

    {/* <div className="flex gap-3 mt-3 ml-3">
           <Link to = "/">
               <button>Home</button>
           </Link>

           <Link to = "/about">
               <button>About</button>
           </Link>

           <Link to = "/contact">
               <button>Contact</button>
           </Link>
    </div> */}

      <Suspense fallback={<h2>Loading page...</h2>}>
      
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

      </Suspense>
    </BrowserRouter>
  );
}

export default Task13_LazyLoad;