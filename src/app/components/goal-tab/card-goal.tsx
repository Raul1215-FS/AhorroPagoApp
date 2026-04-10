import { Goal } from "../../../../constants/goal";
import { View, StyleSheet, Text, Image, TouchableOpacity, LayoutAnimation, Pressable, Alert } from "react-native";
// import { IconCar } from '@tabler/icons-react';
// import { IconPlus, IconMinus, IconX, IconTrash } from '@tabler/icons-react';
import AntDesign from '@expo/vector-icons/AntDesign';
import Ionicons from '@expo/vector-icons/Ionicons';

type Props = {
    meta: Goal;
    expanded: boolean;
    onPress: () => void;
    onDelete: () => void;
    onAddTransaction: (type: string) => void;
};

export default function CardGoal({ meta, expanded, onPress, onDelete, onAddTransaction }: Props) {

    const CantidadAhorrada = meta.movimientos.reduce((acumulador, actual) => actual.tipo === 'sum' ? acumulador + actual.cantidad : acumulador - actual.cantidad, 0)

    const formattedAmount = new Intl.NumberFormat('es-MX', {
        style: 'currency',
        currency: 'MXN',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(CantidadAhorrada);

    const handlePress = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut)
        onPress()
    };

    const setSub = () => {
        onAddTransaction('sub');
    }

    const setSum = () => {
        onAddTransaction('sum');
    }

    const showConfirmDialog = () => {
        Alert.alert(
            'Confirma acción', // Title
            '¿Deseas eliminar esta meta?',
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

    const getCategoriaImage = (categoria: string) => {
        switch (categoria) {
            case 'Credito':
                return require('../../../../assets/credito.png');
            case 'Educación':
                return require('../../../../assets/educacion.png');
            case 'Fondo de emergencia':
                return require('../../../../assets/fondoEmergencia.png');
            case 'Inversión':
                return require('../../../../assets/inversion.png');
            case 'Salud':
                return require('../../../../assets/salud.png');
            case 'Tecnología':
                return require('../../../../assets/tecnologia.png');
            case 'Vehículo':
                return require('../../../../assets/vehículo.png');
            case 'Viaje':
                return require('../../../../assets/viaje.png');
            case 'Vivienda':
                return require('../../../../assets/vivienda.png');
            case 'Otro':
                return require('../../../../assets/otro.png');
            default:
                return require('../../../../assets/favicon.png');
        }
    };

    return (
        <Pressable onPress={handlePress}>
            <View style={style.card}>
                <View style={{ flexDirection: 'row' }}>
                    <View style={style.iconCard}>
                        <Image style={style.image} source={getCategoriaImage(meta.categoria)} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={style.categoria}>{meta.categoria}</Text>
                        <Text style={style.amount}>{formattedAmount}</Text>
                        <Text style={style.descrpcion} numberOfLines={2}>{meta.descripcion}</Text>
                    </View>
                </View>

                {
                    expanded && (
                        <View>
                            <View
                                style={{
                                    borderBottomColor: '#cccccc',
                                    borderBottomWidth: StyleSheet.hairlineWidth,
                                    marginVertical: 10,
                                }}
                            />
                            <View style={{ flexDirection: 'row', display: 'flex', justifyContent: 'space-between' }}>
                                <TouchableOpacity style={[style.buttonAction, { backgroundColor: 'red' }]} onPress={showConfirmDialog}>
                                    {/* <IconTrash stroke={1.6} style={{ color: '#fff' }} /> */}
                                    <Ionicons name="trash-outline" size={20} color="#fff" />
                                </TouchableOpacity>
                                <View style={style.optionsMov}>
                                    <TouchableOpacity style={[style.buttonAction, { backgroundColor: '#FF7B00' }]} onPress={setSub}>
                                        {/* <IconMinus stroke={2} style={{ color: '#fff' }} /> */}
                                        <AntDesign name="minus" size={20} color="#fff" />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={[style.buttonAction, { backgroundColor: '#00C853' }]} onPress={setSum}>
                                        {/* <IconPlus stroke={2} style={{ color: '#fff' }} /> */}
                                        <AntDesign name="plus" size={20} color="#fff" />
                                    </TouchableOpacity>
                                </View>
                            </View>
                        </View>


                    )
                }
            </View>
        </Pressable>
    )
}

const style = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderRadius: 20,
        padding: 10,
        marginHorizontal: 15,
        marginVertical: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 5.84,
        elevation: 8,
    },

    image: {
        width: 33,
        height: 33,
    },

    iconCard: {
        width: 45,
        marginRight: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },

    amount: {
        fontSize: 27,
    },

    categoria: {
        color: '#305CDE',
        textTransform: 'uppercase',
        fontWeight: 'bold',
        fontSize: 18,
    },

    descrpcion: {
        fontStyle: 'italic',
        fontSize: 14,
        flexShrink: 1,
        maxWidth: '96%',
    },

    optionsMov: {
        flexDirection: 'row',
        justifyContent: 'flex-end'
    },

    sum: {
        backgroundColor: '#00C853',
        width: 36,
        height: 36,
        margin: 7,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },

    buttonAction: {
        width: 36,
        height: 36,
        margin: 7,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    }

})