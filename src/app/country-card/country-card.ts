import { Component, Input } from '@angular/core';
import { Country } from '../services/countries.service';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-country-card',
  imports: [DecimalPipe, RouterLink],
  templateUrl: './country-card.html',
  styleUrl: './country-card.css',
})
export class CountryCard {
  @Input({ required: true }) country!: Country;
}
