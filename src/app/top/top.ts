import { Component } from '@angular/core';

@Component({
  selector: 'app-top',
  standalone: false,
  templateUrl: './top.html',
  styleUrl: './top.scss',
})
export class Top {
    isactive = false;
 heart(){
 this.isactive = !this.isactive
  
 }

}
