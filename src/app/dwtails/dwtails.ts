import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-dwtails',
  standalone: false,
  templateUrl: './dwtails.html',
  styleUrl: './dwtails.scss',
})
export class Dwtails {



  name!:string;
  price!:number;
  img!:string;

  constructor(private route: ActivatedRoute) {
    const params = this.route.snapshot.queryParams;
    this.name = params["name"];
    this.price = +params["price"];
    this.img = params["img"]
  }
counter= 0;
  increment(){
   this.counter ++;
  }

  decrement(){
    this.counter --;
  }
}
