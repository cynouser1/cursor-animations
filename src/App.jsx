import { useState } from "react";
// import "./App.css";
import MouseTrail from "./components/MouseTrail";
import CustomCursor from "./components/CustomCursor";
import CursorParticles from "./components/CursorParticles";
import SpringLinesCanvas from "./components/SpringLinesCanvas";
import CustomMenu from "./pages/CustomMenu";

function App() {
  const animations = [
    // { id: 1, name: "Animation 1", content: "Animation 111" },
    { id: 1, name: "Animation 1", content: <MouseTrail /> },
    { id: 2, name: "Animation 2", content: <CustomCursor /> },
    { id: 3, name: "Animation 3", content: <CursorParticles /> },
    { id: 4, name: "Animation 4", content: <SpringLinesCanvas /> },
    // { id: 5, name: "Animation 5", content: "Animation 511" },
    // { id: 6, name: "Animation 6", content: "Animation 611" },
    // { id: 7, name: "Animation 7", content: "Animation 711" },
    // { id: 8, name: "Animation 8", content: "Animation 811" },
    // { id: 9, name: "Animation 9", content: "Animation 911" },
  ];
  const [selected, setSelected] = useState(animations[0]);
  console.log("animation", selected)

  return (
    <>
      <CustomMenu
        selected={selected}
        setSelected={setSelected}
        animations={animations}
      />
      {selected.content}
      {/* <MouseTrail /> */}
      {/* <CustomCursor /> */}
      {/* <CursorParticles /> */}
      {/* <SpringLinesCanvas /> */}
    </>
  );
}

export default App;
