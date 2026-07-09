import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    FormsModule
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  contact = {
    fullName: '',
    email: '',
    subject: '',
    message: ''
  };

  sendMessage() {
    console.log(this.contact);


  }

}
