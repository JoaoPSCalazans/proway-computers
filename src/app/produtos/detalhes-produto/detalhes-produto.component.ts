import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CarrinhoService } from 'src/app/carrinho.service';
import { IProductCarrinho, IProduto} from 'src/app/produtos';
import { ProdutosService } from 'src/app/produtos.service';
import { SnackBarService } from 'src/app/snack-bar.service';

@Component({
  selector: 'app-detalhes-produto',
  templateUrl: './detalhes-produto.component.html',
  styleUrls: ['./detalhes-produto.component.css']
})
export class DetalhesProdutoComponent implements OnInit {

  produto: IProduto | undefined;
  quantidade = 1;


  constructor(
    private route: ActivatedRoute,
    private service: ProdutosService,
    private snackBarService: SnackBarService,
    private carrinhoService: CarrinhoService
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(param =>{
     this.produto = this.service.getOne(Number(param.get("id")));
    })
  }

  adicionar(){
    this.snackBarService.message("Adicionado ao carrinho");
    const produto: IProductCarrinho = {
      ...this.produto!,
      quantidade: this.quantidade
    }
    this.carrinhoService.adicionarAoCarrinho(produto)
  }
}
 