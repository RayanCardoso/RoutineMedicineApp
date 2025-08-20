// components/LoginButton.tsx
import React from "react";
import styled from "styled-components/native";
import { TouchableOpacityProps, TextProps } from "react-native";
import { ButtonContainer, ButtonText } from "./styles";

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ title, disabled, ...props }) => {
    return (
        <ButtonContainer disabled={disabled} activeOpacity={0.7} {...props}>
            <ButtonText disabled={disabled}>{title}</ButtonText>
        </ButtonContainer>
    );
};
