import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { View } from 'react-native';
import HomeScreen from '../screens/HomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import { ChatRoomProvider } from '../context/ChatRoomContext';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
    return (
                <ChatRoomProvider>
      <View style={{ flex: 1 }}>
                <Stack.Navigator screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="Home" component={HomeScreen} />
                  <Stack.Screen name="Login" component={LoginScreen} />
                  <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
                </Stack.Navigator>
              </View>
              </ChatRoomProvider>
    );
};

export default AuthStack;


//비로그인