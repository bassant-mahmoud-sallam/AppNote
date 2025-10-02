import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchpipe'
})
export class SearchpipePipe implements PipeTransform {

  transform(arrayOfObject: any[], searchText:string): any[] {
    return arrayOfObject.filter((obj) =>
      obj.title.toLowerCase().includes(searchText.toLowerCase()));
  }

}
