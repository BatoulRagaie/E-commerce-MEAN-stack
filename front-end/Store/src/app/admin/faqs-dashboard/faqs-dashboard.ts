import { Component, OnInit } from '@angular/core';
import { FaqService } from '../../core/services/faq-service';
import { FAQ, newFAQ } from '../../core/models/faq.model';
import { FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface FAQWithState extends FAQ {
  showAnswer?: boolean;
}

@Component({
  selector: 'app-faqs-dashboard',
  imports:[CommonModule,FormsModule],
  templateUrl: './faqs-dashboard.html',
  styleUrls: ['./faqs-dashboard.css']
})

export class FaqsDashboard implements OnInit {

  FAQs: FAQWithState[] = [];
  categories: string[] = [];
  activeTabs: { [key: string]: boolean } = {};

  showModal = false;
  editingFAQ: FAQWithState | null = null;
  editedQuestion = '';
  editedAnswer = '';
  editedCategory = '';
  editedOrder = -1;
  editedIsActive = false;

showAddModal = false;
newQuestion = '';
newAnswer = '';
newCategory = '';
newOrder = -1;
newIsActive = false;
  constructor(private _faqService: FaqService) { }

  ngOnInit(): void {
    this.loadFAQs();
  }

  loadFAQs() {
    this._faqService.getFAQs().subscribe(res => {
      this.FAQs = res.data.map(f => ({ ...f, showAnswer: false }));
      this.categories = Array.from(new Set(this.FAQs.map(f => f.category || 'Uncategorized')));
      this.categories.forEach(cat => this.activeTabs[cat] = false);
    });
  }

  toggleTab(category: string) {
    this.activeTabs[category] = !this.activeTabs[category];
  }

  toggleAnswer(faq: FAQWithState) {
    faq.showAnswer = !faq.showAnswer;
  }

  editFAQ(faq: FAQWithState) {
    this.editingFAQ = { ...faq };
    this.editedQuestion = faq.question;
    this.editedAnswer = faq.answer;
    this.editedCategory = faq.category;
    this.editedOrder = faq.order || -1;
    this.editedIsActive = faq.isActive || false;
    this.showModal = true;
  }

  saveEdit() {
    if (this.editingFAQ) {
      const updatedFAQ: FAQ = {
        ...this.editingFAQ,
        question: this.editedQuestion,
        answer: this.editedAnswer,
        category: this.editedCategory,
        order: this.editedOrder,
        isActive: this.editedIsActive
      };
      this._faqService.updateFAQ(this.editingFAQ._id, updatedFAQ).subscribe(() => {
        this.loadFAQs();
        this.closeModal();
      });
    }
  }

  closeModal() {
    this.showModal = false;
    this.editingFAQ = null;
  }

  deleteFAQ(faq: FAQWithState) {
    if(confirm("Are you sure you want to delete this FAQ?")) {
      this._faqService.deleteFAQ(faq._id).subscribe(() => this.loadFAQs());
    }
  }

  toggleActive(faq: FAQWithState) {
    if (faq.isActive) {
      this._faqService.deactivateFAQ(faq._id).subscribe(() => this.loadFAQs());
    } else {
      this._faqService.activateFAQ(faq._id).subscribe(() => this.loadFAQs());
    }
  }

  faqsByCategory(cat: string): FAQWithState[] {
    return this.FAQs.filter(f => f.category === cat);
  }


  openAddModal() {
  this.newQuestion = '';
  this.newAnswer = '';
  this.newCategory = '';
  this.newOrder = -1;
  this.newIsActive = false;
  this.showAddModal = true;
}


saveNewFAQ() {
  const faq: newFAQ = {
    question: this.newQuestion,
    answer: this.newAnswer,
    category: this.newCategory,
    order: this.newOrder,
    isActive: this.newIsActive
  };
  this._faqService.addFAQ(faq).subscribe(() => {
    this.loadFAQs();
    this.closeAddModal();
  });
}


closeAddModal() {
  this.showAddModal = false;
}
}