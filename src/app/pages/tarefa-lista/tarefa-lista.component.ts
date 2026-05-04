import { Component } from '@angular/core';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa } from '../../models/tarefa.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tarefa-lista',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './tarefa-lista.component.html',
  styleUrls: ['./tarefa-lista.component.css']
})
export class TarefaListaComponent {

  tarefas: Tarefa[] = [];
  busca: string = '';
  filtroCategoria: string = '';
  filtroPrioridade: string = '';
  filtroStatus: string = '';

  categorias = ['Trabalho', 'Pessoal', 'Estudos', 'Outros'];
  prioridades = ['Alta', 'Média', 'Baixa'];

  constructor(private tarefaService: TarefaService) {}

  ngOnInit() {
    this.tarefas = this.tarefaService.listar();
  }

  excluir(id: number) {
    if (confirm('Tem certeza que deseja excluir?')) {
      this.tarefaService.remover(id);
      this.tarefas = this.tarefaService.listar();
    }
  }

  toggleConclusao(tarefa: Tarefa) {
    if (tarefa.concluida) {
      tarefa.dataConclusao = new Date();
    } else {
      tarefa.dataConclusao = undefined;
    }
  }

  tarefasFiltradas(): Tarefa[] {
    return this.tarefas.filter(t => {

      const matchBusca =
        t.titulo.toLowerCase().includes(this.busca.toLowerCase()) ||
        t.descricao?.toLowerCase().includes(this.busca.toLowerCase());

      const matchCategoria =
        !this.filtroCategoria || t.categoria === this.filtroCategoria;

      const matchPrioridade =
        !this.filtroPrioridade || t.prioridade === this.filtroPrioridade;

      const matchStatus =
        !this.filtroStatus ||
        (this.filtroStatus === 'pendente' && !t.concluida) ||
        (this.filtroStatus === 'concluida' && t.concluida);

      return matchBusca && matchCategoria && matchPrioridade && matchStatus;
    });
  }
}
