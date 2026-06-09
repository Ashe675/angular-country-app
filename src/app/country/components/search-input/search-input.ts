import { Component, output } from '@angular/core';

@Component({
  selector: 'app-search-input',
  imports: [],
  templateUrl: './search-input.html',
})
export class SearchInput {
  
  searchInput = output<string>();

  onSearch(value: string) {
    if(!value || value.trim()) return;
    this.searchInput.emit(value);
  }
}
