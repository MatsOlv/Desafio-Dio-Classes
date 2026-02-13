class heroi{

        constructor(nome , idade , arquetipo){
            this.nome = nome
            this.idade = idade
            this.arquetipo = arquetipo
        }
        atacar () {
             switch(this.arquetipo) {
                case "guerreiro":
                    console.log("O heroi " + this.arquetipo + " atacou usando espada")
                    break
                case "mago":
                    console.log("O heroi "+ this.arquetipo + " atacou usando Magia")
                    break
                case "monge":
                    console.log("O heroi " + this.arquetipo + " atacou usando artes marciais")
                    break
                case "ninja":
                    console.log("O heroi " + this.arquetipo + " atacou usando shurikens")
                    break
            }
        }
        }

let Ryuga = new heroi("Ryuga" , 25 , "guerreiro")

console.log(Ryuga)
Ryuga.atacar()