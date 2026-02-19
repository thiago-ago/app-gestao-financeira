import React, { useContext, useEffect, useState } from "react";
import { TouchableOpacity, Modal } from "react-native";
import { AuthContext } from '../../context/auth'
import Header from '../../components/Header';
import { Background, ListBalance, Area, Title, List } from './styles';
import api from'../../services/api'
import { format } from 'date-fns'
import { useIsFocused } from '@react-navigation/native';
import BalanceItem from '../../components/BalanceItem';
import Icon from 'react-native-vector-icons/MaterialIcons';
import HistoricList from '../../components/HistoricList';
import { ca } from "date-fns/locale";
import CalendarModal from '../../components/CalendarModal';

export default function Home() {
    const isFocused = useIsFocused();
    const [listBalance, setListBalance] = useState([]); 
    const [moviments, setMoviments] = useState([]);
    const [modalVisible, setModalVisible] = useState(false);

    const [dateMoviments, setDateMoviments] = useState(new Date())

    useEffect(() => {
    let isActive = true;

    async function getMoviments() {
        let date = new Date(dateMoviments);

    let onlyDate = new Date(
        date.valueOf() + date.getTimezoneOffset() * 60 * 1000
    );

    let dateFormated = format(onlyDate, 'dd/MM/yyyy');

        const receives = await api.get('/receives', {
            params: {
                date: dateFormated
            }
        })

        const balance = await api.get('/balance', {
            params: {   
                date: dateFormated
            }
        });

        if (isActive) {
            setMoviments(receives.data);
            setListBalance(balance.data); 
        }
    }

    getMoviments();

    return () => {
        isActive = false;
    };

}, [isFocused, dateMoviments]);

    async function handleDelete(id) {
        try {
            await api.delete(`/receives/delete`,
                {
                    params: {
                        item_id: id
                    }
                }) 
                setDateMoviments(new Date())
        }catch (err){
            console.log(err);
        }
    }

    function filterDateMoviments(dateSelected){

        setDateMoviments(dateSelected);
    }

    return (
        <Background>
            <Header title = "Minhas movimentações" />
        
            <ListBalance
                data = {listBalance}
                horizontal = {true}
                showsHorizontalScrollIndicator = {false}
                keyExtractor = { item => item.tag}
                renderItem={({ item }) => (
                <BalanceItem data={item} />)}
            />

            <Area>
                    <TouchableOpacity onPress ={ () => setModalVisible(true)}>
                        <Icon name= "event" size={30} color="#121212" />
                    </TouchableOpacity>
                    <Title>Últimas movimentações</Title>
            </Area>

            <List
                data={moviments}
                keyExtractor={ item => item.id}
                renderItem={ ({item}) => <HistoricList data={item} deleteItem={handleDelete}/>}
                showsHorizontalScrollIndicator= {false}
                contentContainerStyle={{ paddingBottom: 20}}
            />
        
            <Modal visible={modalVisible} animationType="slide" transparent={true}>
                <CalendarModal 
                    setVisible= { ()=> setModalVisible(false)}
                    handleFilter={filterDateMoviments}
                />
            </Modal>
        
        </Background>
    )
}