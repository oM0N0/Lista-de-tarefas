import { Injectable } from '@angular/core';
import { Tarefa } from '../models/tarefa.model';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {

  private tarefas: Tarefa[] = [
    {
      id: 1,
      titulo: "Estudar Angular",
      descricao: "Revisar Data Binding",
      categoria: "Estudos",
      prioridade: "Alta",
      concluida: false,
      dataCriacao: new Date("2024-04-20")
    },
    {
      id: 2,
      titulo: "Fazer compras",
      descricao: "Arroz, feijão, café",
      categoria: "Pessoal",
      prioridade: "Média",
      concluida: true,
      dataCriacao: new Date("2024-04-21"),
      dataConclusao: new Date("2024-04-22")
    },
    {
      id: 3,
      titulo: "Reunião com time",
      descricao: "Daily às 10h",
      categoria: "Trabalho",
      prioridade: "Alta",
      concluida: false,
      dataCriacao: new Date("2024-04-23")
    },
    {
      id: 4,
      titulo: "Ler documentação TypeScript",
      descricao: "Capítulos 5 e 6",
      categoria: "Estudos",
      prioridade: "Baixa",
      concluida: false,
      dataCriacao: new Date("2024-04-24")
    },
    {
      id: 5,
      titulo: "Ligar para dentista",
      descricao: "Agendar consulta",
      categoria: "Pessoal",
      prioridade: "Média",
      concluida: false,
      dataCriacao: new Date("2024-04-25")
    }
  ];

  getTarefas(): Tarefa[] {
    return this.tarefas;
  }

  adicionar(tarefa: Tarefa) {
    tarefa.id = Date.now();
    this.tarefas.push(tarefa);
  }

  excluir(id: number) {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }

  toggleConclusao(tarefa: Tarefa) {
    tarefa.concluida = !tarefa.concluida;

    if (tarefa.concluida) {
      tarefa.dataConclusao = new Date();
    } else {
      tarefa.dataConclusao = undefined;
    }
  }
  getPorId(id: number): Tarefa | undefined {
    return this.tarefas.find(t => t.id === id);
  }

  atualizar(tarefaAtualizada: Tarefa) {
    const index = this.tarefas.findIndex(t => t.id === tarefaAtualizada.id);
    if (index !== -1) {
      this.tarefas[index] = tarefaAtualizada;
    }
  }

  listar(): Tarefa[] {
    return this.tarefas;
  }

  remover(id: number) {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }
}
