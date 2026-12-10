import { useCallback, useState } from 'react';
import { Alert, FlatList, Text, View } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { Button, Card, Field, Heading, Screen } from '../../src/components/ui';
import { colors } from '../../src/theme';
import { deleteRecipe, listRecipes, saveRecipe } from '../../src/db';
import type { Recipe } from '../../src/types';

const blank=()=>({name:'',method:'Pour Over',coffee:'15',water:'250',ratio:'1:16.7',grind:'',temperature:'92',duration:'03:00',steps:'',notes:''});
export default function Recipes(){
 const [items,setItems]=useState<Recipe[]>([]);const [form,setForm]=useState(false);const [editing,setEditing]=useState<string|null>(null);const [draft,setDraft]=useState(blank());const [error,setError]=useState('');
 const load=async()=>setItems(await listRecipes());useFocusEffect(useCallback(()=>{void load();},[]));
 const save=async()=>{if(!draft.name.trim()){setError('Recipe name is required.');return;}const item:Recipe={...draft,name:draft.name.trim(),id:editing??`${Date.now()}`,createdAt:editing?items.find(x=>x.id===editing)?.createdAt??new Date().toISOString():new Date().toISOString()};await saveRecipe(item);await load();setForm(false);setEditing(null);setDraft(blank());setError('');};
 const edit=(r:Recipe)=>{const {id,createdAt,...rest}=r;setEditing(id);setDraft(rest);setForm(true);};
 const remove=(r:Recipe)=>Alert.alert('Delete recipe?',r.name,[{text:'Cancel',style:'cancel'},{text:'Delete',style:'destructive',onPress:async()=>{await deleteRecipe(r.id);await load();}}]);
 return <Screen><Heading title="Recipe Library" subtitle="Keep your favorite recipes close at hand."/>
 {!form?<><Button title="+  Create recipe" onPress={()=>{setDraft(blank());setEditing(null);setForm(true);}}/><FlatList style={{marginTop:18}} data={items} keyExtractor={x=>x.id} ListEmptyComponent={<Card><Text style={{color:colors.muted,lineHeight:21}}>No saved recipes yet. Save a recipe you enjoy and make it again whenever you like.</Text></Card>} renderItem={({item})=><Card><Text style={{fontSize:17,fontWeight:'800',color:colors.ink}}>{item.name}</Text><Text style={{color:colors.muted,marginTop:4}}>{item.method} · {item.coffee}g coffee · {item.water}g water</Text><Text style={{color:colors.muted,fontSize:12,marginTop:5}}>{item.ratio} ratio · {item.temperature}°C · {item.duration}</Text>{item.steps?<Text style={{color:colors.ink,marginTop:10}} numberOfLines={3}>{item.steps}</Text>:null}<View style={{flexDirection:'row',gap:18,marginTop:14}}><Text onPress={()=>edit(item)} style={{fontWeight:'700',color:colors.coffee}}>Edit</Text><Text onPress={()=>remove(item)} style={{fontWeight:'700',color:colors.danger}}>Delete</Text></View></Card>}/></>:<FlatList data={[1]} keyExtractor={x=>String(x)} renderItem={()=> <View>
 <Field label="Recipe name *" value={draft.name} onChangeText={v=>setDraft({...draft,name:v})} placeholder="Morning V60"/>
 <Field label="Method" value={draft.method} onChangeText={v=>setDraft({...draft,method:v})} placeholder="Pour Over"/>
 <View style={{flexDirection:'row',gap:10}}><View style={{flex:1}}><Field label="Coffee (g)" value={draft.coffee} onChangeText={v=>setDraft({...draft,coffee:v})} keyboardType="decimal-pad"/></View><View style={{flex:1}}><Field label="Water (g)" value={draft.water} onChangeText={v=>setDraft({...draft,water:v})} keyboardType="decimal-pad"/></View></View>
 <View style={{flexDirection:'row',gap:10}}><View style={{flex:1}}><Field label="Ratio" value={draft.ratio} onChangeText={v=>setDraft({...draft,ratio:v})}/></View><View style={{flex:1}}><Field label="Temperature °C" value={draft.temperature} onChangeText={v=>setDraft({...draft,temperature:v})} keyboardType="decimal-pad"/></View></View>
 <Field label="Grind size" value={draft.grind} onChangeText={v=>setDraft({...draft,grind:v})}/>
 <Field label="Total time" value={draft.duration} onChangeText={v=>setDraft({...draft,duration:v})}/>
 <Field label="Brewing steps" value={draft.steps} onChangeText={v=>setDraft({...draft,steps:v})} multiline numberOfLines={4}/>
 <Field label="Notes" value={draft.notes} onChangeText={v=>setDraft({...draft,notes:v})} multiline numberOfLines={3}/>
 {error?<Text style={{color:colors.danger,marginBottom:10}}>{error}</Text>:null}
 <Button title="Save recipe" onPress={save}/><View style={{height:10}}/><Button title="Cancel" secondary onPress={()=>setForm(false)}/>
 </View>}/>}
 </Screen>;
}
