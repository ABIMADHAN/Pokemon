import { StyleSheet, Text, ScrollView,View,useColorScheme,Image } from 'react-native'
import {Colors} from '../constants/theme'
import Themetext from '../components/themetext.jsx'
import Charimg from '../assets/images/(pokemon)/charmander.png'
const Charmendar = ({style,name,image,type,hp,moves,weaknesses,moves1,...props}) => {
    const theme = useColorScheme();
      const selectT = Colors[theme] ?? Colors.light;
  return (
    

    <View style={[styles.card, { borderColor: selectT.text }, style]}>
      
      <View style={styles.font}>
        <Themetext style={{fontSize:18,fontWeight:'bold',}}>{name}</Themetext>
        <Themetext style={{fontSize:18,fontWeight:'bold',}}>❤HP : {hp}</Themetext>
      </View>
        <View>
            <Image source={Charimg} style={styles.img}/>
        </View>
        <View>
            <Themetext style={[styles.type]}>🔥  {type}</Themetext>
        </View>
        <View>
            <Themetext style={styles.moves}>MOVES:   ●{moves.join("        ●    ")}</Themetext>
            <Themetext style={styles.moves}>                   ●{moves1.join("             ●    ")}</Themetext>
        </View>
        <View>
            <Themetext style={styles.weak}>WEAKNESS : ●   {weaknesses.join('    ●   ')}</Themetext>
        </View>
    </View>
    
  )
}

export default Charmendar

const styles = StyleSheet.create({
    card: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    margin: 10,
  },
  font:{
    
    flexDirection:'row',
    justifyContent:'space-between'
  },
  img:{
    marginTop:30,
    marginLeft:80,
    marginBottom:20,
    width:180,
    height:200
  },
  type:{
    textAlign:'center',
    borderWidth:1,
    borderColor:'red',
    borderRadius:6,
    alignSelf: 'center',
    fontWeight:'bold',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom:30,
  },
  moves:{
    fontSize:16,
    paddingBottom:10,
    fontWeight:'bold'
  },
  weak:{
    fontWeight:'bold',
    marginTop:15,
    fontSize:16,

  }
})