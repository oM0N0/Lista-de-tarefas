#  Sistema de Controle de Tarefas

## Descrição

O **TaskFlow** é um sistema simples de gerenciamento de tarefas (to-do list) desenvolvido com **Angular 17 + TypeScript**, com o objetivo de praticar conceitos fundamentais do framework.

A aplicação permite criar, visualizar, editar e excluir tarefas, além de organizá-las por categoria, prioridade e status.


---

##  Funcionalidades

###  Gestão de Tarefas

* Criar nova tarefa
* Listar todas as tarefas
* Editar tarefa existente
* Excluir tarefa (com confirmação)
* Marcar tarefa como concluída / não concluída

###  Filtros e Busca

* Filtrar por categoria (Trabalho, Pessoal, Estudos, Outros)
* Filtrar por prioridade (Alta, Média, Baixa)
* Filtrar por status (Pendentes, Concluídas, Todas)
* Buscar por título ou descrição

###  Dashboard

* Total de tarefas
* Tarefas pendentes
* Tarefas concluídas
* Quantidade por prioridade

---

##  Conceitos Aplicados

*  Components
*  Services
*  Routing
*  Data Binding (ngModel)
*  Diretivas (*ngFor, *ngIf)
*  Estrutura modular
*  CRUD completo

---

##  Estrutura do Projeto

```
src/app/
├── models/
│   └── tarefa.model.ts
├── services/
│   └── tarefa.service.ts
├── pages/
│   ├── dashboard/
│   ├── tarefa-lista/
│   └── tarefa-form/
├── app.routes.ts
```

---

##  Como Rodar o Projeto

###  Pré-requisitos

* Node.js (versão 20.19+ ou 22+)
* Angular CLI instalado

```bash
npm install -g @angular/cli
```

---

### Executando

```bash
# Clonar o repositório
git clone <SEU_LINK_AQUI>

# Entrar na pasta
cd taskflow

# Instalar dependências
npm install

# Rodar o projeto
ng serve
```

---

### Acessar no navegador

```
http://localhost:4200/
```

---

##  Regras de Negócio

* Título obrigatório (mínimo 3 caracteres)
* Categoria obrigatória
* Prioridade obrigatória
* Ao concluir tarefa → registra data de conclusão
* Ao desmarcar → remove data de conclusão
* Exclusão com confirmação

---

##  Tecnologias Utilizadas

* Angular 17
* TypeScript
* HTML5
* CSS3

---

##  Autor

Desenvolvido por **Pedro Lucas**

---

##  Observações

Este projeto foi desenvolvido como atividade prática para fixação de conceitos do Angular, sem uso de backend ou banco de dados.

---
