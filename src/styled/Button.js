import styled from "styled-components";

export const Button = styled.button`
  width: 220px;
  height: 44px;
  padding: 10px 8px;
  border: none;
  border-radius: 5px;
  background-color: #000000;
  color: white;
  font-size: 16px;
  cursor: pointer;
  transition: 0.3s background ease-in;

  &:hover {
    background-color: white;
    color: black;
    border: 1px solid;
    transition: 0.3s background ease-in;
  }
`;

export const OutlineButton = styled(Button)`
  background-color: white;
  color: black;
  border: 1px solid;
  &:hover {
    background-color: black;
    color: white;
    border: 1px solid;
    transition: 0.3s background ease-in;
  }
`;
