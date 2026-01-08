import { Component, computed, effect, Input, signal } from '@angular/core';
import { MyComponent } from '../my-component/my-component';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { defer, timer, map, Observable, filter, BehaviorSubject, takeUntil, firstValueFrom, Subject, forkJoin, retry, toArray, combineLatest, race, merge, lastValueFrom, concat, delay, of, switchMap, debounceTime } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { HttpClient } from '@angular/common/http';
import { User, UserModel } from '../../domain/user';
import { UserService } from '../../services/user-service';
import { ProductService } from '../../services/product-service';
import { Product } from '../../domain/product';
import { WorkerService } from '../../services/worker-service';
import { AppState } from '../../store/state';
import { Store } from '@ngrx/store';
import { selectCount } from '../../store/counter.selectors';
import { increment, decrement, incrementBy } from '../../store/counter.actions';

@Component({
  standalone: true,
  selector: 'app-my-list-component',
  imports: [MyComponent, AsyncPipe, JsonPipe],
  templateUrl: './my-list-component.html',
  styleUrl: './my-list-component.css',
})
export class MyListComponent {


  


  modifiedName = signal<string>('');
  name: BehaviorSubject<string> = new BehaviorSubject<string>('');

  selectedUser! : Observable<User | null>;

  version = $localize`1.0.0`;
  msg = $localize`Versión: ${this.version}:version:`;

  users = signal<User[]>([]);
  products = signal<Product[]>([]);

  combinedData = computed(() => ({
    usersNames: this.users().map(user => user.firstName),
    productsNames: this.products().map(product => product.getName()) }));
    searchQuery = signal('');
  count!: Observable<number>;
    
  bsUsers = new BehaviorSubject<User[]>(this.users());
  constructor(private http: HttpClient, private heavyService: WorkerService,
    private userService: UserService,private productService: ProductService, private store: Store<AppState>) {
    

    this.count = this.store.select(selectCount);
    //this.selectedUser = this.store.select(selectUser);


    this.users.set(this.userService.getUsers());
    this.products.set(this.productService.getProducts());

    effect(() => {
      console.log("effect: " + this.modifiedName());
    });

    this.getValue().pipe(
      takeUntilDestroyed()  )
      .subscribe(value => {
        console.log("value-->: " + value);
      });
  }

  incrementCounter() {
    this.store.dispatch(increment());
  }

  decrementCounter() {
    this.store.dispatch(decrement());
  }

  incrementByValue(value: number) {
    this.store.dispatch(incrementBy(value));
  }
  
 // Computed que filtra los productos basados en el `searchQuery`
 filteredProducts = computed(() => {
  const query = this.searchQuery();
  return this.filterdProductsObsevable(query);
}); 

filteredProductsSignal = signal<Product[]>([]);

filterdProductsObsevable(searchQuery: string): Observable<Product[]> {

  return this.productService.getProductAsObservable().pipe(
    debounceTime(500),
     switchMap((products: Product[]) => {
      const filteredProducts = products.filter( p=> p.getName().toLowerCase().includes(searchQuery.toLowerCase()));
      this.filteredProductsSignal.set(filteredProducts);
      return of(filteredProducts);
     }));
}

// Método que se ejecuta cuando cambia el valor del input
onSearchChange(event: Event): void {
  const input = event.target as HTMLInputElement;
  this.searchQuery.set(input.value);
  this.filterdProductsObsevable(input.value).subscribe(products => {
    this.filteredProductsSignal.set(products);
  });
}

  private destroy$ = new Subject<void>();

  async parellelCall() {
    const [value1, value2, value3, value4, value5, value6, value7, value8, value9, value10]
      = await Promise.all([
        this.getHttpValue(1),
        this.getHttpValue(2),
        this.getHttpValue(3),
        this.getHttpValue(4),
        this.getHttpValue(5),
        this.getHttpValue(6),
        this.getHttpValue(7),
        this.getHttpValue(8),
        this.getHttpValue(9),
        this.getHttpValue(10),
      ]);
    
    console.log("parellelCall-->: " + [value1, value2, value3, value4, value5, value6, value7, value8, value9, value10].map(value => value.title).join(", "));
  }
  
  async forJoinCall() {
    const values = await firstValueFrom(
      forkJoin([
        this.getHttpValue(1),
        this.getHttpValue(2),
        this.getHttpValue(3),
        this.getHttpValue(4),
        this.getHttpValue(5),
        this.getHttpValue(6),
        this.getHttpValue(7),
      ]).pipe(
        takeUntil(this.destroy$)
      )
    );
    console.log("forJoinCall-->: " + values.map(value => value.title).join(", "));
    return values;
  }

  async getHttpValue(number: number): Promise<{ id: number, title: string, completed: boolean }> {
    return firstValueFrom(
      this.http.get<{ id: number, title: string, completed: boolean }>('https://jsonplaceholder.typicode.com/todos/' + number).pipe(
        takeUntil(this.destroy$),
        retry(3)
      ))
      .then(value => {
        //this.name.next(value.title);
        return value;
      });
  }

  runHeavyTask() {
    this.heavyService.run(321312432131231).subscribe(result => {
      console.log("runHeavyTask-->: " + result);
    });
  }

  getProductName(name :string): Observable<Product | null>{
    return this.productService.getProductAsObservable().pipe(
      debounceTime(500),
      switchMap((products: Product[]) => {
        const product = products.find(product => product.getName() === name);
        return product ? of(product) : of(null);
      }));
  }

  async getUserAndProductDataAsObservable(){

    let res = await firstValueFrom(
      forkJoin([
        this.userService.getUsersAsObservable(),
        this.productService.getProductAsObservable()
      ])
    );
    return res;
  }

  async ngOnInit() {

    const userAndProductData = await this.getUserAndProductDataAsObservable();
    console.log("++++++++++userAndProductData-->: " + userAndProductData);

    const value = await this.getHttpValue(1);
    this.name.next(value.title);
    await this.parellelCall();
    const values = await this.forJoinCall();
    this.runHeavyTask();
  }

  async getUserAndProductData(): Promise<any>{
    return Promise.all([
      firstValueFrom(this.userService.getUsersAsObservable()),
      firstValueFrom(this.productService.getProductAsObservable())
    ]);
  }

  modifyName(user: User) {
    //this.store.dispatch(setUser(user));
    this.modifiedName.set(user.firstName);
    this.name.next(user.firstName);
  }

  getValue(): Observable<string> {
    return this.name.pipe(
      map(value => value + " piped"));
  }

  onSelect(user: User) {
    const currentUsers = this.users();
    const maxId = Math.max(...currentUsers.map(u => u.id), 0);
    const newUser = new UserModel(maxId + 1, user.firstName + Math.random().toString(36).substring(2, 15), user.lastName);
    this.users.update(existingUsers => [...existingUsers,
    newUser]);
    this.bsUsers.next(this.users());
  }

  changeUserName(){
   // this.store.dispatch(setUserName("Felipe"));
  }

  
  getFromBs(): Observable<User[]> {
    return this.bsUsers.asObservable();
  }

  getProductsAsObservable(): Observable<Product[]> {
    return this.productService.getProductAsObservable();
  }

  updateProduct() {
    this.productService.updateProductAsObservable(new Product(Math.random() * 1000000, 'Product 1', 100));
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
