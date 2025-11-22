import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

import {
  Container,
  ContainerInputs,
  Form,
  Input,
  InputLabel,
  Title,
} from "./styles";


import  Button  from "../../components/Button";
import TopBackground from "../../components/TopBackground";

function Home() {
  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  const navigate = useNavigate();

  
  async function registrerNewUser() {
   const data = await api.post('/usuarios', {
    
      email:inputEmail.current.value,
      age: parseInt(inputAge.current.value),
      name:inputName.current.value
    })
    navigate('/lista-de-usuarios')
    console.log(data);

  }





  return (

    <Container>
     <TopBackground />

      <Form>
        <Title>Cadastrar Usuário</Title>


        <ContainerInputs>
        
            <div>
              <InputLabel>
                Nome <span>*</span>
                <Input type="text" placeholder="Nome do usuário" ref={inputName} />
              </InputLabel>
            </div>

            <div>
              <InputLabel>
                Idade <span>*</span>
                <Input type="number" placeholder="Idade do usuário" ref={inputAge} />
              </InputLabel>
            </div>
          
        </ContainerInputs>

        <div style={{ width: "100%" }}>
          <InputLabel>
            Email <span>*</span>
          </InputLabel>
          <Input type="email" placeholder="Email do usuário" ref={inputEmail} />
        </div>


        <Button type="button" onClick={registrerNewUser} theme="primary">Cadastrar Usuário</Button>
      </Form>
      <Button onClick={() => navigate('/lista-de-usuarios')}>Ver Lista de Usuários</Button>


    </Container>


  )
}

export default Home
