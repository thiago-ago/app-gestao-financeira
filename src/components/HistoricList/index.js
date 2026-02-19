import React from "react";
import { Container, TipoText, Tipo, IconView, ValorText } from "./styles";
import Icon from 'react-native-vector-icons/Feather'
import { TouchableWithoutFeedback, Alert } from "react-native";

export default function HistoricList({ data, deleteItem }) {

    function handleDeleteItem() {
        Alert.alert(
            'Atenção',
            'Você tem certeza que deseja excluir esse item?',
            [
                {
                    text: 'Cancelar',
                    style: 'cancel',
                },
                {
                    text: 'Continuar',
                    onPress: () => deleteItem(data.id)
                }
            ]
        )

    }


    const isDespesa = data.type === 'despesa';

    return (
        <TouchableWithoutFeedback onLongPress={handleDeleteItem}>
            <Container>

                <Tipo>
                    <IconView tipo={data.type}>
                        <Icon 
                            name={isDespesa ? "arrow-down" : "arrow-up"} 
                            size={20} 
                            color="#fff"
                        />
                        <TipoText>{data.type}</TipoText>
                    </IconView>
                </Tipo>

                <ValorText>
                    R$ {data.value}
                </ValorText>
        
            </Container>
        </TouchableWithoutFeedback>
    )
}
