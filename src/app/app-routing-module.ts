import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Shop } from './shop/shop';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Dwtails } from './dwtails/dwtails';

const routes: Routes = [
  {path:"", component:Home},
    {path:"shop", component:Shop},
      {path:"flower", component:Dwtails},
     {path:"about", component:About},
     {path:"contact", component:Contact}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
