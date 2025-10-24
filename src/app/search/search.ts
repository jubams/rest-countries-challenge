import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  @Output() searchTermChange = new EventEmitter<{ search: string; region: string }>();

  filter = {
    search: '',
    region: '',
  };

  onSearchTermChange() {
    this.searchTermChange.emit(this.filter);
  }
}
