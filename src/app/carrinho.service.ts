import { Injectable } from '@angular/core';
import { IProductCarrinho } from './produtos';
import { format } from 'node:path/posix';

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  itens: IProductCarrinho[] = [];

  constructor() { }

  obtemCarrinho() {
    this.itens = JSON.parse(localStorage.getItem("carrinho") || "");
    return this.itens
  }
  adicionarAoCarrinho(produto: IProductCarrinho) {
    this.itens.push(produto)
    localStorage.setItem("carrinho", JSON.stringify(this.itens))
  }

  removeIten(id: number) {
    this.itens = this.itens.filter(p => p.id !== id)
    localStorage.setItem("carrinho", JSON.stringify(this.itens))
  }

  limparCarrinho() {
    this.itens = []
    localStorage.clear
  }
  updateItem(item: IProductCarrinho) {
    const index = this.itens.findIndex(p => p.id === item.id);
    if (index !== -1) {
      this.itens[index].quantidade = item.quantidade;
      localStorage.setItem("carrinho", JSON.stringify(this.itens));
    }

  }

  total() {
    return this.itens.reduce((prev, curr) => prev + (curr.preco * curr.quantidade), 0)
  }
}
