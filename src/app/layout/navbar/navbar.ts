import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  @Output() menuClicked = new EventEmitter<void>();

  toggleMenu(): void {
    this.menuClicked.emit();
  }
}
