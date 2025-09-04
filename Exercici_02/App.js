import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, TouchableOpacity, Text } from 'react-native';

// Dados movidos para um arquivo separado (simulado aqui)
const generos = [
  'Ação', 'Comédia', 'Drama', 'Terror', 
  'Romance', 'Ficção Científica', 'Animação', 'Aventura'
];

const filmesPorGenero = {
  'Ação': ['John Wick', 'Mad Max: Estrada da Fúria', 'Gladiador'],
  'Comédia': ['As Branquelas', 'Superbad', 'O Âncora'],
  'Drama': ['Forrest Gump', 'O Poderoso Chefão', 'Clube da Luta'],
  'Terror': ['Invocação do Mal', 'Corra!', 'O Iluminado'],
  'Romance': ['Titanic', 'Diário de uma Paixão', 'Como Eu Era Antes de Você'],
  'Ficção Científica': ['Interestelar', 'Matrix', 'Blade Runner 2049'],
  'Animação': ['Toy Story', 'Divertida Mente', 'Shrek'],
  'Aventura': ['Indiana Jones', 'Jurassic Park', 'Piratas do Caribe'],
};

// Componente de botão de gênero
const GeneroButton = ({ genero, isSelected, onToggle }) => (
  <TouchableOpacity
    style={[styles.generoBtn, isSelected && styles.generoBtnAtivo]}
    onPress={() => onToggle(genero)}
  >
    <Text style={[styles.generoText, isSelected && styles.generoTextAtivo]}>
      {genero}
    </Text>
  </TouchableOpacity>
);

// Componente de botão de ação
const ActionButton = ({ title, onPress, variant = 'primary' }) => (
  <TouchableOpacity 
    style={[styles.actionButton, styles[`${variant}Button`]]} 
    onPress={onPress}
  >
    <Text style={[styles.actionButtonText, styles[`${variant}ButtonText`]]}>
      {title}
    </Text>
  </TouchableOpacity>
);

// Componente de resultado
const Resultado = ({ recomendacoes }) => (
  <View style={styles.resultado}>
    <Text style={styles.resultadoTitulo}>Filmes recomendados:</Text>
    {recomendacoes.map((filme, idx) => (
      <Text key={idx} style={styles.resultadoFilme}>• {filme}</Text>
    ))}
  </View>
);

export default function App() {
  const [selecionados, setSelecionados] = useState([]);
  const [recomendacoes, setRecomendacoes] = useState([]);

  const toggleGenero = (genero) => {
    setSelecionados((prev) =>
      prev.includes(genero)
        ? prev.filter((g) => g !== genero)
        : [...prev, genero]
    );
  };

  const gerarRecomendacoes = () => {
    if (selecionados.length === 0) {
      setRecomendacoes(['Selecione pelo menos um gênero para receber recomendações.']);
      return;
    }

    let filmes = [];
    selecionados.forEach((genero) => {
      filmes = [...filmes, ...filmesPorGenero[genero]];
    });
    
    // Embaralhar as recomendações
    const filmesEmbaralhados = filmes.sort(() => 0.5 - Math.random());
    setRecomendacoes(filmesEmbaralhados);
  };

  const limparTudo = () => {
    setSelecionados([]);
    setRecomendacoes([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.icon}>🎬</Text>
        <Text style={styles.title}>Recomendações de Filmes</Text>
        <Text style={styles.subtitle}>Selecione seus gêneros favoritos:</Text>
        
        <ScrollView style={styles.generosContainer}>
          <View style={styles.generosGrid}>
            {generos.map((genero) => (
              <GeneroButton
                key={genero}
                genero={genero}
                isSelected={selecionados.includes(genero)}
                onToggle={toggleGenero}
              />
            ))}
          </View>
        </ScrollView>
        
        <View style={styles.botoesContainer}>
          <ActionButton 
            title="Gerar Recomendações" 
            onPress={gerarRecomendacoes} 
          />
          <ActionButton 
            title="Limpar" 
            onPress={limparTudo} 
            variant="secondary" 
          />
        </View>
        
        {recomendacoes.length > 0 && (
          <Resultado recomendacoes={recomendacoes} />
        )}
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4E2D8',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    backgroundColor: '#FFF8F0',
    borderRadius: 16,
    padding: 24,
    shadowColor: '#6B4226',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C97D60',
  },
  icon: {
    fontSize: 48,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2D4263',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6B4226',
    marginBottom: 16,
    textAlign: 'center',
  },
  generosContainer: {
    maxHeight: 200,
    width: '100%',
    marginBottom: 8,
  },
  generosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  generoBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#C97D60',
    borderWidth: 1,
    borderColor: '#6B4226',
  },
  generoBtnAtivo: {
    backgroundColor: '#2D4263',
    borderColor: '#2D4263',
  },
  generoText: {
    fontSize: 14,
    color: '#FFF8F0',
  },
  generoTextAtivo: {
    color: '#F4E2D8',
    fontWeight: 'bold',
  },
  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    gap: 12,
    marginTop: 16,
    marginBottom: 16,
  },
  actionButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 2,
    flex: 1,
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#b0b0b0',
    borderColor: '#6B4226',
  },
  secondaryButton: {
    backgroundColor: '#C97D60',
    borderColor: '#6B4226',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  primaryButtonText: {
    color: '#6B4226',
  },
  secondaryButtonText: {
    color: '#FFF8F0',
  },
  resultado: {
    width: '100%',
    backgroundColor: '#F0E6DD',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C97D60',
  },
  resultadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2D4263',
    marginBottom: 8,
    textAlign: 'center',
  },
  resultadoFilme: {
    fontSize: 16,
    color: '#6B4226',
    marginBottom: 4,
  },
});