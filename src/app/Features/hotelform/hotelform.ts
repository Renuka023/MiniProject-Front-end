import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Hotelservice } from './hotelservice';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-hotelform',
  styleUrl: './hotelform.css',
  templateUrl: './hotelform.html',
})
export class Hotelform implements OnInit {
  constructor(
    private fb: FormBuilder,
    private hotelser: Hotelservice,
    private route: ActivatedRoute,
    private router: Router
  ) {}
  hotelForm:FormGroup=new FormGroup({})

  ngOnInit() {
    this.hotelForm=this.fb.group({
    id:[0],
    name:[''],
    roomno:[''],
    checkInTime:[''],
    checkOutTime:['']

  })

    const id=this.route.snapshot.paramMap.get('id');
    if(id){
      this.hotelser.getHotelById(+id).subscribe({

        next:(hotel)=>{
          console.log('Fetched reservation:',hotel)

          this.hotelForm.patchValue(hotel)
        },
        error:(error)=>{
          console.log('Error fetching reservation:',error)
        },
        
      complete: () => {
        console.log('reservation fetching completed')
      }
      });
    }
  }
  onSubmit() {
    const id =this.route.snapshot.paramMap.get('id')

    if (id) {
      this.hotelser.updateHotel(+id, this.hotelForm.value)
        .subscribe({
          next: () => this.router.navigate(['/hotellist']),
          error: (error) => console.log(error)
        });
    } else {
      this.hotelser.createHotel(this.hotelForm.value)
        .subscribe({
          next: () => this.router.navigate(['/hotellist']),
          error: (error) => console.log(error)
        });
    }

  }
      cancelReservation() {
  this.hotelForm.reset();
}

} 


    
  
