import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BehaviorSubject, of } from 'rxjs';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { CountryPage } from './country-page';
import { CountriesService, Country } from '../services/countries.service';

class CountriesServiceMock {
  private france: Country = {
    name: 'France', nativeName: '', topLevelDomain: [], population: 1, currencies: [], region: 'Europe', languages: [], subregion: '', capital: '', borders: ['ESP'], flags: { svg: '', png: '' }, alpha3Code: 'FRA'
  };
  getCountryByName(name: string) { return of(name.toLowerCase() === 'france' ? this.france : null); }
  getCountryNameByCode(code: string) { return of(code === 'ESP' ? 'Spain' : null); }
}

describe('CountryPage', () => {
  let component: CountryPage;
  let fixture: ComponentFixture<CountryPage>;
  const params$ = new BehaviorSubject(convertToParamMap({ name: 'France' }));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountryPage],
      providers: [
        { provide: CountriesService, useClass: CountriesServiceMock },
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: params$.asObservable() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CountryPage);
    component = fixture.componentInstance;
    // Explicitly trigger route load to avoid any timing issues with hooks
    component.loadCountryFromRoute();
    fixture.detectChanges();
  });

  it('creates and loads country from route, then loads borders', () => {
    expect(component).toBeTruthy();
    expect(component.countryName).toBe('France');
    expect(component.countryDetails?.name).toBe('France');
    // fetchBorderCountries should populate translated border names
    expect(component.borders).toContain('Spain');
  });
});
