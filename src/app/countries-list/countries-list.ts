import { Component, Input } from '@angular/core';
import { Country } from '../services/countries.service';
import { CountryCard } from '../country-card/country-card';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-countries-list',
  imports: [CountryCard, NgFor],
  templateUrl: './countries-list.html',
  styleUrl: './countries-list.css',
})
export class CountriesList {
  @Input({ required: true }) countries!: Country[];
}
