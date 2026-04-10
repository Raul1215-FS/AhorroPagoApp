import { StyleSheet, Text, View } from "react-native";
import { Pending } from "../../../../constants/pending";
import { useEffect, useState } from "react";

type Props = {
    pendientes: Pending[];
};

export default function Total({ pendientes }: Props) {

    const [total, setTotal] = useState<number>(0)

    const formattedAmount = new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(total);

    const obtieneTotalAmount = () => {
        return pendientes.reduce((sum, item) => sum + Number(item.amount), 0);
    };

    useEffect(() => {
        setTotal(obtieneTotalAmount())
    }, [pendientes])

    return (
        <View style={styles.content}>
            <Text style={styles.textTotal}>{formattedAmount}</Text>
            <Text>Total a pagar</Text>
        </View>
    )
}

export const styles = StyleSheet.create({
    content: {
        alignItems: 'center'
    },
    textTotal: {
        fontSize: 30,
        color: '#305CDE',
        fontWeight: 'bold',
    }
})