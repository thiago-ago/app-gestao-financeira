import React, { useContext, useState } from 'react';
import { Platform, ActivityIndicator } from 'react-native';

import {
  Background,
  Container,
  AreaInput,
  Input,
  SubmitButton,
  SubmitText
} from '../signin/styles';

import { AuthContext } from '../../context/auth';

export default function SignUp() {
  const { signUp, loadingAuth } = useContext(AuthContext);

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function handleSignup() {
    if(nome === '' || email === '' || password === '') return;

    signUp(nome, email, password);
  }

  return (
    <Background>
      <Container
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        enabled
      >
        <AreaInput>
          <Input
            placeholder="Digite seu nome"
            value={nome}
            onChangeText={ (text) => setNome(text) }
          />
        </AreaInput>

        <AreaInput>
          <Input
            placeholder="Digite seu email"
            value={email}
            onChangeText={ (text) => setEmail(text) }
          />
        </AreaInput>

        <AreaInput>
          <Input
            placeholder="Digite sua senha"
            value={password}
            onChangeText={ (text) => setPassword(text) }
            secureTextEntry
          />
        </AreaInput>

        <SubmitButton onPress={handleSignup}>
          {
            loadingAuth ? (
              <ActivityIndicator size={20} color="#FFF" />
            ) : (
              <SubmitText>Cadastrar</SubmitText>
            )

          }
        </SubmitButton>
      </Container>
    </Background>
  );
}
