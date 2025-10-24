import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Home } from './home';
import { CountriesService, Country } from '../services/countries.service';
import { provideRouter } from '@angular/router';

class CountriesServiceMock {
  list: Country[] = [
    { name: 'France', nativeName: '', topLevelDomain: [], population: 1, currencies: [], region: 'Europe', languages: [], subregion: '', capital: '', borders: [], flags: { svg: '', png: '' }, alpha3Code: 'FRA' },
    { name: 'Spain', nativeName: '', topLevelDomain: [], population: 1, currencies: [], region: 'Europe', languages: [], subregion: '', capital: '', borders: [], flags: { svg: '', png: '' }, alpha3Code: 'ESP' },
  ];
  getAllCountries() { return of(this.list); }
  searchCountries(search?: string, region?: string) {
    const s = (search ?? '').toLowerCase();
    const r = (region ?? '').toLowerCase();
    return of(this.list.filter(c => (!s || c.name.toLowerCase().includes(s)) && (!r || c.region.toLowerCase() === r)));
  }
}

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [{ provide: CountriesService, useClass: CountriesServiceMock }, provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('creates component and loads countries on init', () => {
    expect(component).toBeTruthy();
    expect(component.fetchedCountries.length).toBe(2);
  });

  it('updates fetchedCountries on search change', () => {
    component.onSearchChange({ search: 'fra', region: 'europe' });
    expect(component.fetchedCountries.map(c => c.name)).toEqual(['France']);
  });
});
