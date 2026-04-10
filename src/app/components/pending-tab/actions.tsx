import { Text, View, TouchableOpacity, StyleSheet, Alert } from "react-native";
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Row } from "@expo/ui/jetpack-compose";
import { FlipInEasyX } from "react-native-reanimated";

type Props = {
    onRefresh: () => void
    onModalVisible: () => void
}

export default function Actions({ onRefresh, onModalVisible }: Props) {

    const showConfirmDialog = () => {
        Alert.alert(
            'Confirma acción', // Title
            '¿Deseas reiniciar todos los pagos a pendientes?',
            [
                {
                    text: 'Cancelar',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                },
                {
                    text: 'Reiniciar',
                    onPress: onRefresh,
                    style: 'destructive',
                },
            ],
            { cancelable: false } // Prevents dismissal by tapping outside the alert box
        );
    };

    return (
        <View style={styles.content}>
            <TouchableOpacity style={[styles.buttonAction, { backgroundColor: '#FF7B00' }]} onPress={showConfirmDialog}>
                <Ionicons name="refresh" size={26} color='#fff' />
            </TouchableOpacity>
            <TouchableOpacity style={[styles.buttonAction, { backgroundColor: '#00C853' }]} onPress={onModalVisible}>
                <AntDesign name="plus" size={26} color='#fff' />
            </TouchableOpacity>
        </View>
    )
}

export const styles = StyleSheet.create({
    buttonAction: {
        width: 36,
        height: 36,
        margin: 7,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        display: 'flex',
        flexDirection: 'row',
        gap: 5,
        justifyContent: 'flex-end',
        paddingHorizontal: 15,
        paddingTop: 5,
    }
})