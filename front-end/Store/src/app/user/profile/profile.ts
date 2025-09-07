import { Component, OnInit } from '@angular/core';
import { Address, Phone, User } from '../../core/models/user.model';
import { CommonModule } from '@angular/common';
import { UserService } from '../../core/services/user-service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


@Component({
  selector: 'app-profile',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {
  constructor(private _userService: UserService, private fb: FormBuilder) { }

  user!: User;


  showModal = false;
  modalTitle = '';
  modalType: 'name' | 'password' | 'phone' | 'address' | null = null;
  modalForm!: FormGroup;
  editingId: string | null = null;
  uncorrectPassword = false;

  ngOnInit(): void {
    this._userService.showProfile().subscribe((res) => {
      this.user = res.data;
    });
  }


  openEditNameModal() {
    this.modalType = 'name';
    this.modalTitle = 'Edit Name';
    this.modalForm = this.fb.group({
      firstName: [this.user.firstName, Validators.required],
      lastName: [this.user.lastName, Validators.required],
    });
    this.showModal = true;
  }

  openEditPasswordModal() {
    this.modalType = 'password';
    this.modalTitle = 'Change Password';
    this.modalForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[\W_]).+$/)

      ]]
    });
    this.showModal = true;
  }

  editPhone(phone: Phone) {
    this.modalType = 'phone';
    this.modalTitle = 'Edit Phone';
    this.modalForm = this.fb.group({
      number: [phone.number, Validators.required],
    });
    this.editingId = phone._id;
    this.showModal = true;
  }

  addPhone() {
    this.modalType = 'phone';
    this.modalTitle = 'Add Phone';
    this.modalForm = this.fb.group({
      number: ['', Validators.required],
    });
    this.editingId = null;
    this.showModal = true;
  }

  editAddress(address: Address) {
    this.modalType = 'address';
    this.modalTitle = 'Edit Address';
    this.modalForm = this.fb.group({
      street: [address.street, Validators.required],
      buildingNumber: [address.buildingNumber, Validators.required],
      flatNumber: [address.flatNumber, Validators.required],
      city: [address.city, Validators.required],
      governorate: [address.governorate, Validators.required],
    });
    this.editingId = address._id;
    this.showModal = true;
  }

  addAddress() {
    this.modalType = 'address';
    this.modalTitle = 'Add Address';
    this.modalForm = this.fb.group({
      street: ['', Validators.required],
      buildingNumber: ['', Validators.required],
      flatNumber: ['', Validators.required],
      city: ['', Validators.required],
      governorate: ['', Validators.required],
    });
    this.editingId = null;
    this.showModal = true;
  }

 
  deletePhone(phoneId: string) {
    this._userService.deletePhones(phoneId).subscribe((res) => {
      this.user.phones = res.data.phones || [];
    });
  }

  deleteAddress(addressId: string) {
    this._userService.deleteAddress(addressId).subscribe((res) => {
      this.user.addresses = res.data.addresses || [];
    });
  }

  
  closeModal() {
    this.showModal = false;
    this.modalForm.reset();
    this.editingId = null;
  }

  onSubmitModal() {
    if (!this.modalForm.valid || !this.modalType) return;

    const data = this.modalForm.value;

    switch (this.modalType) {
      case 'name':
        this._userService.updateUserName(data).subscribe((res) => {
          this.user.firstName = res.data.firstName;
          this.user.lastName = res.data.lastName;
          this.closeModal();
        });
        break;

      case 'password':
        this._userService.updatePassword(data).subscribe({
          next: (res) => {
            
            this.closeModal();
          },
          error: (err) => {
            if (err.status === 403) {
              this.uncorrectPassword = true;
            } else {
              
            }
          }
        });
        break;


      case 'phone':
        if (this.editingId) {
          this._userService.updatePhone(data, this.editingId).subscribe((res) => {
            this.user.phones = res.data.phones || [];
            this.closeModal();
          });
        } else {
          console.log(data);

          this._userService.addPhones(data).subscribe((res) => {
            this.user.phones = res.data.phones || [];
            this.closeModal();
          });
        }
        break;

      case 'address':
        if (this.editingId) {
          this._userService.updateAddress(data, this.editingId).subscribe((res) => {
            this.user.addresses = res.data.addresses || [];
            this.closeModal();
          });
        } else {
          this._userService.addAddress(data).subscribe((res) => {
            this.user.addresses = res.data.addresses || [];
            this.closeModal();
          });
        }
        break;
    }
  }
}