import { TouchableOpacity, View, Text, StyleSheet, Alert } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import EvilIcons from "@expo/vector-icons/EvilIcons";
import { Pending } from "../../../../constants/pending";

type Props = {
    item: Pending;
    onTogglePaid: (id: string) => void;
    onDelete: () => void;
};

export default function PendingItem({ item, onTogglePaid, onDelete }: Props) {

    const formattedAmount = new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(item.amount);

    const showConfirmDialog = () => {
        Alert.alert(
            'Confirma acción', // Title
            '¿Deseas eliminar el pago?',
            [
                {
                    text: 'Cancelar',
                    onPress: () => console.log('Cancel Pressed'),
                    style: 'cancel',
                },
                {
                    text: 'Eliminar',
                    onPress: onDelete,
                    style: 'destructive',
                },
            ],
            { cancelable: false } // Prevents dismissal by tapping outside the alert box
        );
    };

    return (
        <TouchableOpacity
            style={[styles.item, item.paid && styles.itemPagado]}
            onPress={() => onTogglePaid(item.id)}
        >
            <View style={[styles.row, { justifyContent: 'space-between' }]}>
                <View style={[styles.row, { justifyContent: 'flex-start' }]}>
                    <Ionicons
                        name={item.paid ? "checkbox-outline" : "square-outline"}
                        size={26}
                        color={item.paid ? "#727272" : "#305CDE"}
                    />

                    <View style={{ flex: 1, alignItems: 'flex-start', maxWidth: '85%' }}>
                        <Text style={[styles.textAmount, item.paid && styles.textPagado]}>
                            {formattedAmount}
                        </Text>

                        <Text
                            style={[styles.text, item.paid && styles.textPagado]}
                            numberOfLines={2}
                        >
                            {item.title}
                        </Text>
                    </View>

                </View>

                <TouchableOpacity
                    style={styles.buttonActions}
                    onPress={showConfirmDialog}
                >
                    <EvilIcons name="trash" size={15} color="gray" />
                </TouchableOpacity>

            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    item: {
        backgroundColor: "#fff",
        padding: 12,
        borderRadius: 12,
        marginBottom: 10,
        marginHorizontal: 20,
        marginVertical: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 5.84,
        elevation: 8,
    },
    itemPagado: {
        backgroundColor: "#eeeeee",
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
    },
    text: {
        fontSize: 14,
        flexShrink: 1,
        marginLeft: 10,
    },
    textPagado: {
        color: "#7a7a7a",
        textDecorationLine: "line-through",
    },
    textAmount: {
        marginLeft: 10,
        color: "#305CDE",
        fontWeight: "bold",
        fontSize: 18,
    },
    buttonActions: {
        borderColor: '#d7d7d7',
        borderRadius: 5,
        borderWidth: 1,
        padding: 3.2,
    }
});