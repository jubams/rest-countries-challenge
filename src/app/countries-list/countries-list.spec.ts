import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CountriesList } from './countries-list';
import { Country } from '../services/countries.service';
import { provideRouter } from '@angular/router';

describe('CountriesList', () => {
  let component: CountriesList;
  let fixture: ComponentFixture<CountriesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountriesList],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CountriesList);
    component = fixture.componentInstance;
  });

  it('renders a CountryCard for each country', () => {
    const countries: Country[] = [
      { name: 'France', nativeName: '', topLevelDomain: [], population: 1, currencies: [], region: '', languages: [], subregion: '', capital: '', borders: [], flags: { svg: '', png: '' }, alpha3Code: 'FRA' },
      { name: 'Spain', nativeName: '', topLevelDomain: [], population: 1, currencies: [], region: '', languages: [], subregion: '', capital: '', borders: [], flags: { svg: '', png: '' }, alpha3Code: 'ESP' },
    ];
    component.countries = countries;
    fixture.detectChanges();
    const cards = fixture.debugElement.queryAll(By.css('app-country-card'));
    expect(cards.length).toBe(2);
  });
});
