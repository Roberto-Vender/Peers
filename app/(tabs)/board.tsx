import { Pressable, Text, View } from 'react-native';
import { Image } from 'react-native';
import { router } from 'expo-router';



export default function MyImages() {
  return (
    <View style={{ width: 400, height: 820 }}>
      <Image 
        source={require('../../assets/images/bountyboard.jpg')} 
        style={{ width: 380, height: 725, marginRight: 10, top: 45, }} 
      />
      <Pressable onPress={() => router.push('/raymund')} style={{ position: 'absolute', top: 200, left: 20  , width: 300, height: 50 }}>
      <Image 
        source={require('../../assets/images/ronron.png')} 
        style={{ width: 80, height: 150, position: 'absolute', borderColor:'black', borderWidth: 1,  }}
      />
      </Pressable>

      <Pressable onPress={() => router.push('/jp')} style={{ position: 'absolute', top: 200, left: 150  , width: 300, height: 50 }}>
      <Image 
        source={require('../../assets/images/jampol.png')} 
        style={{ width: 80, height: 150, position: 'absolute', borderColor:'black', borderWidth: 1,  }}
      />
      </Pressable>

      <Pressable onPress={() => router.push('/edmark')} style={{ position: 'absolute', top: 200, left: 280  , width: 300, height: 50 }}>
      <Image 
        source={require('../../assets/images/ed.png')} 
        style={{ width: 80, height: 150, position: 'absolute', borderColor:'black', borderWidth: 1,  }}
      />
      </Pressable>

      <Pressable onPress={() => router.push('/ian')} style={{ position: 'absolute', top: 355, left: 215  , width: 300, height: 50 }}>
      <Image 
        source={require('../../assets/images/ai.png')} 
        style={{ width: 80, height: 150, position: 'absolute', borderColor:'black', borderWidth: 1,   }}
      />
      </Pressable>

      <Pressable onPress={() => router.push('/boi')} style={{ position: 'absolute', top: 355, left: 85  , width: 300, height: 50, }}>
      <Image 
        source={require('../../assets/images/Bai.png')} 
        style={{ width: 80, height: 150, position: 'absolute', borderColor:'black', borderWidth: 1, }}
      />
      </Pressable>
    
      
    </View>


    
  );
}