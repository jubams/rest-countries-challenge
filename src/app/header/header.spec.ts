import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { Header } from './header';
import { ThemeService } from '../services/theme.service';
import { provideRouter } from '@angular/router';

class ThemeServiceMock {
  private dark = false;
  isDarkModeEnabled() { return this.dark; }
  toggleTheme() { this.dark = !this.dark; }
}

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [{ provide: ThemeService, useClass: ThemeServiceMock }, provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('creates component', () => {
    expect(component).toBeTruthy();
  });

  it('calls ThemeService.toggleTheme on button click', () => {
    const spy = spyOn(TestBed.inject(ThemeService), 'toggleTheme').and.callThrough();
    const btn = fixture.debugElement.query(By.css('button'));
    btn.triggerEventHandler('click');
    expect(spy).toHaveBeenCalled();
  });
});
