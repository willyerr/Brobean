import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { initDb } from '../src/db';
import { ActivityIndicator, View } from 'react-native';
import { colors } from '../src/theme';
export default function RootLayout() {
  const [ready,setReady]=useState(false);
  useEffect(()=>{initDb().finally(()=>setReady(true));},[]);
  if(!ready) return <View style={{flex:1,alignItems:'center',justifyContent:'center',backgroundColor:colors.bg}}><ActivityIndicator color={colors.coffee}/></View>;
  return <Stack screenOptions={{headerShown:false,contentStyle:{backgroundColor:colors.bg}}}/>;
}
