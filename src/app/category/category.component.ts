import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit, OnDestroy {
  categories = [
    { category: 'fruits', image: 'assets/images/banana.jpg' },
    { category: 'vegetables', image: 'assets/images/tomato.jpg' },
    { category: 'dairy', image: 'assets/images/milk.jpg' },
    { category: 'beverages', image: 'assets/images/soda.jpg' },
    { category: 'snacks', image: 'assets/images/popcorn.jpg' }
  ];

  displayedCategories = [...this.categories];
  currentIndex = 0;
  autoSlideInterval: any;

  @ViewChild('sliderWrapper', { static: true }) sliderWrapper!: ElementRef;

  ngOnInit(): void {
  this.updateDisplayed();       // أول عنصر يظهر
  this.startAutoSlide();        // يبدأ التحريك التلقائي
}


  ngOnDestroy(): void {
    this.stopAutoSlide();
  }

  next(): void {
    this.currentIndex = (this.currentIndex + 1) % this.categories.length;
    this.updateDisplayed();
  }

  prev(): void {
    this.currentIndex =
      (this.currentIndex - 1 + this.categories.length) % this.categories.length;
    this.updateDisplayed();
  }

  updateDisplayed(): void {
    this.displayedCategories = [
      this.categories[this.currentIndex]
    ];
  }

  startAutoSlide(): void {
    this.autoSlideInterval = setInterval(() => {
      this.next();
    }, 1000);
  }

  stopAutoSlide(): void {
    clearInterval(this.autoSlideInterval);
  }

}


