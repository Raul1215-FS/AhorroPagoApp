import { Modal, View, Text, Pressable, StyleSheet, TextInput } from 'react-native';
import { PropsWithChildren, useState, useRef, useEffect } from 'react';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Movements } from '../../../constants/goal';

type Props = PropsWithChildren<{
  isVisible: boolean;
  onClose: () => void;
  typeTrans: string;
  onAdd: (mov: Movements) => void;
}>;

export default function AddTransaction({ isVisible, onClose, typeTrans, onAdd }: Props) {

  const [cantidadMovimiento, setCantidad] = useState<number>(0);
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
  if (isVisible) {
    setTimeout(() => {
      inputRef.current?.focus();
    }, 100); // pequeño delay para asegurar que el modal ya se renderizó
  }
}, [isVisible]);

  return (
    <View>
    <Modal animationType="slide" transparent={true} visible={isVisible}>
      <View style={styles.modalContent}>
        <View style={[styles.titleContainer, typeTrans === "sum" ? {backgroundColor: '#00C853'} : {backgroundColor: '#FF7B00'}]}>
          <Text style={styles.title}>Agregar transacción</Text>
          <Pressable onPress={onClose}>
            <MaterialIcons name="close" color="#fff" size={22} />
          </Pressable>
        </View>
          <View style={{ alignItems: 'center', justifyContent: 'center', marginTop: 15 }}>
            <TextInput ref={inputRef} placeholder="Cantidad" placeholderTextColor="#6d6d6d80" style={styles.inputCantidad} keyboardType="numeric" onChangeText={(text) => setCantidad(Number(text))} />
            <Pressable
              style={styles.button}
              onPress={() => {
                if (!cantidadMovimiento) return;

                const nuevoMovimiento: Movements = {
                  tipo: typeTrans,
                  cantidad: cantidadMovimiento,
                  fecha: new Date().toISOString(),
                };

                onAdd(nuevoMovimiento); 
                onClose(); 
              }}
            >
              <Text style={styles.textButtonAgregar}>Agregar</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  modalContent: {
    height: '25%',
    width: '100%',
    backgroundColor: '#ebebeb',
    borderTopRightRadius: 18,
    borderTopLeftRadius: 18,
    position: 'absolute',
    bottom: 0,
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
    backgroundColor:'#fff',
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
    color:'#fff'
  }
});
