import { Component, computed, effect, EventEmitter, Input, Output, signal, SimpleChanges } from '@angular/core';
import { UpperCasePiPePipe } from '../../pipes/upper-case-pi-pe-pipe';
import { MyDirective } from '../../directives/my-directive';
import { map, Observable,timer } from 'rxjs';
import { User, UserModel } from '../../domain/user';

@Component({
  standalone: true,
  selector: 'app-my-component',
  imports: [UpperCasePiPePipe, MyDirective],
  templateUrl: './my-component.html',
  styleUrl: './my-component.css',
})
export class MyComponent {


  @Input() user!: User;
  @Output() select = new EventEmitter<User>();

  constructor() {
  }

  async ngOnInit() {

  }

  async timeout() {
    setTimeout(() => {
      console.log('MyComponent constructor'); 
    }, 3000);
  }
  ngOnChanges(changes: SimpleChanges): void {

    if (changes['user']) {
      //this.user.name = "Changed";
     // console.log(this.user.name);
    }
  }

  test(input : User): void {
    let ex = signal<User | null>(null);

    let cp = computed(() => {ex()?.firstName, ex()?.id});
    ex.set(new UserModel(1, "John", "wayne"));
    ex.update(user => user ? new UserModel(input.id, input.firstName + " changed", input.firstName) : null);
  }



}
