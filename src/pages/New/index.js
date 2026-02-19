import React, { useState } from "react";
import { Background, Input, SubmitButton, SubmitText } from './styles';
import { SafeAreaView } from "react-native-safe-area-context";
import { Keyboard, TouchableWithoutFeedback, Alert } from 'react-native';

import Header from '../../components/Header'
import { RegisterTypes } from '../../components/RegisterTypes';
import api from '../../services/api';
import { format } from 'date-fns';
import { useNavigation } from "@react-navigation/native";

export default function New(){
    const navigation = useNavigation();
    const [labelInput, setLabelInput] = useState('');
    const [valueInput, setValueInput] = useState('');
    const [typeInput, setType] = useState('receita');

async function handleAdd() {
  Keyboard.dismiss();

  try {
    await api.post('/receive', {
      description: labelInput,
      value: Number(valueInput),
      type: typeInput,
      date: format(new Date(), 'dd/MM/yyyy')
    });

    setLabelInput('');
    setValueInput('');
    navigation.navigate('Home');

    Alert.alert('REGISTRO FEITO COM SUCESSO!!!');

  } catch (error) {
    Alert.alert('ERRO AO REGISTRAR');
    console.log(error);
  }
}

function handleSubmit(){
  Keyboard.dismiss();

  if(isNaN(parseFloat(valueInput)) || !labelInput){
    Alert.alert('PREENCHA TODOS OS CAMPOS!!!')
    return;
  }

  Alert.alert(
    'CONFIRMAR REGISTRO',
    `Tipo: ${typeInput} - Valor: ${parseFloat(valueInput)}`,
    [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Registrar', onPress: handleAdd }
    ]
  )
}


    return(
        <TouchableWithoutFeedback onPress={ () => Keyboard.dismiss() }>
        <Background>
            
            <Header title= "Registro" />
        
            <SafeAreaView style={{marginTop: 14, alignItems: 'center'}}>
                <Input
                    placeholder="Descrição do registro"
                    value={labelInput}
                    onChangeText={ (text) => setLabelInput(text) }
                />
                <Input
                    placeholder="Valor do registro"
                    keyboardType="numeric"
                    value={valueInput}
                    onChangeText={ (text) => setValueInput(text) }
                />

                <RegisterTypes type = {typeInput}  sendTypeChanged={ (item) => setType(item)}/>

                <SubmitButton onPress={handleSubmit}>
                    <SubmitText>Registrar</SubmitText>
                </SubmitButton>
            </SafeAreaView>
        
        </Background>
        </TouchableWithoutFeedback>
    )
}