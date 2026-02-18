import { MaterialIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddScreen({ navigation }) {
  const [name, setName] = useState('');

  const saveData = async () => {
    if (!name.trim()) {
      Alert.alert('คำเตือน', 'กรุณากรอกชื่อร้านคาเฟ่');
      return;
    }

    try {
      const existingData = await AsyncStorage.getItem('@cafe_list');
      const cafes = existingData ? JSON.parse(existingData) : [];
      
      const newCafe = {
        id: Date.now().toString(),
        name: name.trim(),
        // ใช้รูปภาพเริ่มต้นจากเน็ต เพื่อให้แอปยังมีการแสดงผลรูปภาพตามโจทย์ข้อ 7
        image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop',
      };

      cafes.push(newCafe);
      await AsyncStorage.setItem('@cafe_list', JSON.stringify(cafes));
      
      Alert.alert('สำเร็จ', 'บันทึกชื่อร้านเรียบร้อยแล้ว');
      setName('');
      navigation.navigate('Home');
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>☕ บันทึกคาเฟ่</Text>
      
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.singleInput}
          placeholder="พิมพ์ชื่อร้านที่นี่..."
          placeholderTextColor="#A1887F"
          value={name}
          onChangeText={setName}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={saveData}>
        <MaterialIcons name="add-business" size={24} color="white" />
        <Text style={styles.buttonText}>บันทึกชื่อร้าน</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFDF5', padding: 25, justifyContent: 'center' },
  header: { fontSize: 26, fontWeight: 'bold', color: '#5D4037', marginBottom: 40, textAlign: 'center' },
  inputWrapper: { marginBottom: 30 },
  singleInput: { 
    backgroundColor: '#FFF', 
    padding: 18, 
    borderRadius: 15, 
    fontSize: 18, 
    borderWidth: 1, 
    borderColor: '#D7CCC8',
    textAlign: 'center', // จัดตัวอักษรให้อยู่ตรงกลางดูสวยขึ้น
    elevation: 2 
  },
  button: { 
    backgroundColor: '#795548', 
    padding: 18, 
    borderRadius: 50, 
    flexDirection: 'row', 
    justifyContent: 'center', 
    alignItems: 'center',
    elevation: 4
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold', marginLeft: 10 }
});