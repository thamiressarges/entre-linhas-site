import { render } from "@testing-library/react";
import React, {Component} from "react";
import './style.css';

class App extends Component {
  constructor(props){
    super(props);
    this.state = {
      frase: ''
    };
    this.gerarFrase = this.gerarFrase.bind(this);

    this.frases = [
      "Você pode dormir em meus braços. Durma bem em meus braços como um passarinho... Como uma pequena canção cantada por uma floresta.",
      "Já não sou mais o mesmo, como você também não é. Endureci um pouco, desacreditei muito das coisas, sobretudo das pessoas e suas boas intenções.",
      "Transforma-se o amador na coisa amada, por virtude do muito imaginar, não tenho logo mais que desejar, pois já tenho em mim a parte desejada.",
      "Mas o pior é o súbito cansaço de tudo, parece uma fartura, parece que já se teve tudo e que não se quer mais nada.",
      "Descobri que as pessoas são compostas de camadas e mais camadas de segredos. Você pode achar que as conhece, que as entende, mas seus motivos estão sempre ocultos, enterrados em seus próprios corações. Você nunca as conhecera de verdade, mas às vezes decide confiar nelas.",
      "Não há homem ou mulher que por acaso não se tenha olhado ao espelho e se surpreendido consigo próprio. [...] Alegria de encontrar na figura exterior os ecos da figura interna: ah, então é verdade que eu não me imaginei, eu existo.",
      "Assim, pois, eu afirmo que o amor é dos deuses o mais antigo, o mais honrado e o mais poderoso para aquisição da virtude e da felicidade entre os homens, tanto em sua vida como após sua morte.",
      "Da vida não quero muito. Quero apenas saber que tentei tudo que quis, tive tudo o que pude, amei tudo que valia e perdi apenas o que no fundo, nunca foi meu."
];

  }

  gerarFrase(){
    let state = this.state;
    let numeroAleatorio = Math.floor(Math.random() * this.frases.length);
    state.frase = this.frases[numeroAleatorio];
    this.setState(state);
  }

  render(){
    return(
      <div className="container">
        <h3 className="frase">{this.state.frase}</h3>
        <Botao acaoBtn={this.gerarFrase}/>
      </div>
    );
  }
}

class Botao extends Component {
  render(){
    return(
      <div>
        <button className="btn" onClick={this.props.acaoBtn}>
          <img src={require('./assets/atualizar.png')} className="img-logo"/>
        </button>
      </div>
    );
  }
}

export default App;
