// Função de adicionar disciplina feita pelas alunas - Ana Júlia e Sofia de Sousa 

// Seleciona elementos do formulário e tabela

const form = document.querySelector('form');
const tbody = document.querySelector('table tbody');

function cadastrarInstituicao(nomeInstituicao, endereco){
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td>${nomeInstituicao}</td>
      <td>${endereco}</td>
      <td>
        <button class="edit">Editar</button>
        <button class="delete">Excluir</button>
      </td>
    `;
  
    // Adiciona eventos aos botões da linha
    tr.querySelector('.delete').addEventListener('click', () => {
      tr.remove(); // Remove a linha da tabela
    });
  
    tr.querySelector('.edit').addEventListener('click', () => {
      // Preenche o formulário com os dados da linha para edição
      document.getElementById('nomeInstituição').value = instituicao;
      document.getElementById('endereco').value = turma;
    
     
  
      // Remove a linha antiga (vai substituir ao salvar)
      tr.remove();
    });
  
    tbody.appendChild(tr); // Adiciona a linha na tabela
  }
  
  // Evento de envio do formulário
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita o envio padrão do formulário
  
    // Pega os valores do formulário
    const nomeInstituicao = document.getElementById('nomeInstituição').value;
    const endereco = document.getElementById('endereco').value;

  
  
    // Adiciona a disciplina na tabela
   cadastrarInstituicao(nomeInstituicao, endereco);
  
    // Limpa o formulário
    form.reset();
  });
  
