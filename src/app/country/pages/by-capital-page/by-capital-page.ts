import { Component } from '@angular/core';
import { SearchInput } from "../../components/search-input/search-input";

@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInput],
  templateUrl: './by-capital-page.html',
})
export class ByCapitalPage {
  
  onSearch(value: string) {
    console.log({ value });
  }



}
