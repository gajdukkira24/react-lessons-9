// StickerList.jsx
import Sticker from "./Sticker";
import styled from "styled-components";

const List = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap; /* щоб картинки переносились на новий рядок */
`;

function StickerList({ stickers, onSelect }) {
  return (
    <List>
      {stickers.map((item, index) => (
        <Sticker
          key={index}
          img={item.img}
          label={item.label}
          onClick={onSelect}  // передаємо функцію для вибору стікера
        />
      ))}
    </List>
  );
}

export default StickerList;