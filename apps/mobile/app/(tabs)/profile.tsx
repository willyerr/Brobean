import { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Button, Card, Field, Heading, Screen } from '../../src/components/ui';
import { colors } from '../../src/theme';
import { api } from '../../src/api';
export default function Profile(){
 const [url,setUrl]=useState(api.defaults.baseURL??'');
 const save=()=>{api.defaults.baseURL=url.trim().replace(/\/$/,'');Alert.alert('API address updated','Restart the app if requests are already in progress.');};
 return <Screen><Heading title="Your space" subtitle="A few settings to keep Brobean working the way you brew."/>
 <Card><Text style={{fontSize:17,fontWeight:'800',color:colors.ink}}>API connection</Text><Text style={{fontSize:13,color:colors.muted,lineHeight:20,marginTop:6,marginBottom:14}}>Use your computer's local network address when testing on a real phone.</Text><Field label="API base URL" value={url} onChangeText={setUrl} autoCapitalize="none" keyboardType="url" placeholder="http://192.168.1.10:3000/api"/><Button title="Save address" onPress={save}/></Card>
 <Card><Text style={{fontSize:17,fontWeight:'800',color:colors.ink}}>Brewing workspace</Text><Text style={{color:colors.muted,marginTop:5,marginBottom:14}}>Manage custom methods and the parameters recorded for each brew.</Text><Button title="Preparation Library" secondary onPress={()=>router.push('/preparations')}/></Card>
 <Card><Text style={{fontSize:17,fontWeight:'800',color:colors.ink}}>About Brobean</Text><Text style={{color:colors.muted,lineHeight:21,marginTop:6}}>A personal coffee journal for beans, brewing experiments, and recipes worth repeating.</Text><Text style={{color:colors.muted,fontSize:12,marginTop:12}}>Mobile preview · Expo</Text></Card>
 </Screen>;
}
