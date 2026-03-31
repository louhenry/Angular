import { Component, signal} from '@angular/core'


@Component({
    templateUrl: './counter-page.component.html',
    styles: `
      button{
        padding: 5px;
        margin: 5px 10px;
        width: 75px;
      }
    `
})


export class CounterPageComponent{
  counter = 15;
  counterSignal = signal(15);

  increaseBy (value: number){
    this.counter += value;
    this.counterSignal.update((current) => current+value)
  }

  resetCounter(){
    this.counter = 1;
    this.counterSignal.set(1);
  }
}