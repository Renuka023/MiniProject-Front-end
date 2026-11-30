
import { Component, OnInit, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Hotelservice } from '../hotelform/hotelservice';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-hotellist',
  standalone: true,
  imports: [DatePipe, RouterLink],
  templateUrl: './hotellist.html',
  styleUrl: './hotellist.css'
})
export class Hotellist implements OnInit {

  constructor(
    private hotelSer: Hotelservice,
    private router: Router,
    private toastr: ToastrService

  ) {}

  hotels = signal<any[]>([]);

  ngOnInit(): void {
    this.hotelSer.getHotels().subscribe({
      next: (response) => {
        this.hotels.set(response);
        console.log('Hotel details:', response);
      },
      error: (error) => {
        console.log('Error fetching hotels:', error);
      },
      complete: () => {
        console.log('Hotel loading completed');
      }
    });
  }

  goToHotelForm() {
    this.router.navigate(['/hotelform']);
  }

  goToLoginForm() {
    this.router.navigate(['/login']);
  }

  onEdit(id: number) {
    this.router.navigate(['/hotelform', id]);
  }

  onDelete(id: number) {
    this.hotelSer.deleteHotel(id).subscribe({
      next: () => {
        this.hotels.update(list =>
          list.filter(hotel => hotel.id !== id)
        );

        // alert(`Hotel with ID ${id} deleted successfully`);
          this.toastr.success(
        ' Deleted successfully','Success',
        );
      },
      error: (error) => {
        console.log('Error deleting hotel:', error);
      }
    });
  }
}
