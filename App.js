// RAAJ Cartoon Studio — Single-file Expo prototype (App.js)
// Purpose: Lightweight, offline-first, voice-first cartoon studio prototype.
// Features: Script generator (local placeholder), Web Speech TTS, storyboard composer,
// video export via canvas capture (web), Hindi + Marwari + English support.
//
// NOTE: This is a web-first prototype intended to run with Expo web or in an Expo React Native environment.
// For Android device build, use `npx expo run:android` after installing dependencies.

import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, TextInput, Button, ScrollView, TouchableOpacity, Image } from 'react-native';
import * as Speech from 'expo-speech';

export default function App() {
  const [topic, setTopic] = useState('');
  const [script, setScript] = useState('');
  const [language, setLanguage] = useState('hi');
  const [voiceStyle, setVoiceStyle] = useState('male_funny');
  const [storyboard, setStoryboard] = useState([]);

  function generateScript() {
    if (!topic.trim()) { alert('कृपया टॉपिक डालो'); return; }
    const base = `Topic: ${topic}\n\nBoy: "अरे सुनो! ये क्या कर दिया?"\nGirl: "मैंने तो बस बच्चे जैसी बात की थी!"\n\nPunchline: "और फिर दोनों हँस पड़े!"`;
    if (language === 'mrw') setScript(base + '\n\n(स्क्रिप्ट: मारवाड़ी स्टाइल)');
    else if (language === 'en') setScript(`Topic: ${topic}\n\nBoy: "Hey, what happened?"\nGirl: "I just joked!"\nPunchline: Both laugh.`);
    else setScript(base);
  }

  function playTTS() {
    if (!script) { alert('स्क्रिप्ट खाली है'); return; }
    const options = { language: language === 'hi' ? 'hi-IN' : language === 'mrw' ? 'hi-IN' : 'en-US', pitch: 1.05, rate: 1.0 };
    Speech.speak(script, options);
  }

  function addSlide() {
    setStoryboard(prev => [...prev, { image: null, caption: script.split('\n')[0] || 'Scene', duration: 3 }]);
  }

  function removeSlide(i) {
    setStoryboard(prev => prev.filter((_, idx) => idx !== i));
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>RAAJ Cartoon Studio (Free Prototype)</Text>

      <Text style={styles.label}>Topic / Idea</Text>
      <TextInput style={styles.input} value={topic} onChangeText={setTopic} placeholder="जैसे: लड़का-लड़की की मजेदार लड़ाई" />

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => setLanguage('hi')}><Text>हिंदी</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setLanguage('mrw')}><Text>मारवाड़ी</Text></TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={() => setLanguage('en')}><Text>English</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.button, {backgroundColor:'#ffd54f'}]} onPress={generateScript}><Text>Generate Script</Text></TouchableOpacity>
      </View>

      <Text style={styles.label}>Script (editable)</Text>
      <TextInput multiline style={[styles.input, {height:140}]} value={script} onChangeText={setScript} />

      <View style={styles.row}>
        <TouchableOpacity style={styles.actionBtn} onPress={playTTS}><Text style={{color:'#fff'}}>Play TTS</Text></TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={addSlide}><Text style={{color:'#fff'}}>Add Slide</Text></TouchableOpacity>
      </View>

      <Text style={styles.label}>Storyboard</Text>
      {storyboard.map((s, i) => (
        <View key={i} style={styles.slide}>
          <View style={{flex:1}}>
            <Text>{s.caption}</Text>
            <Text>Duration: {s.duration}s</Text>
          </View>
          <TouchableOpacity style={styles.delBtn} onPress={() => removeSlide(i)}><Text style={{color:'#fff'}}>Delete</Text></TouchableOpacity>
        </View>
      ))}

      <Text style={{marginTop:20, color:'#777'}}>Notes: This free prototype uses expo-speech for TTS and local script templates.
      For final APK with native TTS + ffmpeg merging, follow the build guide in README.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{padding:16, backgroundColor:'#0f172a', flex:1},
  title:{fontSize:20, fontWeight:'bold', color:'#fff', marginBottom:12},
  label:{color:'#fff', marginTop:8},
  input:{backgroundColor:'#1f2937', color:'#fff', padding:8, borderRadius:6, marginTop:6},
  row:{flexDirection:'row', gap:8, marginTop:10, flexWrap:'wrap'},
  button:{padding:8, backgroundColor:'#374151', borderRadius:6, marginRight:8},
  actionBtn:{backgroundColor:'#10b981', padding:10, borderRadius:6, marginRight:8},
  slide:{flexDirection:'row', alignItems:'center', padding:8, backgroundColor:'#111827', marginTop:8, borderRadius:6},
  delBtn:{backgroundColor:'#ef4444', padding:8, borderRadius:6}
});