import { Text, View, ScrollView, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
// import DropdownComponent from "./dropdown-category";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Pending } from "../../../../constants/pending";

export default function AddPending({
    onClose,
    onSave
}: {
    onClose: () => void,
    onSave: (pend: Pending) => void
}) {

    const [cantidad, setCantidad] = useState<number>(0)
    const [descripcion, setDescripcion] = useState<string>('')

    const guardarPendiente = async () => {

        if (!cantidad || !descripcion) return;

        try {
            const nuevoPendiente: Pending = {
                id: Date.now().toString(),
                amount: cantidad,
                title: descripcion,
                paid: false,
            }
            const PendientesAlamacenados = await AsyncStorage.getItem('pendientes')
            const pendientes = PendientesAlamacenados ? JSON.parse(PendientesAlamacenados) : []

            pendientes.push(nuevoPendiente)
            await AsyncStorage.setItem('pendientes', JSON.stringify(pendientes))
            //Limpiar los campos.
            setCantidad(0)
            setDescripcion('')
            // Alert.alert('Meta guardada', 'Meta guardada correctamente')
            onSave(nuevoPendiente);
            onClose();
        } catch (error) {
            Alert.alert('Error', 'No se puedo guardar el pendiente: ' + error)
        }
    }

    const onChangeText = (text: string) => {
        // Elimina todo lo que está después del primer punto
        const beforeDot = text.split('.')[0];

        // Deja solo números
        const formattedText = beforeDot.replace(/[^0-9]/g, '');
        setCantidad(Number(formattedText))
    };

    return (
        // <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.main}>
            {/* <Text>Pantalla de carga de nueva meta.</Text> */}
            <View style={styles.card}>
                <Text style={styles.titleAdd}>Agregar nuevo pendiente</Text>
                {/* <DropdownComponent enviaCat={valorCategoria} /> */}
                <TextInput placeholder="Descripción de pago" placeholderTextColor="#6d6d6d80" style={styles.textInput} onChangeText={setDescripcion} />
                <TextInput placeholder="Cantidad de pago" placeholderTextColor="#6d6d6d80" style={styles.textInput} onChangeText={onChangeText} keyboardType="numeric" />
                <View style={{ marginTop: 30, flex: 1, width: '100%', justifyContent: 'space-around', alignItems: 'center', flexDirection: 'row' }}>
                    <TouchableOpacity style={[styles.button, { backgroundColor: '#999999' }]} onPress={onClose}>
                        <Text style={styles.buttonText}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, { backgroundColor: '#305CDE' }]} onPress={guardarPendiente}>
                        <Text style={styles.buttonText}>Guardar</Text>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
        // </ScrollView>
    )
}

export const styles = StyleSheet.create({
    scrollContainer: {
        flexGrow: 1,
        justifyContent: 'center',
    },
    main: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 12,
        // backgroundColor: '#305CDE',
    },
    card: {
        width: '90%',
        backgroundColor: '#fff',
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical: 35,
        paddingBottom: 70,
        marginTop: 8,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 10,
        elevation: 8,
    },
    textInput: {
        margin: 16,
        height: 50,
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 15,
        marginVertical: 10,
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
    },
    buttonText: {
        color: '#fff',
        fontSize: 16,
    },
    titleAdd: {
        color: '#305CDE',
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15
    }
})