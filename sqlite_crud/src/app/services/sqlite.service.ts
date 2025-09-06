import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SqliteService {

  public dbready: BehaviorSubject<boolean>
  public isWeb: boolean;
  public isIOS: boolean;
 
  constructor() { 
    this.dbready = new BehaviorSubject(false);
  }

}
