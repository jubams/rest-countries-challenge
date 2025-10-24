import { Component } from '@angular/core';
import { Header } from '../header/header';
import { Search } from '../search/search';
import { CountriesService, Country } from '../services/countries.service';
import { RouterOutlet } from '@angular/router';
import { CountriesList } from '../countries-list/countries-list';

@Component({
  selector: 'app-home',
  imports: [Header, Search, CountriesList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private countriesService: CountriesService) {}

  fetchedCountries: Country[] = [];

  ngOnInit() {
    this.countriesService.getAllCountries().subscribe((countries: Country[]) => {
      this.fetchedCountries = countries;
    });

    console.log(this.fetchedCountries);
  }

  onSearchChange(searchFilter: { search: string; region: string }) {
    this.countriesService
      .searchCountries(searchFilter.search, searchFilter.region)
      .subscribe((countries: Country[]) => {

        this.fetchedCountries = countries;
        console.log(this.fetchedCountries);
      });
  }
}
