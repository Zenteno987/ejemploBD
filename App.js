//  Importación de módulos necesarios
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TextInput, Button, Alert } from 'react-native';
import { getFirestore, collection, getDocs, addDoc } from 'firebase/firestore';
import appFirebase from './credenciales';

// Inicialización de Firestore
const db = getFirestore(appFirebase);

// 🏷️ Componente principal de la app
export default function App() {
  // 🏷️ Estados para mostrar usuarios y capturar datos del formulario
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState('');
  const [pasatiempo, setPasatiempo] = useState('');

  // 🏷️ Función para obtener usuarios desde Firestore
  const obtenerUsuarios = async () => {
    try {
      const consulta = await getDocs(collection(db, 'usuarios'));
      const datos = consulta.docs.map(doc => {
        const data = doc.data();
        console.log('Documento recibido:', data);
        return {
          id: doc.id,
          nombre: typeof data.nombre === 'string' ? data.nombre : 'Sin nombre',
          pasatiempo: typeof data.pasatiempo === 'string' ? data.pasatiempo : 'Sin pasatiempo'
        };
      });
      setUsuarios(datos);
    } catch (error) {
      console.error('Error al obtener usuarios:', error.message);
    }
  };

  // 🏷️ Función para agregar un nuevo usuario a Firestore
  const agregarUsuario = async () => {
    try {
      await addDoc(collection(db, 'usuarios'), {
        nombre: nombre,
        pasatiempo: pasatiempo,
      });
      setNombre('');
      setPasatiempo('');
      obtenerUsuarios();
    } catch (error) {
      Alert.alert('Error', 'No se pudo agregar el usuario: ' + error.message);
    }
  };

  // 🏷️ Hook para ejecutar la carga inicial de usuarios
  useEffect(() => {
    obtenerUsuarios();
  }, []);

  // 🏷️ Renderizado de la interfaz
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Usuarios Firebase</Text>

      {/* 🏷️ Formulario para agregar usuario */}
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Pasatiempo"
        value={pasatiempo}
        onChangeText={setPasatiempo}
      />
      <Button title="Agregar Usuario" onPress={agregarUsuario} />

      {/* 🏷️ Lista de usuarios debajo del formulario */}
      <View style={styles.listaUsuarios}>
        {usuarios.length === 0 ? (
          <Text style={styles.item}>No hay usuarios registrados</Text>
        ) : (
          usuarios.map((usuario) => (
            <Text key={usuario.id} style={styles.item}>
              {usuario.nombre} - {usuario.pasatiempo}
            </Text>
          ))
        )}
      </View>
    </ScrollView>
  );
}

// 🏷️ Estilos para la interfaz
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#fff',
    alignItems: 'stretch', // ⬅️ Alinea todo al ancho completo
    justifyContent: 'flex-start', // ⬅️ Comienza desde arriba
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    borderColor: '#ccc',
    borderWidth: 1,
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
  listaUsuarios: {
    marginTop: 30,
  },
  item: {
    fontSize: 18,
    marginBottom: 10,
    textAlign: 'left', // ⬅️ Alineación izquierda
  },
});