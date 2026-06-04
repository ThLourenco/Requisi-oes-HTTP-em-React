import { useState, useEffect } from "react";
import "./App.css";
import { useFetch } from "../hooks/UseFetch";


function App() {

  const url = "http://localhost:3000/products"; //url do json

  //resgatando dados
  const [products, setProducts] = useState([]);

  //Custon hooks
  const {data: items, httpConfig, loading, error} = useFetch(url)


  /*
  COMENTADO POR CONTA DO ESTUDO REFERENTE A CUSTOM HOOKS
 useEffect(() => { //trabalha na renderizaçao do componente
    console.log("Carregou")
    
    async function getData(){
      const res = await fetch(url) //enviando uma requisiçao HTTP para ter um resposta do servidor
      // tornando o objeto um respnse(resposta do servidor)
      const data = await res.json() // res.json() le o corpo da resposta que esta em json e converta para um valor JS
      setProducts(data)
      console.log(data)
    }


    getData();
  },[/* array de depedencias ]) //O array vazio [] diz ao React para executar o efeito apenas na primeira renderização.
  */

  // envios de dados
  const [name, setName] = useState(""); //O valor passado para useState() define como o estado começa quando o componente é criado.
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const product = {
      //obejeto que sera enviado
      name,
      price,
    };

    //refatorando 
    httpConfig(product,"POST")

    {/* 

    const res = await fetch(url, {
      //configurando a requisiçao
      method: "POST", //post criar dados
      headers: {
        //header sao uinformaçoes extras, estou dizendo ao servidor que os dados enviados estao no formato JSON
        "Content-Type": "application/json", //Sem isso alguns servidores não conseguem interpretar corretamente os dados.
      },
      body: JSON.stringify(product), //body é conteudo da requisiçao
      //estou transformando um dado js em string JSON
    });

    // carregamento dinamico
    const addedProduct = await res.json(); //estou pegando uma resposta HTTP convertidaa em objt javaScript
    setProducts((prevProducts) => [...prevProducts, addedProduct]); //pego o estado atual do produto e dps adiono o produto */}
  };

  return (
    <div className="App">
      <h1>HTTP em React</h1>
      {/* Loading */}
      {loading && <p>Carregando ...</p>}
      {/* tratando erros */}
      {error && <p>{error}</p>}
      {/* resgate de dados */}  
      <ul>
        {items && items.map((product) => (
          <li key={product.id}>
            {product.name} - R${product.price}
          </li>
        ))}
      </ul>

      {/* Enviando dados */}
      <div className="add-product">
        <form onSubmit={handleSubmit}>
          <label>
            <span>Nome:</span>{" "}
            {/*O onChange é um evento do React que é disparado quando o valor de um campo muda.*/}
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label>
            <span>Price:</span>
            <input
              type="text"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </label>
          {/* metodo normal do imput<input type="submit" value="Enviar" />*/}

          {/* loading post */}
          {loading && <input type="submit" disabled value="Aguarde"/>}
          {!loading && <input type="submit" value="Enviar"/>}
        </form>
      </div>
    </div>
  );
}

export default App;
