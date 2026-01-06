import { Location } from '@angular/common'
import {
    OnDestroy,
    Directive,
    ChangeDetectorRef,
    Injector,
    NgZone,
    Type,
} from '@angular/core'
import { MonoTypeOperatorFunction, Subject, take } from 'rxjs'
import { takeUntil } from 'rxjs/operators'

@Directive()
export abstract class BaseComponent implements OnDestroy {
    public loading = false

    protected cdr: ChangeDetectorRef
    protected zone: NgZone
    protected location: Location
    private destroy$ = new Subject<boolean>()
    constructor(injector: Injector) {
        this.cdr = injector.get(ChangeDetectorRef as Type<ChangeDetectorRef>)
        this.zone = injector.get(NgZone)
        this.location = injector.get(Location)
    }

    protected untilDestroy<T>(): MonoTypeOperatorFunction<T> {
        return takeUntil(this.destroy$)
    }

    protected takeOnce<T>(): MonoTypeOperatorFunction<T> {
        return take(1)
    }

    public goBack(): void {
        this.location.back()
    }

    ngOnDestroy(): void {
        this.destroy$.next(true)
        this.destroy$.complete()
        this.destroy()
    }

    public destroy(): void {
        // implement this method in child class
    }
}
