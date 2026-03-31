import { Component, inject, resource, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { firstValueFrom, of } from 'rxjs';

import { SearchInputComponent } from "../../components/search-input/search-input.component";
import { CountryListComponent } from "../../components/country-list/country-list.component";
import { CountryService } from '../../services/country.service';


@Component({
  selector: 'app-by-capital-page',
  imports: [SearchInputComponent, CountryListComponent],
  templateUrl: './by-capital-page.component.html',
})
export class ByCapitalPageComponent { 

  countryService = inject(CountryService);
  query = signal('');

  countryResource = rxResource({
    params: () => ({query: this.query()}),
    stream:({params}) => {
      if (!params.query) return of([]);
      // return await firstValueFrom  (
        return this.countryService.searchByCapital(params.query)
      // )
    }
  })

  
// // version 2
//   countryResource = resource({
//     params: () => ({query: this.query()}),
//     loader: async({params}) => {
//       if (!params.query) return [];
//       return await firstValueFrom  (
//         this.countryService.searchByCapital(params.query)
//       )
//     }
//   })

// // version 1
  // isLoading = signal(false)
  // isError = signal<string|null>(null)
  // countries = signal<Country[]>([])

  // onSearch(query: string){
  //   if (this.isLoading()) return;

  //   this.isLoading.set(true)
  //   this.isError.set(null)
  //   this.CountryService.searchByCapital(query)
  //     .subscribe({
  //       next:(countries) => {
  //         this.isLoading.set(false)
  //         this.countries.set(countries)
  //       },
  //       error: (err) => {
  //         console.log(err)
  //         this.isLoading.set(false)
  //         this.countries.set([])
  //         this.isError.set(err)

  //       },
  //     })
  // }
}
