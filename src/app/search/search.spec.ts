import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Search } from './search';

describe('Search', () => {
  let component: Search;
  let fixture: ComponentFixture<Search>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Search],
    }).compileComponents();

    fixture = TestBed.createComponent(Search);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('creates the component', () => {
    expect(component).toBeTruthy();
  });

  it('emits filter on input and select change', () => {
    let emitted: Array<{ search: string; region: string }> = [];
    component.searchTermChange.subscribe((v) => emitted.push(v));

    const input = fixture.debugElement.query(By.css('input#search')).nativeElement as HTMLInputElement;
    input.value = 'Fra';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    const select = fixture.debugElement.query(By.css('select#filter')).nativeElement as HTMLSelectElement;
    select.value = '' + select.options[2].value; // e.g. Americas is index 2 after placeholder
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();

    expect(emitted.length).toBeGreaterThan(0);
    const last = emitted[emitted.length - 1];
    expect(last.search).toBe('Fra');
    expect(last.region).toBe(select.value);
  });
});
