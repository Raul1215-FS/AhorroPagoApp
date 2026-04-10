import React, { useState } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
// import { IconCheck } from '@tabler/icons-react';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import { listaCategorias } from '../../../../constants/categories';

type Props = {
    enviaCat: (cat: string) => void
}

const DropdownComponent = ({ enviaCat }: Props) => {
    const [value, setValue] = useState<string>('');

    const renderItem = (item: { label: string, value: string }) => {
        return (
            <View style={styles.item}>
                <Text style={styles.textItem}>{item.label}</Text>
                {item.value === value && (
                    // <IconCheck stroke={1.5} color='#305CDE' />
                    <FontAwesome6 name="check" size={24} color="#305CDE" />
                )}
            </View>
        );
    };

    return (
        <Dropdown
            style={styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={listaCategorias}
            search={false}
            maxHeight={300}
            labelField="label"
            valueField="value"
            placeholder="Categoria"
            searchPlaceholder="Search..."
            value={value}
            onChange={item => {
                setValue(item.value);
                enviaCat(item.value);
            }}
            renderItem={renderItem}
        />
    );
};

export default DropdownComponent;

const styles = StyleSheet.create({
    dropdown: {
        margin: 16,
        height: 50,
        width: '100%',
        backgroundColor: 'white',
        borderRadius: 12,
        padding: 12,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,

        elevation: 2,
    },
    icon: {
        marginRight: 5,
    },
    item: {
        padding: 17,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItem: {
        flex: 1,
        fontSize: 14,
    },
    placeholderStyle: {
        fontSize: 14,
        color: "#6d6d6d80",
    },
    selectedTextStyle: {
        fontSize: 14,
    },
    iconStyle: {
        width: 20,
        height: 20,
    },
    inputSearchStyle: {
        height: 40,
        fontSize: 14,
    },
});