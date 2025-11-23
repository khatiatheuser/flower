import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Top } from './top/top';
import { Nav } from './nav/nav';
import { Home } from './home/home';
import { Footer } from './footer/footer';
import { Shop } from './shop/shop';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Dwtails } from './dwtails/dwtails';
import { Product } from './product/product';

@NgModule({
  declarations: [
    App,
    Top,
    Nav,
    Home,
    Footer,
    Shop,
    About,
    Contact,
    Dwtails,
    Product
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
