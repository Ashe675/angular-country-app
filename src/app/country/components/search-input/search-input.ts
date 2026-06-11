import { Component, input, output } from '@angular/core';

@Component({
  selector: 'search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {
  placeholder = input<string>('Search');
  searchInput = output<string>();

  onSearch(value: string) {
    if(!value || !value.trim()) return;
    this.searchInput.emit(value);
  }
}
