import { useState } from "react";
import stickers from "./stickers.json";
import StickerList from "./StickerList";
import Choice from "./Choice";

function App() {
  const [selected, setSelected] = useState("");

  return (
    <>
      <StickerList stickers={stickers} onSelect={setSelected} />
      <Choice selected={selected} />
    </>
  );
}

export default App;