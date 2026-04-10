import { ImageSourcePropType } from "react-native";

interface Category {
    value: string;
    label: string;
    image: { uri: string }
}

export const listaCategorias: Category[] = [
    { value: 'Credito', label: "Credito", image: require('../assets/icon.png') },
    { value: 'Educación', label: "Educación", image: require('../assets/icon.png') },
    { value: 'Fondo de emergencia', label: "Fondo de emergencia", image: require('../assets/icon.png') },
    { value: 'Inversión', label: "Inversión", image: require('../assets/icon.png') },
    { value: 'Salud', label: "Salud", image: require('../assets/icon.png') },
    { value: 'Tecnología', label: "Tecnología", image: require('../assets/icon.png') },
    { value: 'Vehículo', label: "Vehículo", image: require('../assets/icon.png') },
    { value: 'Viaje', label: "Viaje", image: require('../assets/icon.png') },
    { value: 'Vivienda', label: "Vivienda", image: require('../assets/icon.png') },
    { value: 'Otro', label: "Otro", image: require('../assets/icon.png') }
]