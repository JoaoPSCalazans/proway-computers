import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-contato',
  templateUrl: './contato.component.html',
  styleUrls: ['./contato.component.css']
})
export class ContatoComponent implements OnInit {

  formControl = this.fb.group({
    nome:["",[
      Validators.minLength(4),
      Validators.required
    ]],
    assunto:["",[
      Validators.minLength(10),
      Validators.required
    ]],
    tel:["",[
      Validators.minLength(11),
      Validators.required
    ]],
    email:["",[
      Validators.email,
      Validators.required
    ]],
    menssagem:["",[
      Validators.minLength(20),
      Validators.required
    ]]
  })

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
  }

  enviar(){
    alert("Messagem enviada!")
    this.formControl.reset()
    }

}
