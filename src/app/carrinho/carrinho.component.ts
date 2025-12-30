import { Component, OnInit } from '@angular/core';
import { IProductCarrinho } from '../produtos';
import { CarrinhoService } from '../carrinho.service';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css']
})
export class CarrinhoComponent implements OnInit {

  carrinho: IProductCarrinho[]= []
 
  /*
  Minha intenção de mudar alguns metodos e 
  de deixar cada parte com uma responsabilidade como:
  - O html não precisa ter acesso ao service mais sim ao component
  - update: ele e usado para quando haver a modificação da quantidade
  de um item ele altere no localStorage
  - total: a regra de como isso vai ser calculado não
  e obrigação do component mais sim do service
  */

  constructor(
    private service: CarrinhoService
  ) { }

  ngOnInit(): void {
    this.carrinho = this.service.obtemCarrinho()
  }

  updateItem(item: IProductCarrinho){
    this.service.updateItem(item)
  }

  total(){
    return this.service.total()
  }

  remove(id: number){
    this.carrinho = this.carrinho.filter(p => p.id != id)
    this.service.removeIten(id);
  }
  
  comprar(){
    alert("Compra finalizada")
     this.carrinho = []
     this.service.limparCarrinho()
  }

}
