import { Component } from '@angular/core';
import { NgIf } from '@angular/common';
import { ThemeService } from '../services/theme.service';
import { RouterLink } from "@angular/router";
@Component({
  selector: 'app-header',
  imports: [NgIf, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(public readonly themeService: ThemeService) {}

  toggleDarkMode() {
    this.themeService.toggleTheme();
  }
}
