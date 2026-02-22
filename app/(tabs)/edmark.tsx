import { Pressable, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

export default function HomeScreen() {
  
  return (
    <View style={{ flex: 1, backgroundColor: '#D2B48C', paddingTop: 10, paddingHorizontal: 20,  }}>
      <Text style={{fontSize:40 }}>------------------------------</Text>
      <Text style={{fontSize:60, fontWeight: 'bold', color: '#black', textAlign: 'center', marginTop: -20}}>W A N T E D</Text>
      <Text style={{fontSize:40, marginTop: -20, }}>------------------------------</Text>
      <Image source={require('../../assets/images/edmark.png')} style={{ width: 155, height: 300, marginTop: 20, borderColor: '#000', borderWidth: 2 }}/>
      <Text style={{color: '#fff', padding: 5, fontSize: 12, textAlign: 'center'}}>
       </Text>
      <View style={{width: 200, height: 300, marginLeft: 160, marginTop: -272, backgroundColor: '#D2B48C', borderColor: '#000', borderWidth: 2, borderRadius: 10,  position: 'absolute', top: 450, left: 20}}>
       <Text style={{color: 'black', padding: 5, fontSize: 12, textAlign: 'center', marginTop: 5}}>DESCRIPTIVE INFORMATION</Text>
      <Text style={{color: 'black', padding: 5, fontSize: 12, textAlign: 'center', marginTop: 5}}>
        I'm edmark c Talingting. I am 20yrs old. Still living in my parents house, no direction but still positive in life. I'm striving to get better and better everyday. I'm the person who reciprocate the behavior of the person I meet.  My hobby lately are watching vlogs, enhancing my skills in software development and playing computer games.</Text>
      </View>
      <Text style={{color: 'black', padding: 5, fontSize: 35 , textAlign: 'center', marginTop: -20, fontStyle: 'italic', }}> D E A D OR A L I V E</Text>
    <View style={{width: 300, height: 50,  backgroundColor: '#000', borderRadius: 10, left: 20,}}>
      <Text style={{color: '#fff', padding: 5, fontSize: 20, textAlign: 'center', marginTop: 5, }}>Edmark C. Talingting</Text>
    </View>
    <View style={{width: 360, height: 150,  backgroundColor: '#D2B48C', borderColor: '#000', borderWidth: 2, borderRadius: 10,  marginTop: 20, alignSelf: 'center'}}>
       <Text style={{color: 'black', padding: 5, fontSize: 20, textAlign: 'center', marginTop: 5}}>Criminal Information</Text>
      <Text style={{color: 'black', padding: 5, fontSize: 12, marginTop: 5, gap: 10,  }}>
        {"▄︻デ══━一Birthday: October 27,2005\n▄︻デ══━一Email: edmarktalingting0@gmail.com\n▄︻デ══━一Phone Number: 09106682418\n▄︻デ══━一Address: 6th street cebu city"}</Text>
      </View>
     
     <Pressable onPress={() => router.push('/board')} style={{ position: 'absolute', top: 760, left: 50  , width: 300, height: 50,  }}>
                  <Text style={{color: 'black', padding: 5, fontSize: 20, textAlign: 'center', marginTop: 5, }}>WANTED BOARD</Text>
                  </Pressable>
    
    </View>
    
  );
}

