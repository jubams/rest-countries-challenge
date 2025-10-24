import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, map, Observable, of, share, shareReplay, tap } from 'rxjs';
import { errorContext } from 'rxjs/internal/util/errorContext';

export type Country = {
  name: string;
  nativeName: string;
  topLevelDomain: string[];
  population: number;
  currencies: { code?: string; name: string; symbol?: string }[];
  region: string;
  languages: { name: string; nativeName?: string }[];
  subregion: string;
  capital: string;
  borders: string[];
  flags?: { svg: string; png: string };
  alpha3Code?: string;
};

type CountryApi = {
  name?: string;
  nativeName?: string;
  topLevelDomain?: string[];
  population?: number;
  currencies?: { code?: string; name?: string; symbol?: string }[];
  region?: string;
  languages?: { name?: string; nativeName?: string }[];
  subregion?: string;
  capital?: string;
  borders?: string[];
  alpha3Code?: string;
  flags?: { svg?: string; png?: string };
};

function toCountry(api: CountryApi): Country {
  return {
    name: api.name ?? '',
    nativeName: api.nativeName ?? '',
    topLevelDomain: api.topLevelDomain ?? [],
    population: api.population ?? 0,
    currencies: (api.currencies ?? []).map((c) => ({
      code: c.code,
      name: c.name ?? '',
      symbol: c.symbol,
    })),
    region: api.region ?? '',
    languages: (api.languages ?? []).map((l) => ({
      name: l.name ?? '',
      nativeName: l.nativeName,
    })),
    subregion: api.subregion ?? '',
    capital: api.capital ?? '',
    borders: api.borders ?? [],
    alpha3Code: api.alpha3Code,
    flags: api.flags
      ? {
          svg: api.flags.svg ?? '',
          png: api.flags.png ?? '',
        }
      : undefined,
  };
}

@Injectable({
  providedIn: 'root',
})
export class CountriesService {
  private all$: Observable<Country[]> | null = null;

  constructor(private http: HttpClient) {}

  refresh(): void {
    this.all$ = null;
  }

  getCountries(): Observable<Country[]> {
    if (!this.all$) {
      this.all$ = this.http.get<Country[]>('data.json').pipe(
        map((list) => (list ?? []).map(toCountry)),
        catchError((error) => {
          console.error('Error fetching countries data:', error);
          return of<Country[]>([]);
        }),
        shareReplay(1)
      );
    }
    return this.all$;
  }

  searchCountries(name?: string, region?: string) {
    const searchName = (name ?? '').trim().toLowerCase();
    const searchRegion = (region ?? '').trim().toLowerCase();

    return this.getCountries().pipe(
      map((countries) =>
        countries.filter((country) => {
          const matchName = searchName ? country.name.toLowerCase().includes(searchName) : true;
          const matchRegion = searchRegion ? country.region.toLowerCase() === searchRegion : true;
          return matchName && matchRegion;
        })
      )
    );
  }

  getAllCountries(): Observable<Country[]> {
    return this.getCountries();
  }

  getCountryByName(name: string): Observable<Country | null> {
    const searchName = name.trim().toLowerCase();
    return this.getCountries().pipe(
      map((countries) => {
        const foundedCountry = countries.find(
          (country) =>
            country.name.toLowerCase() === searchName ||
            country.alpha3Code?.toLowerCase() === searchName
        );
        return foundedCountry ?? null;
      })
    );
  }

  getCountryNameByCode(code: string): Observable<string | null> {
    const searchCode = code.trim().toLowerCase();
    return this.getCountries().pipe(
      map((countries) => {
        const foundedCountry = countries.find(
          (country) => country.alpha3Code?.toLowerCase() === searchCode
        );
        return foundedCountry ? foundedCountry.name : null;
      })
    );
  }
}
