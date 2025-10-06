import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Home } from './components/home/home';
import { Profile } from './components/profile/profile';
import {  HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing-module';



@NgModule({
  declarations: [
    App,
    Login,
    Register,
    Home,
    Profile
  ],
  imports: [
    
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule
  
  ],
  bootstrap: [App]
})
export class AppModule { }