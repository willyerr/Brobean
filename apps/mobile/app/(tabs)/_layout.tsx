import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../src/theme';
const icons:Record<string,string>={index:'⌂',beans:'◉',brew:'＋',recipes:'▤',profile:'☰'};
export default function TabLayout(){
 return <Tabs screenOptions={({route})=>({headerShown:false,tabBarActiveTintColor:colors.coffee,tabBarInactiveTintColor:colors.muted,
  tabBarStyle:{height:78,paddingTop:9,paddingBottom:15,backgroundColor:'#FFFEFC',borderTopColor:colors.line},
  tabBarLabelStyle:{fontSize:10,fontWeight:'700'},tabBarIcon:({color})=><Text style={{fontSize:21,color}}>{icons[route.name]}</Text>})}>
  <Tabs.Screen name="index" options={{title:'Home'}}/>
  <Tabs.Screen name="beans" options={{title:'Beans'}}/>
  <Tabs.Screen name="brew" options={{title:'Brew'}}/>
  <Tabs.Screen name="recipes" options={{title:'Recipes'}}/>
  <Tabs.Screen name="profile" options={{title:'Profile'}}/>
 </Tabs>;
}
