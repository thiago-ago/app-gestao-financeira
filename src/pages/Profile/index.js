import React, {useContext } from "react";
import { Container, Message, Name, NewLink, NewLinkText, LogoutButton, LogoutButtonText } from "./styles";

import Header from "../../components/Header";

import { AuthContext } from '../../context/auth'

import { useNavigation } from "@react-navigation/native";

export default function Profile() {
    const { user, signOut} = useContext(AuthContext);
    const navigation = useNavigation();

    return (
        <Container>
            <Header title="Perfil" />
            <Message>Bem vindo de volta!</Message>

            <Name numberOfLines={1}>{user && user.name}</Name>

            <NewLink onPress={() => navigation.navigate('Registrar')}>
                <NewLinkText>Editar perfil</NewLinkText>
            </NewLink>

            <LogoutButton onPress={ () => signOut() }>
                <LogoutButtonText>Sair</LogoutButtonText>
            </LogoutButton>

        </Container>
    )
}