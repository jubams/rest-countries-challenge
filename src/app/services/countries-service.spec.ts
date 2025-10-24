import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CountriesService, Country } from './countries.service';
import { take } from 'rxjs/operators';

describe('CountriesService', () => {
  let service: CountriesService;
  let httpMock: HttpTestingController;

  const apiMock = [
    {
      name: 'France',
      nativeName: 'France',
      topLevelDomain: ['.fr'],
      population: 67000000,
      currencies: [{ code: 'EUR', name: 'Euro', symbol: '€' }],
      region: 'Europe',
      languages: [{ name: 'French', nativeName: 'Français' }],
      subregion: 'Western Europe',
      capital: 'Paris',
      borders: ['ESP', 'DEU'],
      alpha3Code: 'FRA',
      flags: { svg: 'fr.svg', png: 'fr.png' },
    },
    {
      name: 'Spain',
      nativeName: 'España',
      topLevelDomain: ['.es'],
      population: 47000000,
      currencies: [{ code: 'EUR', name: 'Euro', symbol: '€' }],
      region: 'Europe',
      languages: [{ name: 'Spanish', nativeName: 'Español' }],
      subregion: 'Southern Europe',
      capital: 'Madrid',
      borders: ['FRA'],
      alpha3Code: 'ESP',
      flags: { svg: 'es.svg', png: 'es.png' },
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(CountriesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('loads and maps countries once (caches with shareReplay)', () => {
    let first: Country[] | undefined;
    let second: Country[] | undefined;

    service.getCountries().pipe(take(1)).subscribe((c) => (first = c));
    const req1 = httpMock.expectOne('data.json');
    expect(req1.request.method).toBe('GET');
    req1.flush(apiMock);
    expect(first?.length).toBe(2);
    expect(first?.[0].name).toBe('France');
    expect(first?.[0].flags?.svg).toBe('fr.svg');

    // Second subscription should not trigger another HTTP request
    service.getCountries().pipe(take(1)).subscribe((c) => (second = c));
    httpMock.expectNone('data.json');
    expect(second).toBe(first);
  });

  it('handles HTTP errors by returning an empty list', () => {
    let result: Country[] | undefined;
    service.getCountries().subscribe((c) => (result = c));
    const req = httpMock.expectOne('data.json');
    req.flush('boom', { status: 500, statusText: 'Server Error' });
    expect(result).toEqual([]);
  });

  it('searchCountries filters by name and region', () => {
    let result: Country[] | undefined;
    service.searchCountries('fra', 'europe').subscribe((c) => (result = c));
    const req = httpMock.expectOne('data.json');
    req.flush(apiMock);
    expect(result?.map((c) => c.name)).toEqual(['France']);
  });

  it('getCountryByName matches by name or alpha3Code', () => {
    let byName: Country | null | undefined;
    service.getCountryByName('France').subscribe((c) => (byName = c));
    const req1 = httpMock.expectOne('data.json');
    req1.flush(apiMock);
    expect(byName?.alpha3Code).toBe('FRA');

    let byCode: Country | null | undefined;
    service.getCountryByName('esp').subscribe((c) => (byCode = c));
    // Cached; no new HTTP request
    httpMock.expectNone('data.json');
    expect(byCode?.name).toBe('Spain');
  });

  it('getCountryNameByCode returns country name for code', () => {
    let name: string | null | undefined;
    service.getCountryNameByCode('FRA').subscribe((n) => (name = n));
    const req = httpMock.expectOne('data.json');
    req.flush(apiMock);
    expect(name).toBe('France');
  });
});
