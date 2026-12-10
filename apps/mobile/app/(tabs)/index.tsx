import { useCallback, useState } from 'react';
import { ScrollView, Text, View, RefreshControl } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Card, Heading, Pill, Screen, Button } from '../../src/components/ui';
import { colors } from '../../src/theme';
import { dataApi } from '../../src/api';
import type { Bean, Brew } from '../../src/types';

export default function Home(){
 const [beans,setBeans]=useState<Bean[]>([]); const [brews,setBrews]=useState<Brew[]>([]); const [refreshing,setRefreshing]=useState(false); const [offline,setOffline]=useState(false);
 const load=async()=>{setRefreshing(true);try{const [b,w]=await Promise.all([dataApi.beans(),dataApi.brews()]);setBeans(b.filter(x=>!x.archivedAt));setBrews(w);setOffline(false);}catch{setOffline(true);}finally{setRefreshing(false);}};
 useFocusEffect(useCallback(()=>{void load();},[]));
 return <Screen><ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={load}/>}>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:24}}>
   <View><Text style={{fontSize:13,color:colors.muted,fontWeight:'700',letterSpacing:1}}>YOUR COFFEE SPACE</Text><Text style={{fontSize:28,fontWeight:'900',color:colors.ink}}>Good brewing.</Text></View>
   <View style={{backgroundColor:colors.accentSoft,width:44,height:44,borderRadius:15,alignItems:'center',justifyContent:'center'}}><Text style={{fontSize:23}}>☕</Text></View>
  </View>
  {offline?<Pill label="Showing cached data · API offline"/>:<Pill label="YOUR JOURNAL IS READY" active/>}
  <Card style={{backgroundColor:colors.coffeeDark,borderColor:colors.coffeeDark,padding:22,marginTop:16}}>
   <Text style={{color:'#E7C8B2',fontSize:11,fontWeight:'800',letterSpacing:1}}>THE DAILY CUP</Text>
   <Text style={{color:'#fff',fontSize:23,fontWeight:'800',marginTop:9}}>Make every brew count.</Text>
   <Text style={{color:'#E9DAD0',fontSize:13,lineHeight:20,marginTop:6,marginBottom:18}}>Keep your beans, brewing notes, and favorite recipes in one calm place.</Text>
   <Button title="Record a brew  →" onPress={()=>router.push('/(tabs)/brew')}/>
  </Card>
  <Heading title="Your overview" subtitle="A little snapshot of your coffee journey."/>
  <View style={{flexDirection:'row',gap:10}}>
   <Card style={{flex:1}}><Text style={{fontSize:12,color:colors.muted}}>Active beans</Text><Text style={{fontSize:28,fontWeight:'900',color:colors.ink,marginTop:6}}>{beans.length}</Text></Card>
   <Card style={{flex:1}}><Text style={{fontSize:12,color:colors.muted}}>Brew logs</Text><Text style={{fontSize:28,fontWeight:'900',color:colors.ink,marginTop:6}}>{brews.length}</Text></Card>
  </View>
  <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:8,marginBottom:12}}><Text style={{fontSize:19,fontWeight:'800',color:colors.ink}}>Recent brews</Text><Text onPress={()=>router.push('/(tabs)/brew')} style={{color:colors.accent,fontWeight:'700'}}>See all</Text></View>
  {brews.slice(0,3).map(b=><Card key={b.id}><Text style={{fontWeight:'800',fontSize:15,color:colors.ink}}>Brew #{b.id} · {'★'.repeat(b.rating)}</Text><Text style={{color:colors.muted,marginTop:5}}>{new Date(b.brewedAt).toLocaleDateString()}</Text></Card>)}
  {!brews.length&&<Card><Text style={{color:colors.muted,lineHeight:21}}>Your first cup is waiting to be recorded. Start a Brew Log after adding a bean.</Text></Card>}
 </ScrollView></Screen>;
}
