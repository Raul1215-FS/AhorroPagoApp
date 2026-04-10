import { Text, View, FlatList, StyleSheet, KeyboardAvoidingView } from "react-native";
import { useState, useEffect } from "react";
import { Goal, Movements } from "../../../constants/goal";
import AsyncStorage from "@react-native-async-storage/async-storage";
import CardGoal from "../components/goal-tab/card-goal";
import TotalCardAmoun from "../components/goal-tab/total-card-amount";
import FloatingButton from "../components/goal-tab/button-add";
import { Modal } from "react-native";
import AddGoal from "../components/goal-tab/add-goal";
import AddTransaction from "../components/goal-tab/add-transaction";
import { Animated } from "react-native";

export default function goal() {


    const [metas, setMetas] = useState<Goal[]>([])
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [modalVisible, setModalVisible] = useState(false);
    const [isModalTransVisible, setModalVisibleTrans] = useState<boolean>(false);
    const [loaded, setLoaded] = useState(false);
    const [transType, setTransType] = useState<string>('');
    const [selectedMetaId, setSelectedMetaId] = useState<string | null>(null);
    const fadeAnim = useState(new Animated.Value(0))[0];

    const agregarMeta = (meta: Goal) => {
        setMetas(prev => [...prev, meta]);
    };

    const eliminaMeta = (id: string) => {
        setMetas(metas.filter(meta => meta.id !== id));
    };

    const agregarTransaccion = (id: string, nuevoMovimiento: Movements) => {
        const nuevasMetas = metas.map(meta => {
            if (meta.id === id) {
                return {
                    ...meta,
                    movimientos: [...meta.movimientos, nuevoMovimiento],
                };
            }
            return meta;
        });

        setMetas(nuevasMetas);
    };

    const onAddTransaction = (id: string, Type: string) => {
        setSelectedMetaId(id);
        setTransType(Type);
        setModalVisibleTrans(true);
    };

    const onModalTransactionClose = () => {
        setModalVisibleTrans(false);
    };

    // Cargar items desde AsyncStorage al iniciar
    useEffect(() => {
        const loadItems = async () => {
            try {
                const storedMetas = await AsyncStorage.getItem('metas');
                if (storedMetas) {
                    setMetas(JSON.parse(storedMetas));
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
                await AsyncStorage.setItem('metas', JSON.stringify(metas));
            } catch (error) {
                console.log('Error saving items:', error);
            }
        };
        saveItems();
    }, [metas, loaded]);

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

    return (
        <View style={{ flex: 1 }}>
            <TotalCardAmoun metas={metas} />
            <View style={{ marginTop: 10, flex: 1 }}>
                <FlatList
                    data={metas}
                    keyExtractor={(item: Goal) => item.id}
                    renderItem={({ item }) => (
                        <CardGoal
                            meta={item}
                            expanded={expandedId === item.id}
                            onPress={() =>
                                setExpandedId(expandedId === item.id ? null : item.id)
                            }
                            onDelete={() => eliminaMeta(item.id)}
                            onAddTransaction={(type) => onAddTransaction(item.id, type)}

                        />
                    )}
                    contentContainerStyle={styles.flatStyle}
                />
            </View>
            <FloatingButton onPress={() => setModalVisible(true)} />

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
                            <AddGoal
                                onClose={() => setModalVisible(false)}
                                onSave={agregarMeta}
                            />
                        </View>
                    </Animated.View>
                </KeyboardAvoidingView>

            </Modal>

            <AddTransaction isVisible={isModalTransVisible} onClose={onModalTransactionClose} typeTrans={transType} onAdd={(movimiento) => {
                if (!selectedMetaId) return;
                agregarTransaccion(selectedMetaId, movimiento);
            }} />
        </View>
    )
}


const styles = StyleSheet.create({
    mian: {
        flex: 1,
    },
    flatStyle: {
        marginTop: 10,
        paddingBottom: 80,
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
})