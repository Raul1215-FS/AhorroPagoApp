import { useState, useEffect } from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity, KeyboardAvoidingView, Animated } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Pending } from "../../../constants/pending";
import Actions from "../components/pending-tab/actions";
import { Modal } from "react-native";
import AddPending from "../components/pending-tab/add-pending";
import AsyncStorage from "@react-native-async-storage/async-storage";
import Total from "../components/pending-tab/totals";
import PendingItem from "../components/pending-tab/pending-item";

export default function pending() {

    const fadeAnim = useState(new Animated.Value(0))[0];
    const [modalVisible, setModalVisible] = useState(false);
    const [pendientes, setPendientes] = useState<Pending[]>([])
    const [loaded, setLoaded] = useState(false);

    const togglePagado = (id: string) => {
        const updated = pendientes.map((item) =>
            item.id === id ? { ...item, paid: !item.paid } : item
        );

        // Reordenar: primero no pagados, luego pagados
        const sorted = updated.sort((a, b) => Number(a.paid) - Number(b.paid));

        setPendientes(sorted);
    };

    const agregarPendientes = (pendiente: Pending) => {
        setPendientes(prev => [...prev, pendiente]);
    };

    const eliminaPendiente = (id: string) => {
        setPendientes(pendientes.filter(pendiente => pendiente.id !== id));
    };

    const reiniciarPendientes = () => {
        const resetList = pendientes.map(item => ({
            ...item,
            paid: false
        }));

        setPendientes(resetList);
    };

    // Cargar items desde AsyncStorage al iniciar
    useEffect(() => {
        const loadItems = async () => {
            try {
                const storedPendientes = await AsyncStorage.getItem('pendientes');
                if (storedPendientes) {
                    setPendientes(JSON.parse(storedPendientes));
                }
            } catch (error) {
                console.log('Error loading items:', error);
            } finally {
                setLoaded(true);
            }
        };
        loadItems();
    }, []);

    // Guardar items en AsyncStorage cada vez que cambien
    useEffect(() => {
        if (!loaded) return;

        const saveItems = async () => {
            try {
                await AsyncStorage.setItem('pendientes', JSON.stringify(pendientes));
            } catch (error) {
                console.log('Error saving items:', error);
            }
        };
        saveItems();
    }, [pendientes, loaded]);

    useEffect(() => {
        if (modalVisible) {
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();
        } else {
            Animated.timing(fadeAnim, {
                toValue: 0,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    }, [modalVisible]);

    const renderItem = ({ item }: { item: Pending }) => (
        <PendingItem item={item} onTogglePaid={togglePagado} onDelete={() => eliminaPendiente(item.id)} />
    );

    return (
        <View style={styles.container}>
            <Total pendientes={pendientes} />
            <Actions onModalVisible={() => setModalVisible(true)} onRefresh={reiniciarPendientes} />

            {/* Separador */}
            <View
                style={{
                    borderBottomColor: '#bbb',
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    marginVertical: 10,
                    marginHorizontal: 20,
                }}
            />

            <View style={{ flex: 1 }}>
                <FlatList
                    data={pendientes}
                    keyExtractor={(item: Pending) => item.id}
                    renderItem={renderItem}
                    contentContainerStyle={styles.flatStyle}
                />
            </View>


            <Modal
                visible={modalVisible}
                animationType="slide"
                transparent={true}
            >
                <KeyboardAvoidingView
                    style={{ flex: 1 }}
                    behavior={"height"}
                >
                    <Animated.View
                        style={[
                            styles.modalContainer,
                            { opacity: fadeAnim }
                        ]}
                    >
                        <View style={styles.modalContent}>
                            <AddPending
                                onClose={() => setModalVisible(false)}
                                onSave={agregarPendientes}
                            />
                        </View>
                    </Animated.View>
                </KeyboardAvoidingView>

            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 60,
        // paddingVertical: 80,
    },
    item: {
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 12,
        marginBottom: 10,
        elevation: 4,
        marginHorizontal: 20,
        marginVertical: 5,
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
        color: '#305CDE',
        fontWeight: 'bold',
        fontSize: 18,
    },
    modalContainer: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.5)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContent: {
        width: "100%",
        height: "90%",
        backgroundColor: "transparent",
    },
    flatStyle: {
        marginTop: 10,
        paddingBottom: 50,
    },
});