import { Component } from '@angular/core';
import { Flower } from '../../shared/flowers.model';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {


  products:Flower[] = [
    new Flower ("Garden Rose", 67.55, "https://static.wixstatic.com/media/c837a6_3603ffd76bd043fc906f2235bec309f7~mv2.jpg/v1/fill/w_352,h_469,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_3603ffd76bd043fc906f2235bec309f7~mv2.jpg" ),
    new Flower ("Spray Rose", 67.55, "https://static.wixstatic.com/media/c837a6_0c12b986083f43068e9fd609017c2aeb~mv2.jpg/v1/fill/w_352,h_469,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_0c12b986083f43068e9fd609017c2aeb~mv2.jpg"),
    new Flower ("Floribunda Rose", 67.55, "https://static.wixstatic.com/media/c837a6_d7cac48ffbd549029aae49a90c6a6874~mv2.jpg/v1/fill/w_352,h_469,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/c837a6_d7cac48ffbd549029aae49a90c6a6874~mv2.jpg")
  
  ]
}
