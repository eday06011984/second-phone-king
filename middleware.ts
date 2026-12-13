import {NextRequest,NextResponse} from 'next/server';
export function middleware(request:NextRequest){
  const pathname=request.nextUrl.pathname;
  const colon=pathname.search(/:|%3a/i);
  if(colon>0){
    const url=request.nextUrl.clone();
    url.pathname=pathname.slice(0,colon)||'/';
    return NextResponse.redirect(url,301);
  }
  const response=NextResponse.next();
  if(request.nextUrl.hostname!=='xn--4kq449bj1fmzj.tw')response.headers.set('X-Robots-Tag','noindex, nofollow');
  if(request.nextUrl.pathname.startsWith('/seller')||request.nextUrl.pathname.startsWith('/api/auth')||request.nextUrl.pathname.startsWith('/api/manage'))response.headers.set('Cache-Control','private, no-store');
  return response;
}
