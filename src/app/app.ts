import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-app');
}



/*

Angular Creating project  all required commands
===============================================

Check node and npm version
---------------------------
node -v
npm -v


Install Angular CLI
---------------------------
npm install -g @angular/cli



Check Angular CLI version
--------------------------
ng version



Create a new Angular project
----------------------------
ng new project-name



Navigate to project directory
------------------------------
cd projct-name



Run the application
--------------------
ng serve

http://localhost:4200




Create new component
--------------------
ng generate component component-name



Create new one more component
-----------------------------
ng generate component component-name 



Create new module
-----------------
ng generate module module-name


Create new service
------------------
ng generate service service-name


Create new directive
--------------------
ng generate directive directive-name



*/