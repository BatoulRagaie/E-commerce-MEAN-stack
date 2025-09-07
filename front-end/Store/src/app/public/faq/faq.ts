import { Component, OnInit } from '@angular/core';
import { FaqService } from '../../core/services/faq-service';
import { FAQ as Faq } from '../../core/models/faq.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-faq',
  imports: [CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.css'
})
export class FAQ implements OnInit {
  faqs: Faq[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  filteredFaqs: Faq[] = [];

  constructor(private _faqService: FaqService, private route: ActivatedRoute) { }

  ngOnInit(): void {

    this.loadFAQs();
    this.filterFaqs();
  }

  loadFAQs() {
   this._faqService.getActiveFAQs().subscribe({
    next: (res) => {
      this.faqs = res.data;
      this.categories = [...new Set(this.faqs.map(f => f.category))];

      this.route.queryParams.subscribe(params => {
        const category = params['category'];

        if (category && this.categories.includes(category)) {
          this.selectedCategory = category;
        } else {
          this.selectedCategory = this.categories[0];
        }

        this.filterFaqs();
      });
    }
  });
  }

  selectCategory(cat: string) {
    this.selectedCategory = cat;
    this.filterFaqs();
  }

  filterFaqs() {
    this.filteredFaqs = this.faqs
      .filter(f => f.category === this.selectedCategory)
      .sort((a, b) => a.order - b.order);
  }

  toggleAnswer(faq: Faq) {
    faq.open = !faq.open;
  }

}
