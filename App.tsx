// File: App.js

import products from "./data"; // ข้อมูลสินค้า
import ProductCard from "./components/ProductCard"; // Component สินค้าที่ปรับปรุง
import "./global.css"
import { Text, View, ScrollView, Alert, SafeAreaView } from "react-native";

export default function App() {
  // ฟังก์ชันแสดง Alert เมื่อกดที่สินค้า
  const handleProductPress = (productName) => {
    Alert.alert(
      'เพิ่มลงตะกร้า', 
      `คุณต้องการเพิ่ม "${productName}" ลงในตะกร้าหรือไม่?`,
      [
        {
          text: 'ยกเลิก',
          style: 'cancel',
        },
        {
          text: 'ตกลง',
          onPress: () => console.log('Product added!'), // สามารถเพิ่ม logic การเพิ่มสินค้าจริงได้ที่นี่
        },
      ]
    );
  };

  return (
    // ใช้ SafeAreaView เพื่อรองรับรอยบาก (Notch) ด้านบนของหน้าจอ
    <SafeAreaView className="flex-1 bg-gray-50"> 
      
      {/* Header: ส่วนหัวของร้านค้า */}
      <View className="p-4 bg-blue-600 shadow-md">
        <Text className="text-3xl font-extrabold text-white text-center">
          📚 Stationery Star
        </Text>
        <Text className="text-sm font-medium text-blue-200 text-center mt-1">
          อุปกรณ์การเรียนและเครื่องเขียนคุณภาพ
        </Text>
      </View>

      {/* Main Content: รายการสินค้า */}
      <ScrollView className="flex-1 p-4">
        
        {/* หัวข้อรายการสินค้า */}
        <Text className="text-xl font-bold text-gray-700 mt-2 mb-4">
          ✨ สินค้าแนะนำทั้งหมด ({products.length} รายการ)
        </Text>

        {/* List of Products */}
        {products.map((p) => (
          <ProductCard
            key={p.id}
            name={p.name}
            price={p.price}
            image={p.image}
            description={p.description} // ส่ง description เพิ่มเติม
            onPress={() => handleProductPress(p.name)} // เปลี่ยนฟังก์ชัน Alert ให้เป็นมิตรยิ่งขึ้น
          />
        ))}
        
        {/* Spacer at the bottom of ScrollView */}
        <View className="h-20" /> 
      </ScrollView>
    </SafeAreaView>
  );
}