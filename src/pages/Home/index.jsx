import "./style.css";
import { Delete } from "@mui/icons-material";
import api from '../../services/api'
import { useEffect } from "react";

function Home() {
  let users = []

  async function getUsers(){
    users = await api.get('/usuarios')
  }
  useEffect(() => {
    getUsers()
  }, [])


  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input placeholder="Nome" name="nome" type="text" />
        <input placeholder="Idade" name="idade" type="number" />
        <input placeholder="Email" name="email" type="email" />
        <button type="button">Cadastrar</button>
      </form>
      {users.map((user) => (
        <div className="card" key={user.id}>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade:<span> {user.age}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <Delete className="button"></Delete>
        </div>
      ))}
    </div>
  );
}

export default Home;
