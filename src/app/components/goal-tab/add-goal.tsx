import { Text, View, ScrollView, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import DropdownComponent from "./dropdown-category";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Goal } from "../../../../constants/goal";

export default function AddGoal({
    onClose,
    onSave
}: {
    onClose: () => void,
    onSave: (meta: Goal) => void
}) {

    const [categoria, setCategoria] = useState<string>('')
    const [descripcion, setDescripcion] = useState<string>('')
    const [cantidadMeta, setCantidadMeta] = useState<number>(0)

    const valorCategoria = (cat: string) => {
        setCategoria(cat)
    }

    const guardarMeta = async () => {

        if (!categoria || !descripcion || !cantidadMeta) return;

        try {
            const nuevaMeta: Goal = {
                id: Date.now().toString(),
                categoria: categoria,
                descripcion: descripcion,
                cantidadMeta: cantidadMeta,
                movimientos: [{
                    tipo: 'suma',
                    fecha: Date.now().toString(),
                    cantidad: 0
                }]
            }
            const MetasAlmacenadas = await AsyncStorage.getItem('metas')
            const metas = MetasAlmacenadas ? JSON.parse(MetasAlmacenadas) : []

            metas.push(nuevaMeta)
            await AsyncStorage.setItem('metas', JSON.stringify(metas))
            //Limpiar los campos.
            setCategoria('')
            setDescripcion('')
            setCantidadMeta(0)
            // Alert.alert('Meta guardada', 'Meta guardada correctamente')
            onSave(nuevaMeta);
            onClose();
        } catch (error) {
            Alert.alert('Error', 'No se puedo guardar la meta: ' + error)
        }
    }

    return (
        // <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.main}>
            {/* <Text>Pantalla de carga de nueva meta.</Text> */}
            <View style={styles.card}>
                <Text style={styles.titleAdd}>Agregar nueva meta</Text>
                <DropdownComponent enviaCat={valorCategoria} />
                <TextInput placeholder="Descripcion" placeholderTextColor="#6d6d6d80" style={styles.textInput} onChangeText={setDescripcion} />
                <TextInput placeholder="Cantidad meta" placeholderTextColor="#6d6d6d80" style={styles.textInput} onChangeText={(text) => setCantidadMeta(Number(text))} keyboardType="numeric" />
                <View style={{ marginTop: 30, flex: 1, width: '100%', justifyContent: 'space-around', alignItems: 'center', flexDirection: 'row' }}>
                    <TouchableOpacity style={[styles.button, { backgroundColor: '#999999' }]} onPress={onClose}>
                        <Text style={styles.buttonText}>Cancelar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, { backgroundColor: '#305CDE' }]} onPress={guardarMeta}>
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