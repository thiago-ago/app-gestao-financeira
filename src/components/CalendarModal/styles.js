import styled from 'styled-components/native';

export const Container = styled.View`
    flex: 1;
    background-color: rgba(34,34,34,0.4);
`;

export const ModalContent = styled.View`
    background-color: #fff;
    flex: 1;
    justify-content: center;
    padding: 14px;`;

export const ButtonFilter = styled.TouchableOpacity`
    background-color: #3b3bdf;
    border-radius: 5px;
    height: 45px;
    align-items: center;
    justify-content: center;
`;

export const ButtonFilterText = styled.Text`
    color: #fff;
    font-size: 19px;
    font-weight: bold;
`;