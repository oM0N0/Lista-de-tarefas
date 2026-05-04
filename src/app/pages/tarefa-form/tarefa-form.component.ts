import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { TarefaService } from '../../services/tarefa.service';
import { Tarefa, CATEGORIAS, PRIORIDADES } from '../../models/tarefa.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-tarefa-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './tarefa-form.component.html',
  styleUrls: ['./tarefa-form.component.css']
})
export class TarefaFormComponent {

  tarefa: Tarefa = {
    id: 0,
    titulo: '',
    descricao: '',
    categoria: '',
    prioridade: '',
    concluida: false,
    dataCriacao: new Date()
  };

  categorias = CATEGORIAS;
  prioridades = PRIORIDADES;
  modoEdicao = false;

  constructor(
    private service: TarefaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  salvar() {

    if (this.tarefa.titulo.length < 3) {
      alert('Título deve ter pelo menos 3 caracteres');
      return;
    }

    if (!this.tarefa.categoria || !this.tarefa.prioridade) {
      alert('Selecione categoria e prioridade');
      return;
    }

    if (this.modoEdicao) {
      this.service.atualizar(this.tarefa);
      alert('Tarefa atualizada!');
    } else {
      this.service.adicionar(this.tarefa);
      alert('Tarefa criada!');
    }

    this.router.navigate(['/tarefas']);
  }
  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.modoEdicao = true;

      const tarefaEncontrada = this.service.getPorId(Number(id));

      if (tarefaEncontrada) {
        this.tarefa = { ...tarefaEncontrada };
      }
    }
  }
}
