import { Component, OnDestroy } from '@angular/core';
import { CountriesService, Country } from '../services/countries.service';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { DecimalPipe, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-country-page',
  imports: [FormsModule, DecimalPipe, NgFor, RouterLink, NgIf],
  templateUrl: './country-page.html',
  styleUrl: './country-page.css',
})
export class CountryPage implements OnDestroy {
  constructor(private route: ActivatedRoute, private countriesService: CountriesService) {}

  countryName: string | null = null;
  countryDetails: Country | null = null;
  borders: string[] = [];
  private routeSubscription?: Subscription;

  ngOnInit() {
    this.loadCountryFromRoute();
  }

  ngOnDestroy() {
    this.routeSubscription?.unsubscribe();
  }

  loadCountryFromRoute() {
    this.routeSubscription = this.route.paramMap.subscribe((params) => {
      this.countryName = params.get('name');
      if (this.countryName) {
        this.borders = [];
        this.countriesService.getCountryByName(this.countryName).subscribe((country) => {
          this.countryDetails = country;
          this.fetchBorderCountries();
        });
      }
    });
  }

  fetchBorderCountries() {
    if (this.countryDetails?.borders) {
      for (let i = 0; i < this.countryDetails.borders.length; i++) {
        const border = this.countryDetails.borders[i];
        if (border) {
          this.countriesService.getCountryNameByCode(border).subscribe((name) => {
            if (name) {
              this.borders.push(name);
            }
          });
        }
      }
    }
  }
}
