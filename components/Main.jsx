import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Dimensions,
  StatusBar,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

const COLORS = {
  background: '#E3F0FF',
  input: '#FFFFFF',
  button: '#FFFFFF',
  userBubble: '#9DD4FF',
  botBubble: '#F0F1F5',
  userText: '#212B36',
  botText: '#212B36',
  title: '#212B36',
  border: '#D8E6F6',
};

const { height } = Dimensions.get('window');

export default function Main() {

  const insets = useSafeAreaInsets();
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: '¡Hola! ¿En qué puedo ayudarte hoy?',
    },
  ]);
  const scrollViewRef = useRef();

  const enviarPregunta = async (pregunta) => {
    // Simulación de llamada a API
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve('Esta es una respuesta simulada del chatbot.');
      }, 1200);
    });
  };

  const handleSend = async () => {
    if (inputText.trim() === '') return;
    const nuevaPregunta = { sender: 'user', text: inputText.trim() };
    setMessages((prev) => [...prev, nuevaPregunta]);
    setInputText('');
    const respuestaBot = await enviarPregunta(nuevaPregunta.text);
    setMessages((prev) => [
      ...prev,
      { sender: 'bot', text: respuestaBot },
    ]);
    scrollViewRef.current?.scrollToEnd({ animated: true });
  };

  const renderMessage = (msg, idx) => (
    <View
      key={idx}
      style={[
        styles.bubble,
        msg.sender === 'user' ? styles.userBubble : styles.botBubble,
      ]}
    >
      <Text
        style={[
          styles.bubbleText,
          msg.sender === 'user' ? styles.userText : styles.botText,
        ]}
      >
        {msg.text}
      </Text>
    </View>
  );

  return (
    <View style={{...styles.container,
        paddingBottom: insets.bottom,
        paddingTop: insets.top}}>
      <View style={styles.header}>
        <StatusBar style="auto" />
        <Text style={styles.title}>Chatbot IA</Text>
      </View>
      <KeyboardAvoidingView
        style={styles.messagesArea}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() =>
            scrollViewRef.current?.scrollToEnd({ animated: true })
          }
        >
          {messages.map(renderMessage)}
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={styles.inputArea}>
        <TextInput
          style={styles.textInput}
          placeholder="Escribe tu pregunta..."
          placeholderTextColor="#8392A7"
          value={inputText}
          onChangeText={setInputText} 
          onSubmitEditing={handleSend}
          returnKeyType="send"
        />
        <TouchableOpacity
          style={styles.sendButton}
          activeOpacity={0.7}
          onPress={handleSend}
        >
          <Text style={styles.sendButtonText}>Enviar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'flex-end'
  },
  header: {
    paddingTop: 40,
    paddingBottom: 20,
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  title: {
    color: COLORS.title,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  messagesArea: {
    flex: 1,
    width: '100%',
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  scrollContent: {
    paddingBottom: 10,
  },
  bubble: {
    maxWidth: '80%',
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
    marginHorizontal: 4,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.userBubble,
    borderTopRightRadius: 2,
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.botBubble,
    borderTopLeftRadius: 2,
  },
  bubbleText: {
    fontSize: 16,
    lineHeight: 22,
  },
  userText: {
    color: COLORS.userText,
  },
  botText: {
    color: COLORS.botText,
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    backgroundColor: COLORS.background,
    borderTopWidth: 1,
    borderColor: COLORS.border,
  },
  textInput: {
    flex: 1,
    backgroundColor: COLORS.input,
    color: COLORS.userText,
    fontSize: 16,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  sendButton: {
    backgroundColor: COLORS.button,
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  sendButtonText: {
    color: COLORS.userText,
    fontWeight: '600',
    fontSize: 16,
  },
});