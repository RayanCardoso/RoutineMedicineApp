import styled from "styled-components/native";
import { StyledTextInputProps } from ".";

export const StyledTextInput = styled.TextInput<StyledTextInputProps>(({ hasError, theme }) => ({
  minWidth: 300,
  height: 50,
  paddingHorizontal: 12,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: hasError ? 'red' : "#ccc",
  backgroundColor: '#fff',
  color: '#000',
  fontSize: 16,
}));

