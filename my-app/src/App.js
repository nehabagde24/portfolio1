import React from "react";
import "./App.css";
import Navbar from "./component/Navbar";
import Main from "./component/Main";

import Skill from "./component/Skill";
import Education from "./component/Education";
import Contact from "./component/Contact";
import Footer from "./component/Footer";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Main />
      <Skill />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;