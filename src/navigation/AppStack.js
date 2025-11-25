import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoggedInHomeScreen from '../screens/LoggedInHomeScreen';
import { ChatRoomProvider } from '../context/ChatRoomContext'; 
import MyPageScreen from '../screens/MyPageScreen';

const Stack = createNativeStackNavigator();

const AppStack = () => {
  return (
    <ChatRoomProvider> 
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="LoggedInHome" component={LoggedInHomeScreen} />
        <Stack.Screen name="MyPage" component={MyPageScreen} />
      </Stack.Navigator>
    </ChatRoomProvider>
  );
};

export default AppStack;
