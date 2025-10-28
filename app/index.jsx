import {
  StyleSheet,
  View,
  useColorScheme,
  Platform,
  ScrollView
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Colors } from "../constants/theme";
import Squirtle from '../components/squirtle.jsx'; 
import Pikachu from '../components/pikachu.jsx';
import Charmendar from "../components/charmendar.jsx";
import Grass from '../components/grass.jsx';
import Themetext from '../components/themetext.jsx';


const Index = () => {
  const theme = useColorScheme();
  const selectT = Colors[theme] ?? Colors.light;
  const charmanderData = {
    name: "Charmander",
    image: require("../assets/images/(pokemon)/charmander.png"),
    type: "Fire",
    hp: 39,
    moves: ["Scratch", "Ember"],
    moves1:[ "Growl", "Leer"],
    weaknesses: ["Water", "Rock"],
  };
  const squirtleData = {
    name: "Squirtle",
    image: require("../assets/images/(pokemon)/squirtle.png"), 
    type: "Water",
    hp: 44,
    moves: ["Tackle", "Water Gun"],
    moves1:["Tail Whip", "Withdraw"],
    weaknesses: ["Electric", "Grass"],
  };

  const bulbasaurData = {
    name: "Bulbasaur",
    image: require("../assets/images/(pokemon)/bulbasaur.png"), 
    type: "Grass",
    hp: 45,
    moves: ["Tackle", "Vine Whip" ],
    moves1:["Growl", "Leech Seed"],
    weaknesses: ["Fire", "Ice",],
  };

  const pikachuData = {
    name: "Pikachu",
    image: require("../assets/images/(pokemon)/pikachu.png"), 
    type: "Electric",
    hp: 35,
    moves: ["Quick Attack", "Thunderbolt"],
    moves1:["Tail Whip", "Growl"],
    weaknesses: ["Ground"],
  };


  return (
    <>
    
    <ScrollView>

    <SafeAreaView
      style={[styles.plat, { flex: 1, backgroundColor: selectT.background }]}
      edges={["left", "right", "bottom"]}
    >
      <View
        style={{ flex: 1, backgroundColor: selectT.background, padding: 20 }}
      >
        <Themetext style={ [styles.card, { borderColor: selectT.text }]}>Pokemon World !</Themetext>
        
        <Charmendar {...charmanderData}/>
        <Squirtle {...squirtleData}/>
        <Pikachu {...pikachuData}/>
        <Grass {...bulbasaurData}/>
      </View>
    </SafeAreaView>
    </ScrollView>
    </>

  );
};

export default Index;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 2,
    padding: 16,
    margin: 10,
    fontSize:22,
    fontWeight:'bold',
    textAlign:'center',
  },
  plat: {
    paddingTop: Platform.OS === "android" ? 35 : 0,
  },

  ...Platform.select({
    ios: {
      elevation: 30,
    },
    android: {
      elevation: 10,
    },
  }),
});
