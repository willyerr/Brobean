import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View, type TextInputProps, type ViewProps } from 'react-native';
import { colors, spacing } from '../theme';

export function Screen({children, style, ...props}: ViewProps) {
  return <View style={[styles.screen, style]} {...props}>{children}</View>;
}
export function Heading({title, subtitle}: {title:string;subtitle?:string}) {
  return <View style={styles.heading}><Text style={styles.title}>{title}</Text>{subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}</View>;
}
export function Card({children, style, ...props}: ViewProps) {
  return <View style={[styles.card, style]} {...props}>{children}</View>;
}
export function Button({title, onPress, secondary=false, loading=false, disabled=false}: {title:string;onPress:()=>void;secondary?:boolean;loading?:boolean;disabled?:boolean}) {
  return <Pressable accessibilityRole="button" onPress={onPress} disabled={disabled||loading} style={({pressed})=>[styles.button,secondary&&styles.buttonSecondary,(pressed||disabled)&&{opacity:.65}]}>
    {loading?<ActivityIndicator color={secondary?colors.coffee: '#fff'}/>:<Text style={[styles.buttonText,secondary&&styles.buttonTextSecondary]}>{title}</Text>}
  </Pressable>;
}
export function Field({label, ...props}: TextInputProps & {label:string}) {
  return <View style={styles.field}><Text style={styles.label}>{label}</Text><TextInput placeholderTextColor={colors.muted} style={styles.input} {...props}/></View>;
}
export function Pill({label, active=false}: {label:string;active?:boolean}) {
  return <View style={[styles.pill,active&&{backgroundColor:colors.accentSoft}]}><Text style={[styles.pillText,active&&{color:colors.coffee}]}>{label}</Text></View>;
}

const styles=StyleSheet.create({
  screen:{flex:1,backgroundColor:colors.bg,paddingHorizontal:20,paddingTop:14},
  heading:{marginBottom:22}, title:{fontSize:29,fontWeight:'800',color:colors.ink,letterSpacing:-.7},
  subtitle:{fontSize:14,color:colors.muted,marginTop:6,lineHeight:21},
  card:{backgroundColor:colors.surface,borderRadius:20,padding:17,borderWidth:1,borderColor:colors.line,marginBottom:12},
  button:{backgroundColor:colors.coffee,borderRadius:15,minHeight:50,alignItems:'center',justifyContent:'center',paddingHorizontal:18},
  buttonSecondary:{backgroundColor:colors.accentSoft,borderWidth:1,borderColor:'#E8D1C1'},
  buttonText:{color:'#fff',fontWeight:'700',fontSize:15},buttonTextSecondary:{color:colors.coffee},
  field:{marginBottom:14},label:{fontSize:12,fontWeight:'700',color:colors.muted,marginBottom:7,textTransform:'uppercase',letterSpacing:.6},
  input:{backgroundColor:colors.surface,borderWidth:1,borderColor:colors.line,borderRadius:13,paddingHorizontal:14,paddingVertical:13,fontSize:15,color:colors.ink},
  pill:{alignSelf:'flex-start',backgroundColor:colors.cream,paddingHorizontal:10,paddingVertical:6,borderRadius:30},
  pillText:{fontSize:11,color:colors.muted,fontWeight:'700'}
});

export const uiStyles = styles;