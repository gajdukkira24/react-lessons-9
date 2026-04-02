import styled from "styled-components";

export const Img = styled.img`
  width: 180px;            
  height: 180px;
  object-fit: cover;         
  border-radius: 30px;      
  margin: 10px;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s, border 0.3s;
  border: 6px solid transparent; 
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); 

  &:hover {
    transform: scale(1.1); 
    box-shadow: 0 10px 5px rgba(0, 0, 0, 0.2); 
    border: 2px solid #75975e;
  }
`;