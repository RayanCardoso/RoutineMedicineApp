import React, { ReactNode } from "react";
import { TextInputProps } from "react-native";
import { StyledText } from "./styles";

// Definindo props do Label
interface LabelProps {
  children: ReactNode;
  [key: string]: any; // ou TextProps se for Text
}

export const Label: React.FC<LabelProps> = ({ children, ...props }) => {
  return <StyledText {...props}>{children}</StyledText>;
};
