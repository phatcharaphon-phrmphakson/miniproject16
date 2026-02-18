import AsyncStorage from '@react-native-async-storage/async-storage';
import { useIsFocused } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const [cafes, setCafes] = useState([]);
  const isFocused = useIsFocused(); // ใช้ตรวจว่าหน้าจอนี้ถูกเปิดอยู่หรือไม่

  useEffect(() => {
    if (isFocused) loadData();
  }, [isFocused]);

  const loadData = async () => {
    const data = await AsyncStorage.getItem('@cafe_list');
    if (data) setCafes(JSON.parse(data));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>☕ My Favorite Cafes</Text>
      <FlatList
        data={cafes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.cafeName}>{item.name}</Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5', padding: 20 },
  header: { fontSize: 28, fontWeight: 'bold', color: '#5D4037', marginBottom: 20, marginTop: 40 },
  card: { backgroundColor: '#FFF', borderRadius: 15, marginBottom: 15, elevation: 3, overflow: 'hidden' },
  image: { width: '100%', height: 150 },
  info: { padding: 15 },
  cafeName: { fontSize: 20, fontWeight: 'bold', color: '#3E2723' },
});