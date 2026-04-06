import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-register',
  imports: [],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  // https://angular.dev/api/core/EventEmitter
  // cierra el componente de registro y vuelve al login
  @Output() close = new EventEmitter<void>();

  closeRegister() {
    this.close.emit();
  }
}
