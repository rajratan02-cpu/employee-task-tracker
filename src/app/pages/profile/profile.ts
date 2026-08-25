import { Component, OnInit } from '@angular/core';
import { keycloak } from '../../core/keycloak/keycloak.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile implements OnInit {
  username = '';
  email = '';
  firstName = '';
  lastName = '';
  roles: string[] = [];

  ngOnInit(): void {
    this.username = keycloak.tokenParsed?.['preferred_username'] ?? '';
    this.email = keycloak.tokenParsed?.['email'] ?? '';
    this.firstName = keycloak.tokenParsed?.['given_name'] ?? '';
    this.lastName = keycloak.tokenParsed?.['family_name'] ?? '';

    this.roles = keycloak.realmAccess?.roles ?? [];
  }
}
