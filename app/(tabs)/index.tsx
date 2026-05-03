//Added stuff from react native so that I can use their functions such as importing and stuff. 5/3/2026
import { Image } from 'expo-image';
import { StyleSheet, ImageBackground, Text, View } from 'react-native';
import profilePic from '../../assets/images/ProfilePic.jpg';
import background from '../../assets/images/KanLiu.png';

//I added a background but made sure it covered the entire screen and dimmed it so the text and profile picture would be more visible. 5/3/2026
export default function App() {
  return (
    <ImageBackground source={background} style={s.screen} resizeMode="cover">
      <View style={s.overlay}>
      <Image
        source={profilePic}
        style={s.photo}
      />
      <Text style={s.name}>Kirk Francis Gonzalez</Text>
      <Text style={s.bio}>MMA Student · A301</Text>
      </View>
    </ImageBackground>
  );
}

//I added background image and dimming. 5/3/2026
const s = StyleSheet.create({
  screen: { flex:1, width:'100%', height:'100%', alignItems:'center', justifyContent:'center' },
  overlay: { flex:1, width:'100%', height:'100%', alignItems:'center', justifyContent:'center', backgroundColor:'rgba(0,0,0,0.5)' },
  photo:  { width:120, height:120, borderRadius:60 },
  name:   { fontSize:22, fontWeight:'bold', marginTop:12, color:'#dddddd' },
  bio:    { fontSize:14, color:'#dddddd' }
});