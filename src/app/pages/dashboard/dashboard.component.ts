import { Component } from '@angular/core';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa } from '../../models/tarefa.model';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  tarefas: Tarefa[] = [];

  constructor(private tarefaService: TarefaService) {}

  ngOnInit() {
    this.tarefas = this.tarefaService.listar();
  }

  get total() {
    return this.tarefas.length;
  }

  get pendentes() {
    return this.tarefas.filter(t => !t.concluida).length;
  }

  get concluidas() {
    return this.tarefas.filter(t => t.concluida).length;
  }

  get alta() {
    return this.tarefas.filter(t => t.prioridade === 'Alta').length;
  }

  get media() {
    return this.tarefas.filter(t => t.prioridade === 'Média').length;
  }

  get baixa() {
    return this.tarefas.filter(t => t.prioridade === 'Baixa').length;
  }
}
