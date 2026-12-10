import { useCallback, useState } from 'react';
import { Alert, ScrollView, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Button, Card, Field, Heading, Screen } from '../../src/components/ui';
import { colors } from '../../src/theme';
import { dataApi } from '../../src/api';
import type { Bean, Brew, Preparation, Parameter } from '../../src/types';

export default function BrewScreen(){
 const [beans,setBeans]=useState<Bean[]>([]);const [methods,setMethods]=useState<Preparation[]>([]);const [brews,setBrews]=useState<Brew[]>([]);
 const [beanId,setBeanId]=useState(0);const [methodId,setMethodId]=useState(0);const [rating,setRating]=useState(5);const [note,setNote]=useState('');
 const [params,setParams]=useState<Parameter[]>([]);const [values,setValues]=useState<Record<string,string>>({});const [form,setForm]=useState(false);const [busy,setBusy]=useState(false);const [error,setError]=useState('');
 
const load = async () => {
  try {
    const [b, m, w] = await Promise.all([
      dataApi.beans(),
      dataApi.preparations(),
      dataApi.brews(),
    ]);

    setBeans(b.filter((x) => !x.archivedAt));
    setMethods(m.filter((x) => !x.archived_at));
    setBrews(w);

    if (!beanId && b.length) setBeanId(b[0].id);
    if (!methodId && m.length) setMethodId(m[0].id);
  } catch {
    setError('API belum terhubung.');
  }
};

 const chooseMethod=async(id:number)=>{setMethodId(id);try{setParams(await dataApi.parameters(id));setValues({});}catch{setError('Parameter metode tidak dapat dimuat.');}};
 const save=async()=>{if(!beanId||!methodId){setError('Tambahkan bean dan pilih metode seduh terlebih dahulu.');return;}setBusy(true);try{const payload:Record<string,unknown>={};params.filter(p=>p.is_enabled).forEach(p=>{const raw=values[p.parameter_key];if(raw!==undefined&&raw!=='')payload[p.parameter_key]=p.value_type==='number'||p.value_type==='duration'?Number(raw):raw;});await dataApi.createBrew({beanId,preparationId:methodId,rating,brewedAt:new Date().toISOString(),note,values:payload} as Omit<Brew,'id'>);setForm(false);setNote('');setValues({});await load();}catch{setError('Brew gagal disimpan. Periksa parameter wajib dan koneksi API.');}finally{setBusy(false);}};
 const remove=(id:number)=>Alert.alert('Delete brew?','This action cannot be undone.',[{text:'Cancel',style:'cancel'},{text:'Delete',style:'destructive',onPress:async()=>{try{await dataApi.deleteBrew(id);await load();}catch{setError('Gagal menghapus brew.');}}}]);
 return <Screen><Heading title="Brew Log" subtitle="Remember the details behind every cup."/>
 {!form?<><Button title="+  Record a brew" onPress={()=>{setForm(true);setError('');if(methodId)void chooseMethod(methodId);}}/><ScrollView style={{marginTop:18}}>{brews.map(b=><Card key={b.id}><Text style={{fontSize:16,fontWeight:'800',color:colors.ink}}>Brew #{b.id}  ·  {'★'.repeat(b.rating)}</Text><Text style={{color:colors.muted,marginTop:5}}>{beans.find(x=>x.id===b.beanId)?.name??'Coffee'} · {methods.find(x=>x.id===b.preparationId)?.name??'Method'}</Text><Text style={{color:colors.muted,fontSize:12,marginTop:5}}>{new Date(b.brewedAt).toLocaleString()}</Text>{b.note?<Text style={{color:colors.ink,marginTop:8}}>{b.note}</Text>:null}<Text onPress={()=>remove(b.id)} style={{color:colors.danger,fontWeight:'700',marginTop:12}}>Delete entry</Text></Card>)}</ScrollView></>:<ScrollView keyboardShouldPersistTaps="handled">
 <Text style={{fontWeight:'800',color:colors.ink,marginBottom:8}}>Choose a bean</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginBottom:18}}>{beans.map(b=><Text key={b.id} onPress={()=>setBeanId(b.id)} style={{padding:10,borderRadius:12,overflow:'hidden',backgroundColor:beanId===b.id?colors.accentSoft:'#fff',color:colors.ink}}>{b.name}</Text>)}</View>
 <Text style={{fontWeight:'800',color:colors.ink,marginBottom:8}}>Brewing method</Text><View style={{flexDirection:'row',flexWrap:'wrap',gap:8,marginBottom:18}}>{methods.map(m=><Text key={m.id} onPress={()=>void chooseMethod(m.id)} style={{padding:10,borderRadius:12,overflow:'hidden',backgroundColor:methodId===m.id?colors.accentSoft:'#fff',color:colors.ink}}>{m.name}</Text>)}</View>
 <Text style={{fontWeight:'800',color:colors.ink,marginBottom:8}}>Your rating</Text><View style={{flexDirection:'row',gap:8,marginBottom:16}}>{[1,2,3,4,5].map(n=><Text key={n} onPress={()=>setRating(n)} style={{fontSize:28,color:n<=rating?colors.accent:colors.line}}>★</Text>)}</View>
 {(['before','during','after'] as const).map(phase=><View key={phase}><Text style={{fontSize:14,fontWeight:'800',color:colors.coffee,marginVertical:10}}>{phase==='before'?'Before brewing':phase==='during'?'During brewing':'After brewing'}</Text>{params.filter(p=>p.is_enabled&&p.preparation_phase===phase).map(p=><Field key={p.parameter_key} label={`${p.label}${p.unit?` (${p.unit})`:''}${p.is_required?' *':''}`} value={values[p.parameter_key]??''} onChangeText={v=>setValues(old=>({...old,[p.parameter_key]:v}))} keyboardType={p.value_type==='number'||p.value_type==='duration'?'decimal-pad':'default'} placeholder="Add value"/>)}</View>)}
 <Field label="Tasting notes" value={note} onChangeText={setNote} multiline numberOfLines={3} placeholder="What did you taste? What would you change?"/>
 {error?<Text style={{color:colors.danger,marginBottom:12}}>{error}</Text>:null}
 <Button title="Save brew" onPress={save} loading={busy}/><View style={{height:10}}/><Button title="Cancel" secondary onPress={()=>setForm(false)}/>
 </ScrollView>}
 {error&&!form?<Text style={{color:colors.danger,marginTop:12}}>{error}</Text>:null}
 </Screen>;
}
