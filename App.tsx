/* eslint-disable react-native/no-inline-styles */
import { StyleSheet, Text, View, FlatList, Image, TextInput, Button } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {

//   const dummy = [
//   { id: 1, name: "Aarav Sharma", image: "https://i.pravatar.cc/150?img=1" },
//   { id: 2, name: "Vivaan Gupta", image: "https://i.pravatar.cc/150?img=2" },
//   { id: 3, name: "Aditya Verma", image: "https://i.pravatar.cc/150?img=3" },
//   { id: 4, name: "Krishna Patel", image: "https://i.pravatar.cc/150?img=4" },
//   { id: 5, name: "Ishaan Singh", image: "https://i.pravatar.cc/150?img=5" },
//   { id: 6, name: "Rohan Mehta", image: "https://i.pravatar.cc/150?img=6" },
//   { id: 7, name: "Arjun Nair", image: "https://i.pravatar.cc/150?img=7" },
//   { id: 8, name: "Kabir Joshi", image: "https://i.pravatar.cc/150?img=8" },
//   { id: 9, name: "Neha Kapoor", image: "https://i.pravatar.cc/150?img=9" },
//   { id: 10, name: "Ananya Das", image: "https://i.pravatar.cc/150?img=10" },
//   { id: 11, name: "Priya Reddy", image: "https://i.pravatar.cc/150?img=11" },
//   { id: 12, name: "Sneha Iyer", image: "https://i.pravatar.cc/150?img=12" },
//   { id: 13, name: "Rahul Choudhary", image: "https://i.pravatar.cc/150?img=13" },
//   { id: 14, name: "Kunal Jain", image: "https://i.pravatar.cc/150?img=14" },
//   { id: 15, name: "Pooja Mishra", image: "https://i.pravatar.cc/150?img=15" },
//   { id: 16, name: "Siddharth Roy", image: "https://i.pravatar.cc/150?img=16" },
//   { id: 17, name: "Meera Kulkarni", image: "https://i.pravatar.cc/150?img=17" },
//   { id: 18, name: "Amit Tiwari", image: "https://i.pravatar.cc/150?img=18" },
//   { id: 19, name: "Nisha Yadav", image: "https://i.pravatar.cc/150?img=19" },
//   { id: 20, name: "Vikram Malhotra", image: "https://i.pravatar.cc/150?img=20" }
// ];




  // const [input, setInput] = useState('')
  // const [result, setResult] = useState('')

  // const handleBtn = () => {
  //   setResult(input);
  //   setInput('');
  // }



  

return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text} >App</Text>

      
      {/* <FlatList 
        data={dummy}

        renderItem={({ item })=>(
          <View style={{padding:5, gap: 5}}>
            <Image source={{uri: item.image}} style={{ width:100, height:100}} />
            <Text>{item.name}</Text>
          </View>
        )}

        keyExtractor={item => item.id}    // for unique identity

        ItemSeparatorComponent={<View style={{ gap:10 }} />}
        numColumns={2}
        columnWrapperStyle={{ gap: 10 }}  // justifyContent="space-evenly"

        // extraData={}     // if anything changes then the visible portion will re-render
        // horizomtal       // to make items horizontal
      /> */}





      {/* <TextInput  
        placeholder='Enter here...'
        style={styles.input}
        value={input}
        onChangeText={(e) => setInput(e)}

        // some extra properties
        multiline           // it allows long text in multiple lines
        numberOfLines={1}   // it hide the text to fit in one line
      />
      <Button title='Submit' onPress={handleBtn} />
      <Text>Result: {result}</Text> */}




    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height:"100%",
    padding: 10
  },
  text: {
    fontSize: 25,
    fontWeight: "bold",
  },
  input: {
    paddingHorizontal: 8,
    paddingVertical: 12,
  }
})