import { Img } from "./Sticker.styles";

function Sticker({ img, label, onClick }) {
  return <Img src={img} alt={label} onClick={() => onClick(label)} />;
}

export default Sticker;