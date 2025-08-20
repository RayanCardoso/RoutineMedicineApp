import fontSize from "src/theme/fontSizes";
import styled from "styled-components/native";
import { DefaultTheme } from "styled-components/native";

interface Props {
  theme: DefaultTheme; // indica que vamos usar o tema
}

export const StyledText = styled.Text<Props>(({ theme }) => ({
  color: theme.colors.text,
  fontSize: theme.fontSizes.md
}));
