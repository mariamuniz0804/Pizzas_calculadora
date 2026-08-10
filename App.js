import {View, StyleSheet, TextInput, Button, Alert, Text, Image} from "react-native";
import {useState} from "react";

export default function App() {
    const [nome, setNome] = useState("");
    const [numeropizzas, setNumeropizzas] = useState(0);
    const [resultado, setResultado] = useState("");

  return (
      <View style={css.centraliza}>
          <Text style={css.titulo}>PIZZARIA</Text>
          <Text style={css.texto}> Digite seu nome:</Text>
           <TextInput style={css.botao} placeholder={"Seu nome é..."} />

          <Text>Você está em um rodízio de pizza, faremos a contagem de quantas pizzas vc vai consumir.</Text>

          <Text>{resultado}</Text>

          <Button color={'red'} title={"Número de Pizzas "} onPress={function(){
              setNumeropizzas(numeropizzas + 1)
              var resultado= Number(numeropizzas) + 1;
              setResultado("A soma das pizzas é " + resultado.toString())
          }}/>

          <Image style={css.image} source={require('./assets/pizzaas.png')}/>

      </View>
  )

 }

  const css = StyleSheet.create({
    centraliza: {
      flex:1,
      justifyContent:'center',
      alignItems:'center',
      backgroundColor:'#ffffff',
      paddingHorizontal:10,
      paddingVertical:20,
    },

  image:{
        width: 350,
        height: 350
  },


    titulo:{
          fontSize: 40,
          textAlign: 'center',
          color: '#f80a0a',
          fontWeight: 'bold',
      },

    display:{
          display: 'flex',
      },

    botao:{
          fontSize: 20,
          color: '#f80a0a',
          textAlign: 'center',
          fontWeight: 'bold',
      },

    container:{
        flex: 1
  },

    margembottom: {
        marginBottom:30,
  }

  })