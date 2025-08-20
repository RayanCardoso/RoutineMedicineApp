import React from "react";
import { StyledTextInput } from "./styles";
import { TextInputProps } from "react-native";

export interface StyledTextInputProps extends TextInputProps {
  hasError?: boolean;
}

export const Input: React.FC<StyledTextInputProps> = ({ hasError, ...props }) => {
  return (
    <StyledTextInput hasError={hasError} {...props} />
  );
};
