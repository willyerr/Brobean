import { useCallback, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { useFocusEffect, router } from 'expo-router';
import { Button, Card, Field, Heading, Screen } from '../src/components/ui';
import { colors } from '../src/theme';
import { dataApi } from '../src/api';
import type { Preparation, Parameter } from '../src/types';
export default function Preparations(){
 const [items,setItems]=useState<Preparation[]>([]);const [selected,setSelected]=useState<Preparation|null>(null);const [params,setParams]=useState<Parameter[]>([]);
 const [name,setName]=useState('');const [note,setNote]=useState('');const [form,setForm]=useState(false);const [error,setError]=useState('');
 const load=async()=>{try{setItems(await dataApi.preparations(true));}catch{setError('Cannot load preparation methods.');}};
 useFocusEffect(useCallback(()=>{void load();},[]));
 const detail=async(p:Preparation)=>{setSelected(p);try{setParams(await dataApi.parameters(p.id));}catch{setError('Cannot load parameters.');}};
 const save=async()=>{try{await dataApi.createPreparation({name,note});setForm(false);setName('');setNote('');await load();}catch{setError('Could not save method.');}};
 const archive=(p:Preparation)=>Alert.alert('Archive method?',p.name,[{text:'Cancel',style:'cancel'},{text:'Archive',style:'destructive',onPress:async()=>{try{await dataApi.archivePreparation(p.id);setSelected(null);await load();}catch{setError('Could not archive method.');}}}]);
 return <Screen><Text onPress={()=>router.back()} style={{color:colors.coffee,fontWeight:'700',marginBottom:14}}>← Back</Text><Heading title="Preparation Library" subtitle="Choose and customize how you brew."/>
 {!selected&&!form?<><Button title="+  Add custom method" onPress={()=>setForm(true)}/><FlatList style={{marginTop:16}} data={items} keyExtractor={x=>String(x.id)} renderItem={({item})=><Card><Text onPress={()=>void detail(item)} style={{fontSize:16,fontWeight:'800',color:colors.ink}}>{item.name}  →</Text><Text style={{color:colors.muted,marginTop:5}}>{item.note|| (item.is_builtin?'Built-in method':'Custom method')}</Text><Text style={{fontSize:11,color:colors.accent,fontWeight:'800',marginTop:10}}>{item.is_builtin?'BUILT-IN':'CUSTOM'}{item.archived_at?' · ARCHIVED':''}</Text></Card>}/></>:null}
 {form?<><Field label="Method name *" value={name} onChangeText={setName} placeholder="e.g. V60"/><Field label="Description" value={note} onChangeText={setNote} placeholder="Optional note"/><Button title="Save method" onPress={save}/><View style={{height:10}}/><Button title="Cancel" secondary onPress={()=>setForm(false)}/></>:null}
 {selected?<><Text onPress={()=>setSelected(null)} style={{color:colors.coffee,fontWeight:'700',marginBottom:14}}>← All methods</Text><Card><Text style={{fontSize:19,fontWeight:'800',color:colors.ink}}>{selected.name}</Text><Text style={{color:colors.muted,marginTop:5}}>{selected.note||'Parameters for this method'}</Text>{(['before','during','after'] as const).map(phase=><View key={phase} style={{marginTop:16}}><Text style={{fontWeight:'800',color:colors.coffee,marginBottom:8}}>{phase==='before'?'Before brewing':phase==='during'?'During brewing':'After brewing'}</Text>{params.filter(p=>p.preparation_phase===phase).map(p=><Text key={p.parameter_key} style={{paddingVertical:7,color:colors.ink}}>{p.is_enabled?'●':'○'}  {p.label}{p.unit?` (${p.unit})`:''}</Text>)}</View>)}</Card>{!selected.is_builtin&&!selected.archived_at?<Button title="Archive method" secondary onPress={()=>archive(selected)}/>:null}</>:null}
 {error?<Text style={{color:colors.danger,marginTop:12}}>{error}</Text>:null}
 </Screen>;
}
