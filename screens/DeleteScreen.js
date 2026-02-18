import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DeleteScreen() {
  const [cafes, setCafes] = useState([]);
  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) loadData();
  }, [isFocused]);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('@cafe_list');
    if (data) setCafes(JSON.parse(data));
  };

  const deleteCafe = async (id) => {
    Alert.alert('ยืนยันการลบ', 'คุณแน่ใจใช่ไหมที่จะลบรายการนี้?', [
      { text: 'ยกเลิก' },
      { text: 'ลบ', onPress: async () => {
          const newList = cafes.filter(item => item.id !== id);
          setCafes(newList);
          await AsyncStorage.setItem('@cafe_list', JSON.stringify(newList));
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🗑️ Manage Cafes</Text>
      <FlatList
        data={cafes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.deleteCard}>
            <Text style={styles.cafeName}>{item.name}</Text>
            <TouchableOpacity onPress={() => deleteCafe(item.id)}>
              <MaterialIcons name="delete-forever" size={30} color="#FF5252" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#5D4037', marginBottom: 20, marginTop: 40 },
  deleteCard: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    backgroundColor: '#FFF', 
    padding: 20, 
    borderRadius: 12, 
    marginBottom: 10,
    elevation: 2 
  },
  cafeName: { fontSize: 18, color: '#3E2723' }
});