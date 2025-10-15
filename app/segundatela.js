import { View, Text, Button, StyleSheet, FlatList, TextInput, TouchableOpacity } from "react-native";
import { useState, useEffect } from "react";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { db, initDb } from "../data/db";

initDb();

function getFilme() {
  return db.getAllSync('SELECT * FROM filmes');
}

function insertFilme(titulo, genero, ano) {
  db.runSync('INSERT INTO filmes (titulo, genero, ano) VALUES (?, ?, ?)', [titulo, genero, ano]);
}

function deleteFilme(id) {
  db.runSync('DELETE FROM filmes WHERE id = ?', [id]);
}

function getFilmeById(id) {
  const [filmes] = db.getAllSync('SELECT * FROM filmes WHERE id = ?', [id]);
  return filmes;
}

function updateFilme(id, titulo, genero, ano) {
  db.runSync('UPDATE filmes SET titulo = ?, genero = ?, ano = ? WHERE id = ?', [titulo, genero, ano, id]);
}

export default function sqlite() {
  const [titulo, setTitulo] = useState("");
  const [genero, setGenero] = useState("");
  const [ano, setAno] = useState("");
  const [filme, setFilme] = useState([]);
  const [editandoId, setEditandoId] = useState(null);

  function salvarFilme() {
    const campotitulo = titulo.trim();
    const campogenero = genero.trim();
    const campoano = ano.trim();
    if (!campotitulo || !campogenero || !campoano) return;
    insertFilme(campotitulo, campogenero, campoano);
    setTitulo("");
    setGenero("");
    setAno("");
    carregarFilme(); 
  }

  function carregarFilme() {
    setFilme(getFilme());
  }

  function excluirFilme(id) {
    deleteFilme(id);
    carregarFilme();
  }

  function editarFilme(id) {
    const filme = getFilmeById(id);
    if (!filme) return;
    setTitulo(filme.titulo);
    setGenero(filme.genero);
    setAno(filme.ano);
    setEditandoId(id);
  }

  function atualizarFilme() {
    const atttitulo = titulo.trim();
    const attgenero = genero.trim();
    const attano = ano.trim();
    if (!atttitulo || !attgenero || !attano || !editandoId) return;
    updateFilme(editandoId, titulo, genero, ano);
    setTitulo("");
    setGenero("");
    setAno("");
    setEditandoId(null);
    carregarFilme();
  }


  return (
    <SafeAreaView style={estilos.container}>
      <Text style={estilos.titulo}>Meus filmes</Text>

      <View style={estilos.linhaEntrada}>
        <TextInput
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Título"
          style={estilos.campoTexto}
        />

        <TextInput
          value={genero}
          onChangeText={setGenero}
          placeholder="Gênero"
          style={estilos.campoTexto}
        />

        <TextInput
          value={ano}
          onChangeText={setAno}
          placeholder="Ano do filme"
          style={estilos.campoTexto}
          keyboardType="numeric"
        />

        <Button title="Salvar" onPress={salvarFilme} disabled={!!editandoId} />
        <Button title="Atualizar" onPress={atualizarFilme} disabled={!editandoId} />
      </View>

      <Button title="Carregar catálogo" onPress={carregarFilme} />

      <FlatList
        data={filme}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={estilos.itemLinha}>
            <Text style={estilos.textoItem}>- {item.titulo} | {item.genero} | {item.ano}</Text>
            <View style={estilos.acoesLinha}>
              <TouchableOpacity style={estilos.botaoEditar} onPress={() => editarFilme(item.id)}>
                <Text style={estilos.textoBotaoEditar}>Editar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={estilos.botaoExcluir} onPress={() => excluirFilme(item.id)}>
                <Text style={estilos.textoBotaoExcluir}>X</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      <View style={estilos.rodape}>
        <Button title="Início" onPress={() => router.replace("/")} />
      </View>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 16,
    backgroundColor: "#fff",
  },
  titulo: { 
    fontSize: 22, 
    fontWeight: "bold", 
    marginBottom: 16 
  },
  linhaEntrada: { 
    flexDirection: "column", 
    gap: 12, 
    marginBottom: 20 
  },
  campoTexto: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 48,
    fontSize: 16,
  },
  textoItem: { 
    fontSize: 16, 
    paddingVertical: 6 
  },
  itemLinha: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  acoesLinha: {
    flexDirection: "row",
    gap: 8,
  },
  botaoEditar: {
    backgroundColor: "#2563eb",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  textoBotaoEditar: {
    color: "#fff",
    fontWeight: "bold",
  },
  botaoExcluir: {
    backgroundColor: "#dc2626",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 6,
  },
  textoBotaoExcluir: {
    color: "#fff",
    fontWeight: "bold",
  },
  rodape: { 
    flexDirection: "row", 
    gap: 8, 
    marginTop: 24,
    justifyContent: "space-between"
  },
});