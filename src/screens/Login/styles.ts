import { Dimensions, StyleSheet } from "react-native";
import styled from "styled-components/native";

export const Container = styled.View`
    flex: 1;
    justify-content: center;
    align-items: center;
`;

export const Logo = styled.Image`
    width: ${Dimensions.get("window").width - 150}px;
    height: ${Dimensions.get("window").height / 4}px;
    resize-mode: contain;
`;

export const ContainerInputs = styled.View`
    gap: 20;
`;

