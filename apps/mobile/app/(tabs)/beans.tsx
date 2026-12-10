import { useCallback, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Button, Card, Field, Heading, Pill, Screen } from '../../src/components/ui';
import { colors } from '../../src/theme';
import { dataApi } from '../../src/api';
import type { Bean } from '../../src/types';

export default function Beans(){
 const [items,setItems]=useState<Bean[]>([]); const [query,setQuery]=useState(''); const [form,setForm]=useState(false);
 const [name,setName]=useState(''); const [roastery,setRoastery]=useState(''); const [origin,setOrigin]=useState(''); const [process,setProcess]=useState(''); const [busy,setBusy]=useState(false); const [error,setError]=useState('');
 const load=async()=>{try{setItems((await dataApi.beans()).filter(x=>!x.archivedAt));setError('');}catch{setError('API belum terhubung. Data cache ditampilkan jika tersedia.');}};
 useFocusEffect(useCallback(()=>{void load();},[]));
 const save=async()=>{if(!name.trim()||!roastery.trim()){setError('Nama kopi dan roastery wajib diisi.');return;}setBusy(true);try{await dataApi.createBean({name:name.trim(),roastery:roastery.trim(),originRegion:origin.trim(),process:process.trim()});setForm(false);setName('');setRoastery('');setOrigin('');setProcess('');await load();}catch(e){setError('Gagal menyimpan. Pastikan API sudah berjalan.');}finally{setBusy(false);}};
 const archive=(bean:Bean)=>Alert.alert('Archive bean?',`Archive ${bean.name}?`,[{text:'Cancel',style:'cancel'},{text:'Archive',style:'destructive',onPress:async()=>{try{await dataApi.archiveBean(bean.id);await load();}catch{setError('Tidak dapat mengarsipkan bean.');}}}]);
 return <Screen><Heading title="Bean Library" subtitle="Keep track of the coffee you have at home."/>
  {!form?<><Field label="Search beans" value={query} onChangeText={setQuery} placeholder="Coffee or roastery name"/><View style={{height:14}}/><Button title="+  Add a bean" onPress={()=>{setForm(true);setError('');}}/>
  <FlatList style={{marginTop:18}} data={items.filter(b=>`${b.name} ${b.roastery} ${b.originRegion??''}`.toLowerCase().includes(query.toLowerCase()))} keyExtractor={b=>String(b.id)} renderItem={({item})=><Card>
   <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'flex-start'}}><View style={{flex:1}}><Text style={{fontSize:17,fontWeight:'800',color:colors.ink}}>{item.name}</Text><Text style={{color:colors.muted,marginTop:4}}>{item.roastery}</Text></View><Pill label={item.process||'Coffee'}/></View>
   <Text style={{color:colors.muted,fontSize:12,marginTop:12}}>{[item.originCountry,item.originRegion,item.variety].filter(Boolean).join(' · ')||'Origin not added'}</Text>
   <Text onPress={()=>archive(item)} style={{color:colors.danger,fontWeight:'700',marginTop:14}}>Archive</Text>
  </Card>}/></>:<>
   <Text style={{fontSize:17,fontWeight:'800',color:colors.ink,marginBottom:16}}>New coffee bean</Text>
   <Field label="Coffee name *" value={name} onChangeText={setName} placeholder="e.g. Gayo Wine Process"/>
   <Field label="Roastery *" value={roastery} onChangeText={setRoastery} placeholder="Roastery name"/>
   <Field label="Origin / region" value={origin} onChangeText={setOrigin} placeholder="e.g. Aceh, Indonesia"/>
   <Field label="Process" value={process} onChangeText={setProcess} placeholder="Washed, natural, honey…"/>
   {error?<Text style={{color:colors.danger,marginBottom:12}}>{error}</Text>:null}
   <Button title="Save bean" onPress={save} loading={busy}/><View style={{height:10}}/><Button title="Cancel" secondary onPress={()=>setForm(false)}/>
  </>}
  {error&&!form?<Text style={{color:colors.danger,marginTop:12}}>{error}</Text>:null}
 </Screen>;
}
