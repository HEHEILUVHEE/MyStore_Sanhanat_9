// File: ./components/ProductCard.js

import { Text, View, TouchableOpacity, Image } from 'react-native';
import React from 'react';

// 1. กำหนด Interface สำหรับ Props (TypeScript)
interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  description?: string; // คำอธิบายสินค้า (เป็นทางเลือก)
  onPress: () => void; // ฟังก์ชันเมื่อกดการ์ด
}

// ใช้การ Destructure Props เพื่อให้โค้ดสะอาดขึ้น
const ProductCard: React.FC<ProductCardProps> = ({ 
    name, 
    price, 
    image, 
    description,
    onPress 
}) => {
    
    // จัดรูปแบบราคาเป็นสกุลเงินบาท
    const formattedPrice = `฿${price.toLocaleString('th-TH', { 
        minimumFractionDigits: 2, 
        maximumFractionDigits: 2 
    })}`;

    return (
        // 2. เพิ่ม onPress prop
        <TouchableOpacity 
            className='bg-white rounded-xl p-4 mb-4 shadow-md' 
            onPress={onPress}
        >
            <View className='flex-row'>
                <Image 
                    className="w-20 h-20 rounded-lg object-cover" 
                    source={{ uri: image }}
                />
                
                <View className='flex-1 ml-4 justify-center'>
                    
                    {/* ชื่อสินค้า */}
                    <Text className='text-lg font-bold text-gray-800' numberOfLines={1}>
                        {name}
                    </Text>
                    
                    {/* คำอธิบายสั้น ๆ */}
                    {description && (
                        <Text className='text-xs text-gray-500 mt-1' numberOfLines={2}>
                            {description}
                        </Text>
                    )}

                    {/* 3. ราคาที่จัดรูปแบบแล้ว */}
                    <Text className='text-xl font-extrabold text-green-600 mt-2'>
                         {formattedPrice}
                    </Text>

                </View>
            </View>
        </TouchableOpacity>
    )
}

export default ProductCard;