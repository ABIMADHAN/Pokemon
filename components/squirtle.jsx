import { StyleSheet, View ,ScrollView,useColorScheme,Image} from 'react-native'
import Themetext from '../components/themetext.jsx'
import {Colors} from '../constants/theme.ts'
import squirtleimg from '../assets/images/(pokemon)/squirtle.png'

const Squirtle = ({style,name,image,type,hp,moves,weaknesses,moves1,...props}) => {
    const theme = useColorScheme();
    const selectT = Colors[theme] ?? Colors.light;
  return (
    

    <View style={[styles.card, { borderColor: selectT.text }, style]}{...props}>{props.children}
    <View>

        <Themetext style={styles.font}>{name}                                ❤HP : {hp}</Themetext>
        
    </View>
    <View>
        <Image source={squirtleimg} style={styles.img}/>
    </View>
      <View>
            <Themetext style={[styles.type]}>💧  {type}</Themetext>
        </View>
        <View>
            <Themetext style={styles.moves}>MOVES:   ●{moves.join("        ●    ")}</Themetext>
            <Themetext style={styles.moves}>                   ●{moves1.join("    ●    ")}</Themetext>
        </View>
        <View>
            <Themetext style={styles.weak}>WEAKNESS : ●   {weaknesses.join('    ●   ')}</Themetext>
        </View>
    </View>
    
  )
}

export default Squirtle

const styles = StyleSheet.create({
    card: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    margin: 10,
  },
  font:{
    fontSize:18,
    fontWeight:'bold',
  },
  img:{
    width:200,
    height:210,
    marginTop:30,
    marginLeft:70,
    marginBottom:20
  },
  type:{
    textAlign:'center',
    borderWidth:1,
    borderColor:'#87CEEB',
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