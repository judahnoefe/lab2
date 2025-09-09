import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  recipeName: string = "Fried Chicken";
  orders: number = 5;
  mainIngredients: string = "Chicken, Flour, Oil, Spices";

  newRecipeName = new FormControl('');
  newOrders = new FormControl<number | null>(null);
  newIngredients = new FormControl('');

  updateRecipe() {
    if (this.newRecipeName.value) this.recipeName = this.newRecipeName.value;
    if (this.newOrders.value !== null) this.orders = this.newOrders.value;
    if (this.newIngredients.value) this.mainIngredients = this.newIngredients.value;

    this.newRecipeName.reset('');
    this.newOrders.reset(null);
    this.newIngredients.reset('');
  }
}


