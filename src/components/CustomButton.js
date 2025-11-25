import {Text, TouchableOpacity} from 'react-native';
import React from 'react';

export default function CustomButton({label, onPress}) {
    return (
      <TouchableOpacity
        onPress={onPress}
        style={{
          backgroundColor: '#5180D8FF',
          padding: 17,
          borderRadius: 10,
          marginBottom: 20,
        }}>
        <Text
          style={{
            textAlign: 'center',
            fontWeight: '700',
            fontSize: 16,
            color: '#fff',
          }}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  }