import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { CountryCard } from './country-card';
import { Country } from '../services/countries.service';
import { provideRouter } from '@angular/router';

describe('CountryCard', () => {
  let component: CountryCard;
  let fixture: ComponentFixture<CountryCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CountryCard],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(CountryCard);
    component = fixture.componentInstance;
  });

  it('renders country info', () => {
    const country: Country = {
      name: 'France',
      nativeName: 'France',
      topLevelDomain: ['.fr'],
      population: 67000000,
      currencies: [{ name: 'Euro' }],
      region: 'Europe',
      languages: [{ name: 'French' }],
      subregion: 'Western Europe',
      capital: 'Paris',
      borders: [],
      flags: { svg: 'fr.svg', png: 'fr.png' },
      alpha3Code: 'FRA',
    };
    component.country = country;
    fixture.detectChanges();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.textContent).toContain('France');
    expect(el.textContent).toContain('Population:');
    expect(el.textContent).toContain('Europe');
    expect(el.textContent).toContain('Paris');
    const img = fixture.debugElement.query(By.css('img')).nativeElement as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('fr.svg');
    expect(img.getAttribute('alt')).toContain('France');
  });
});
