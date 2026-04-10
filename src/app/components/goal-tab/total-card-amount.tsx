import { Text, View, StyleSheet } from "react-native";
import { Goal } from "../../../../constants/goal";
import { useEffect, useState } from "react";
import { Movements } from "../../../../constants/goal";
import AnimatedNumbers from 'react-native-animated-numbers';

// type Props = {
//     total: number
// }

type Props = {
    metas: Goal[];
};

export default function TotalCardAmoun({ metas }: Props) {
    const [total, setTotal] = useState<number>(0)

    // const formattedAmount = new Intl.NumberFormat('es-MX', {
    //     style: 'currency',
    //     currency: 'MXN',
    // }).format(total);

    const obtieneTotalDeMovimientos = (movimientos: Movements[]) => {
        return movimientos.reduce((acumulador, actual) => actual.tipo === 'sum' ? acumulador + actual.cantidad : acumulador - actual.cantidad, 0)
    }

    const obtieneTotal = () => {
        return metas.reduce((acumulador, meta) => acumulador + obtieneTotalDeMovimientos(meta.movimientos), 0)
    }

    useEffect(() => {
        setTotal(obtieneTotal())
    }, [metas])

    return (
        <View style={style.card}>
            {/* <Text style={style.total}>{formattedAmount}</Text> */}
            <AnimatedNumbers
                includeComma
                animateToNumber={total}
                fontStyle={style.total}
            />
            <Text style={style.descripcion}>Total ahorrado</Text>
        </View>
    )
}

const style = StyleSheet.create({
    card: {
        backgroundColor: '#305CDE',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 30,
        paddingTop: 50,
        gap: 10,
    },
    total: {
        fontSize: 50,
        color: '#FFF',
        fontWeight: 'bold',
        // margin: 15,
    },
    descripcion: {
        color: '#fff'
    }
})