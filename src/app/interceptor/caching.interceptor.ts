import { HttpEvent, HttpRequest, HttpHandlerFn, HttpEventType, HttpContextToken } from '@angular/common/http';
import { Router, ActivatedRoute } from '@angular/router';

import { Observable, throwError } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';

import { environment } from '../../environments/environment';

export const CACHING_ENABLED = new HttpContextToken<boolean>(() => true);

export function cachingInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {

    var url = req.url;
    const _req = req.clone({ url: environment.api_url + url });

    if (_req.context.get(CACHING_ENABLED)) {
        // apply caching logic
        return next(_req).pipe(tap(event => {
            if (event.type === HttpEventType.Response) {
                console.log(req.url, 'returned a response with status', event.status);
            }
        }));
    } else {
        // caching has been disabled for this request
        return next(_req).pipe(tap(event => {
            if (event.type === HttpEventType.Response) {
                console.log(req.url, 'returned a response with status', event.status);
            }
        }));
    }
}