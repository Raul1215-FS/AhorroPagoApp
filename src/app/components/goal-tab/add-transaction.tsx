import { Modal, View, Text, Pressable, StyleSheet, TextInput, KeyboardAvoidingView } from 'react-native';
import { PropsWithChildren, useState, useRef, useEffect } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Movements } from '../../../../constants/goal';

type Props = PropsWithChildren<{
    isVisible: boolean;
    onClose: () => void;
    typeTrans: string;
    onAdd: (mov: Movements) => void;
}>;

export default function AddTransaction({ isVisible, onClose, typeTrans, onAdd }: Props) {

    const [cantidadMovimiento, setCantidad] = useState<number>(0);
    const inputRef = useRef<TextInput>(null);

    // useEffect(() => {
    //     if (isVisible) {
    //         setTimeout(() => {
    //             inputRef.current?.focus();
    //         }, 150);
    //     }
    // }, [isVisible]);

    const onChangeText = (text: string) => {
        // Elimina todo lo que está después del primer punto
        const beforeDot = text.split('.')[0];

        // Deja solo números
        const formattedText = beforeDot.replace(/[^0-9]/g, '');
        setCantidad(Number(formattedText))
    };

    return (
        <Modal animationType="slide" transparent={true} visible={isVisible}>
            <KeyboardAvoidingView
                style={{ flex: 1, justifyContent: "flex-end" }}
                behavior={"height"}
                keyboardVerticalOffset={30} // ajusta este valor si tienes header
            >
                <View style={styles.modalContent}>
                    <View style={[
                        styles.titleContainer,
                        typeTrans === "sum" ? { backgroundColor: '#00C853' } : { backgroundColor: '#FF7B00' }
                    ]}>
                        <Text style={styles.title}>Agregar transacción</Text>
                        <Pressable onPress={onClose}>
                            <MaterialIcons name="close" color="#fff" size={22} />
                        </Pressable>
                    </View>

                    <View style={{ alignItems: 'center', marginTop: 15 }}>
                        <TextInput
                            ref={inputRef}
                            placeholder="Cantidad"
                            placeholderTextColor="#6d6d6d80"
                            style={styles.inputCantidad}
                            keyboardType="numeric"
                            onChangeText={onChangeText}
                        />

                        <Pressable
                            style={styles.button}
                            onPress={() => {
                                if (!cantidadMovimiento) return;

                                onAdd({
                                    tipo: typeTrans,
                                    cantidad: cantidadMovimiento,
                                    fecha: new Date().toISOString(),
                                });

                                onClose();
                            }}
                        >
                            <Text style={styles.textButtonAgregar}>Agregar</Text>
                        </Pressable>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalContent: {
        height: '30%',
        width: '100%',
        backgroundColor: '#ebebeb',
        borderTopRightRadius: 18,
        borderTopLeftRadius: 18,
        position: 'absolute',
    },
    titleContainer: {
        height: '16%',
        // backgroundColor: '#464C55',
        borderTopRightRadius: 10,
        borderTopLeftRadius: 10,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    title: {
        color: '#fff',
        fontSize: 16,
    },
    inputCantidad: {
        backgroundColor: '#fff',
        marginHorizontal: 40,
        marginVertical: 15,
        paddingHorizontal: 10,
        height: 50,
        width: '80%',
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        fontSize: 14,
        elevation: 2,
        color: '#000'
    },
    button: {
        width: '40%',
        height: 50,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 30,
        marginTop: 10,
        backgroundColor: '#305CDE',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        fontSize: 14,
        elevation: 2,
    },
    textButtonAgregar: {
        color: '#fff'
    }
});
