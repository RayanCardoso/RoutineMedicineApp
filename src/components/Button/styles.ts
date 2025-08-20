import styled from "styled-components/native";

// Componente estilizado do botão
export const ButtonContainer = styled.TouchableOpacity<{ disabled?: boolean }>`
    background-color: ${({ theme, disabled }) =>
        disabled ? "#ccc" : theme.colors.primary};
    padding: 14px 20px;
    border-radius: 8px;
    align-items: center;
    min-width: 300;
    height: 50;
    justify-content: center;
    margin-top: 30px;
`;

// Texto do botão
export const ButtonText = styled.Text<{ disabled?: boolean }>`
    color: ${({ disabled, theme }) => (disabled ? "#888" : "#fff")};
    font-size: ${({ theme }) => theme.fontSizes.md}px;
    font-weight: bold;
`;