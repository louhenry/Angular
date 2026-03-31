


import { Component, computed, signal } from '@angular/core';
import { UpperCasePipe } from '@angular/common';

@Component({
  templateUrl: './hero-page.Component.html',
  imports: [ UpperCasePipe ]
})

export class HeroPageComponent{
  name = signal('Ironman');
  age = signal(45);

  // getHeroDescription(){
  //   return `${this.name()} - ${this.age()}`
  // }

  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`
    return description;
  });

  capitalizedName = computed(() => this.name().toUpperCase());

  changeAge(){
    this.age.set(50);
  }
  
  changeHero(){
    this.name.set('Spiderman');
    this.age.set(22);
  }

  resetForm(){
    this.name.set('Ironman');
    this.age.set(45);
  }
}