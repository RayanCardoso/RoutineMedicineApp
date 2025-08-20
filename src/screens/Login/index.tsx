import { Image, Text, TextInput, View } from "react-native";
import logo from "../../../assets/logo_routine_medicine.png"
import { Input } from "src/components/Input";
import { Container, ContainerInputs, Logo } from "./styles";
import { Label } from "src/components/Label";
import { Button } from "src/components/Button";

export default function Login() {
    return (
        <Container>
            <View>
                <Logo source={logo} />
            </View>
            <ContainerInputs>
                <View>
                    <Label>
                        Usuário
                    </Label>
                    <Input />
                </View>
                <View>
                    <Label>
                        Senha
                    </Label>
                    <Input />
                </View>
            </ContainerInputs>
            <Button title="Login" />
        </Container>
    )
}