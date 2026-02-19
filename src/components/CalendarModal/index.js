import React, {useState} from "react";
import { TouchableWithoutFeedback, View } from "react-native";
import { Container, ButtonFilter, ButtonFilterText, ModalContent } from "./styles";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { ptBR } from './localeCalendar';

LocaleConfig.locales['pt-BR'] = ptBR;
LocaleConfig.defaultLocale = 'pt-BR';

export default function CalendarModal({ setVisible, handleFilter }) {
    const [dateNow, setDateNow] = useState(new Date());
    const [markedDate, setMarkedDate] = useState({});

function handleDayPress(date) {
    setDateNow(new Date(date.dateString));

    let markedDay = {};
    markedDay[date.dateString] = { selected: true, selectedColor: '#3b3dbf' };

    setMarkedDate(markedDay);

}

    function handleFilterDate() {
        handleFilter(dateNow);
        setVisible();
    }

    return (
        <Container>

            <TouchableWithoutFeedback onPress={setVisible}>
                <View style={{ flex: 1 }} />
            </TouchableWithoutFeedback>

            <ModalContent>
                <Calendar 
                    onDayPress={handleDayPress}
                    markedDates={markedDate}
                    enableSwipeMonths={true}
                    theme={{
                        todayTextColor: '#FF0000',
                        selectedDayBackgroundColor: '#00ab5f',
                        selectedDayTextColor: '#fff'
                    }}
                />
                <ButtonFilter onPress={handleFilterDate}>
                    <ButtonFilterText>FILTRAR</ButtonFilterText>
                </ButtonFilter>
            </ModalContent>

        </Container>
    );
}
