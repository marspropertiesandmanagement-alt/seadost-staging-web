((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,C,B,A={
c6W(d){var x=new A.bNn(),w=x.$2(d[0],d[1]),v=x.$2(d[3],d[2]),u=x.$2(d[0],d[3]),t=x.$2(d[1],d[2])
return new C.av(Math.max(1,B.n.aq(Math.max(w,v))),Math.max(1,B.n.aq(Math.max(u,t))))},
c64(d,e,f){var x,w=Math.max(d,e)
if(w<=f||w===0)return new C.av(Math.max(1,d),Math.max(1,e))
x=f/w
return new C.av(Math.max(1,B.n.aq(d*x)),Math.max(1,B.n.aq(e*x)))},
bNn:function bNn(){},
bKd(d,e){return C.cfp(d,e)},
c48(d,e,f,g){var x,w,v,u,t,s,r,q,p,o=C.mk(d)
if(o==null)throw C.d(B.kp)
x=A.c4I(o,g)
w=f==null
v=w?A.cpe(x):null
u=w?v:f
if(u==null)u=B.tl
t=A.cpf(A.cqi(u)?x:A.csL(x,u))
s=A.cpt(t,e)
r=A.bTG(t,s)?s:t
q=o.gaM(0)
p=o.ga7(0)
w=!w||v!=null
return new A.bxj(r,q,p,u,w,A.c3B(r))},
c4I(d,e){var x=B.e.ab(e,4)
if(x===0)return d
return C.avn(d,90*x,B.cj)},
bSi(d,e){var x=A.c64(d.gaM(0),d.ga7(0),e),w=x.a
if(w===d.gaM(0)&&x.b===d.ga7(0))return d
return C.jp(d,null,x.b,B.qL,!1,null,w)},
cqa(d){var x,w=A.cv8(d)
if(d.length===0)return new A.wL(0,0,w,!1)
x=C.mk(d)
if(x==null||x.gaM(0)<1||x.ga7(0)<1)return new A.wL(0,0,w,!1)
return new A.wL(x.gaM(0),x.ga7(0),w,!0)},
cqi(d){var x,w=J.am(d)
if(w.gp(d)!==4)return!0
for(x=0;x<4;++x)if(Math.abs(w.h(d,x).a-B.tl[x].a)>0.02||Math.abs(w.h(d,x).b-B.tl[x].b)>0.02)return!1
return!0},
cpe(b0){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7=null,a8=Math.max(b0.gaM(0),b0.ga7(0)),a9=a8>480?480/a8:1
if(a9<0.999){x=Math.max(1,B.n.aq(b0.gaM(0)*a9))
w=C.jp(b0,a7,Math.max(1,B.n.aq(b0.ga7(0)*a9)),B.qL,!1,a7,x)}else w=b0
v=w.gaM(0)
u=w.ga7(0)
if(v<24||u<24)return a7
t=A.coj(A.cqM(w),v,u)
s=A.cq_(t,v,u)
for(x=s.length,r=0,q=0;q<x;++q){p=s[q]
if(p>r)r=p}if(r<36)return a7
o=Math.max(16,B.n.aq(r*0.1))
n=A.bJ6(A.bIE(!0,s,u,!0,t,o,v),!0,v)
m=A.bJ6(A.bIE(!1,s,u,!0,t,o,v),!0,v)
l=A.bJ6(A.bIE(!0,s,u,!1,t,o,v),!1,u)
k=A.bJ6(A.bIE(!1,s,u,!1,t,o,v),!1,u)
if(n==null||m==null||l==null||k==null)return a7
x=v/2
j=n.b
i=n.c
h=m.b
g=m.c
f=u/2
e=l.b
d=l.c
a0=k.b
a1=k.c
if(j*x+i<4&&h*x+g>u-5&&e*f+d<4&&a0*f+a1>v-5)return a7
a2=A.bIT(n,l)
a3=A.bIT(n,k)
a4=A.bIT(m,k)
a5=A.bIT(m,l)
if(a2==null||a3==null||a4==null||a5==null)return a7
x=v-1
j=u-1
a6=C.bTx(C.b([new C.ej(a2.a/x,a2.b/j),new C.ej(a3.a/x,a3.b/j),new C.ej(a4.a/x,a4.b/j),new C.ej(a5.a/x,a5.b/j)],y.u))
if(!A.cru(a6,v,u))return a7
x=C.ab(a6).i("ai<1,ej>")
x=C.L(new C.ai(a6,new A.bIX(),x),x.i("aS.E"))
return x},
cqM(d){var x=d.gaM(0)
return C.I4(x*d.ga7(0),new A.bJK(d,x),!0,y.S)},
coj(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=C.b4(d.length,0,!1,y.S)
for(x=0;x<f;++x)for(w=x*e,v=0;v<e;++v){for(u=0,t=0,s=-1;s<=1;++s){r=x+s
if(r<0||r>=f)continue
for(q=r*e,p=-1;p<=1;++p){o=v+p
if(o<0||o>=e)continue
u+=d[q+o];++t}}n[w+v]=B.e.bv(u,t)}return n},
cq_(d,e,f){var x,w,v,u,t,s,r=C.b4(d.length,0,!1,y.S)
for(x=f-1,w=e-1,v=1;v<x;++v)for(u=v*e,t=1;t<w;++t){s=u+t
r[s]=Math.abs(d[s+1]-d[s-1])+Math.abs(d[s+e]-d[s-e])}return r},
bIE(d,e,f,g,h,i,j){var x,w,v,u,t,s,r=C.b([],y.n),q=g?f:j,p=g?j:f,o=B.n.aq(q*(d?0.78:0.22))
for(x=p-2,w=q-3,v=2;v<x;++v){u=d?2:w
for(;;){if(!(d?u<o:u>o))break
t=g?v:u
s=g?u:v
if(e[s*j+t]>=i&&A.cp4(h,j,f,t,s,g,d)){r.push(new C.av(t,s))
break}u+=d?1:-1}}return r},
cp4(d,e,f,g,h,i,j){var x,w,v,u
if(i)x=g
else x=g+(j?3:-3)
if(i)w=h+(j?3:-3)
else w=h
if(i)v=g
else v=g+(j?-3:3)
if(i)u=h+(j?-3:3)
else u=h
if(x<0||w<0||v<0||u<0||x>=e||w>=f||v>=e||u>=f)return!1
return Math.abs(d[w*e+x]-d[u*e+v])>=12},
bJ6(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=null,m=Math.max(8,B.n.aq(f*0.1))
if(d.length<m)return n
x=Math.max(4,f/70)
w=A.c3H(d,e)
v=C.b([],y.n)
for(u=d.length,t=0;t<d.length;d.length===u||(0,C.r)(d),++t){s=d[t]
if(A.c4a(w,s)<=x)v.push(s)}if(v.length<m)return n
w=A.c3H(v,e)
r=e?B.h.ga3(v).a:B.h.ga3(v).b
for(u=v.length,q=r,p=0,t=0;t<u;++t){s=v[t]
p+=A.c4a(w,s)
o=e?s.a:s.b
if(o<r)r=o
if(o>q)q=o}if(p/u>x*0.65)return n
if(q-r<f*0.18)return n
return w},
c3H(d,e){var x,w,v,u,t,s,r,q,p,o,n
for(x=d.length,w=0,v=0,u=0,t=0,s=0;s<x;++s){r=d[s]
q=e?r.a:r.b
p=e?r.b:r.a
w+=q
v+=p
u+=q*q
t+=q*p}o=x*u-w*w
n=Math.abs(o)<0.000001?0:(x*t-w*v)/o
return new A.bfL(e,n,(v-n*w)/x)},
c4a(d,e){if(d.a)return Math.abs(e.b-(d.b*e.a+d.c))
return Math.abs(e.a-(d.b*e.b+d.c))},
bIT(d,e){var x,w,v=e.b,u=d.b,t=1-v*u
if(Math.abs(t)<0.000001)return null
x=d.c
w=(v*x+e.c)/t
return new C.av(w,u*w+x)},
cru(d,e,f){var x,w,v,u,t,s,r,q,p,o,n
for(x=0;x<4;++x){w=d[x]
v=w.a
if(!(v<-0.04)){u=w.b
v=u<-0.04||v>1.04||u>1.04}else v=!0
if(v)return!1}v=C.b([],y.u)
for(u=e-1,t=f-1,x=0;x<4;++x){w=d[x]
v.push(new C.ej(w.a*u,w.b*t))}for(s=0,r=0;r<4;r=q){q=r+1
p=v[q%4]
u=v[r]
s+=u.a*p.b-p.a*u.b}o=Math.abs(s)/2/(e*f)
if(o<0.12||o>0.94)return!1
n=A.c6W(v)
v=n.a
if(v<e*0.18||n.b<f*0.18)return!1
if(v>e*1.35||n.b>f*1.35)return!1
u=n.b
return(v>u?v/u:u/v)<6},
csL(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i=null,h=C.bTx(e),g=y.u,f=C.b([],g)
for(x=0;x<4;++x){w=h[x]
v=B.n.ah(w.a,0,1)
u=d.a
u=u==null?i:u.a
if(u==null)u=0
t=B.n.ah(w.b,0,1)
s=d.a
s=s==null?i:s.b
if(s==null)s=0
f.push(new C.ej(v*(u-1),t*(s-1)))}r=A.c6W(f)
q=B.e.ah(r.a,1,d.gaM(0)*2)
p=B.e.ah(r.b,1,d.ga7(0)*2)
v=q-1
u=p-1
o=A.cq6(C.b([B.FM,new C.ej(v,0),new C.ej(v,u),new C.ej(0,u)],g),f)
if(o==null)return d
n=C.eZ(i,i,B.aj,0,B.bF,p,i,0,3,i,B.aj,q,!1)
for(m=0;m<p;++m)for(l=0;l<q;++l){k=o[6]*l+o[7]*m+1
if(Math.abs(k)<1e-8){g=n.a
if(g!=null)g.fT(l,m,255,255,255)
continue}j=A.c4k(d,(o[0]*l+o[1]*m+o[2])/k,(o[3]*l+o[4]*m+o[5])/k)
g=n.a
if(g!=null)g.fT(l,m,j.a,j.b,j.c)}return n},
c4k(d,e,f){var x,w,v,u,t,s,r,q
if(e<0||f<0||e>=d.gaM(0)-1||f>=d.ga7(0)-1)return D.bDt
x=B.n.dZ(e)
w=B.n.dZ(f)
v=d.hX(x,w)
u=x+1
t=d.hX(u,w)
s=w+1
r=d.hX(x,s)
q=d.hX(u,s)
s=new A.bKf(e-x,f-w)
return new C.dD(s.$4(v.ga8(v),t.ga8(t),r.ga8(r),q.ga8(q)),s.$4(v.gak(),t.gak(),r.gak(),q.gak()),s.$4(v.gal(v),t.gal(t),r.gal(r),q.gal(q)))},
cq6(d,e){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f=J.h9(8,y.H)
for(x=y.i,w=0;w<8;++w)f[w]=C.b4(9,0,!1,x)
for(v=0;v<4;++v){x=d[v]
u=x.a
t=x.b
x=e[v]
s=x.a
r=x.b
q=v*2
x=f[q]
x[0]=u
x[1]=t
x[2]=1
p=-s
x[6]=p*u
x[7]=p*t
x[8]=s
x=f[q+1]
x[3]=u
x[4]=t
x[5]=1
p=-r
x[6]=p*u
x[7]=p*t
x[8]=r}for(o=0;o<8;o=m){x=f[o]
n=Math.abs(x[o])
for(m=o+1,l=m,k=o;l<8;++l){j=Math.abs(f[l][o])
if(j>n){n=j
k=l}}if(n<1e-8)return null
if(k!==o){f[o]=f[k]
f[k]=x}x=f[o]
i=x[o]
for(v=o;v<9;++v)x[v]=x[v]/i
for(l=0;l<8;++l){if(l===o)continue
x=f[l]
h=x[o]
for(v=o;v<9;++v)x[v]=x[v]-h*f[o][v]}}x=C.b([],y.v)
for(g=0;g<8;++g)x.push(f[g][8])
return x},
cpf(d){var x,w
if(d.gaM(0)<64||d.ga7(0)<64)return d
x=A.cre(d)
if(x==null)return d
w=A.co7(d,x)
if(!A.bTG(d,w))return d
return w},
cre(d3){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8=null,c9=A.bSi(d3,200),d0=c9.gaM(0),d1=c9.ga7(0),d2=J.h9(7,y.H)
for(x=y.i,w=0;w<7;++w)d2[w]=C.b4(d1,0,!1,x)
for(x=d1-1,v=d0-1,u=1;u<x;u=t)for(t=u+1,s=1;s<v;++s){r=B.e.ah(B.n.dZ(s*7/d0),0,6)
q=c9.a
p=q==null?c8:q.c2(s,u,c8)
if(p==null)p=new C.dK()
q=p.ga8(p)
o=p.gak()
n=p.gal(p)
m=c9.a
p=m==null?c8:m.c2(s,t,c8)
if(p==null)p=new C.dK()
m=p.ga8(p)
l=p.gak()
k=p.gal(p)
j=d2[r]
j[u]=j[u]+Math.abs(0.299*q+0.587*o+0.114*n-(0.299*m+0.587*l+0.114*k))}i=C.b([],y.r)
for(x=d1-2,v=y.t,r=0;r<7;++r){h=d2[r]
for(q=h.length,g=0,f=0;f<q;++f){e=h[f]
if(e>g)g=e}if(g<Math.max(1,B.e.ad(d0,7))*6){i.push(B.cX)
continue}d=g*0.42
a0=C.b([],v)
for(u=2;u<x;++u){q=h[u]
if(q<d||q<h[u-1]||q<h[u+1])continue
if(a0.length!==0&&u-B.h.gaC(a0)<4){if(h[u]>h[B.h.gaC(a0)])a0[a0.length-1]=u
continue}a0.push(u)}B.h.dc(a0,new A.bK1(h))
q=a0.length
if(q>8){a0.$flags&1&&C.e(a0,18)
C.ft(8,q,q,c8,c8)
a0.splice(8,q-8)}B.h.jD(a0)
i.push(a0)}a1=C.b([],y.v)
a2=C.aG(y.S)
for(x=y.I,a3=0;a3<7;a3=a4)for(q=i[a3],o=q.length,r=a3-1,a4=a3+1,f=0;f<q.length;q.length===o||(0,C.r)(q),++f){a5=q[f]
a6=C.b4(7,c8,!1,x)
a6[a3]=a5
for(a7=a4,a8=a5;a7<7;++a7,a8=a9){a9=A.c3P(i[a7],a8,6)
if(a9==null)break
a6[a7]=a9}for(a7=r,a8=a5;a7>=0;--a7,a8=a9){a9=A.c3P(i[a7],a8,6)
if(a9==null)break
a6[a7]=a9}b0=C.b([],v)
for(a7=0;a7<7;++a7)if(a6[a7]!=null)b0.push(a7)
if(b0.length<4||B.h.gaC(b0)-B.h.ga3(b0)<4)continue
b1=B.h.ga3(b0)
b2=B.h.gaC(b0)
b3=B.e.ad(b1+b2,2)
b4=B.h.ga3(b0)
for(n=b0.length,b5=0;b5<n;++b5){a7=b0[b5]
if(Math.abs(a7-b3)<Math.abs(b4-b3))b4=a7}if(Math.abs(b4-b3)>1)continue
n=a6[b1]
n.toString
m=a6[b2]
m.toString
l=a6[b4]
l.toString
k=b2-b1
b6=(b4-b1)/k
m-=n
b7=new A.bK2()
b8=b7.$1(b4)-((1-b6)*b7.$1(b1)+b6*b7.$1(b2))
if(b8<0.2)continue
b9=(l-(n+m*b6))/b8
for(l=b0.length,c0=0,c1=0,b5=0;b5<b0.length;b0.length===l||(0,C.r)(b0),++b5){a7=b0[b5]
c2=(a7-b1)/k
j=b7.$1(b1)
c3=b7.$1(b2)
c4=b7.$1(a7)
c5=a6[a7]
c5.toString
c0+=Math.abs(c5-(n+m*c2+b9*(c4-((1-c2)*j+c2*c3))));++c1}if(c1===0||c0/c1>1.4)continue
n=a6[b1]
n.toString
n=B.e.ad(n,3)
m=a6[b2]
m.toString
if(!a2.B(0,n*100+B.e.ad(m,3)))continue
a1.push(b9)}if(a1.length<3)return c8
B.h.jD(a1)
c6=a1[a1.length/2|0]
if(B.h.gaC(a1)-B.h.ga3(a1)>Math.max(2.5,Math.abs(c6)*0.7))return c8
c7=c6/d1
x=Math.abs(c7)
if(x<0.015||x>0.05)return c8
return c7},
c3P(d,e,f){var x,w,v,u,t,s=f+1
for(x=d.length,w=null,v=0;v<x;++v){u=d[v]
t=Math.abs(u-e)
if(t<s){s=t
w=u}}if(s>f)return null
return w},
co7(d,e){var x,w,v,u,t,s,r=null,q=d.ga7(0),p=d.gaM(0),o=C.eZ(r,r,B.aj,0,B.bF,d.ga7(0),r,0,3,r,B.aj,p,!1),n=Math.max(1,d.gaM(0)-1)
q=e*q*4
x=0
for(;;){p=d.a
p=p==null?r:p.b
if(!(x<(p==null?0:p)))break
w=0
for(;;){p=d.a
v=p==null
u=v?r:p.a
if(!(w<(u==null?0:u)))break
t=w/n
p=v?r:p.b
if(p==null)p=0
s=A.c4k(d,w,B.n.ah(x+q*t*(1-t),0,p-1.001))
p=o.a
if(p!=null)p.fT(w,x,s.a,s.b,s.c);++w}++x}return o},
coX(b7){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6=null
if(b7.gaM(0)<20||b7.ga7(0)<24)return b7
x=y.i
w=C.b4(120,0,!1,x)
for(v=y.t,u=0;u<12;u=p){t=b7.a
s=t==null
r=s?b6:t.b
q=B.e.ad(u*(r==null?0:r),12)
p=u+1
t=s?b6:t.b
o=Math.max(q+1,B.e.ad(p*(t==null?0:t),12))
for(t=u*10,s=o-q,n=0;n<10;n=j){r=b7.a
m=r==null
l=m?b6:r.a
k=B.e.ad(n*(l==null?0:l),10)
j=n+1
r=m?b6:r.a
i=Math.max(k+1,B.e.ad(j*(r==null?0:r),10))
h=C.b([],v)
g=Math.max(1,B.e.ad(i-k,8))
f=Math.max(1,B.e.ad(s,8))
for(e=q;e<o;e+=f)for(d=k;d<i;d+=g){r=b7.a
a0=r==null?b6:r.c2(d,e,b6)
if(a0==null)a0=new C.dK()
h.push(B.n.aq(0.299*a0.ga8(a0)+0.587*a0.gak()+0.114*a0.gal(a0)))}if(h.length===0){w[t+n]=180
continue}B.h.jD(h)
r=h.length
w[t+n]=h[Math.min(r-1,B.n.dZ(r*0.82))]}}a1=A.cse(w,10,12)
a2=B.h.ga3(a1)
a3=B.h.ga3(a1)
for(v=a1.length,a4=0;a4<v;++a4){a5=a1[a4]
if(a5<a2)a2=a5
if(a5>a3)a3=a5}if(a3-a2<16)return b7
x=C.L(a1,x)
B.h.jD(x)
a6=B.n.ah(x[B.n.dZ(x.length*0.7)],40,230)
a7=C.jI(b7,!1,!1)
for(x=a7.a,x=x.gV(x);x.q();){a0=x.gK(x)
v=a0.gj5(a0)
t=a0.gjA(a0)
s=b7.a
r=s==null
m=r?b6:s.a
if(m==null)m=0
s=r?b6:s.b
if(s==null)s=0
a8=m<=1?0:v/(m-1)*9
a9=s<=1?0:t/(s-1)*11
k=B.e.ah(B.n.dZ(a8),0,9)
q=B.e.ah(B.n.dZ(a9),0,11)
i=Math.min(k+1,9)
o=Math.min(q+1,11)
b0=B.n.ah(a8-k,0,1)
b1=B.n.ah(a9-q,0,1)
v=q*10
b2=a1[v+k]
b3=a1[v+i]
v=o*10
b4=a1[v+k]
b5=B.n.ah(a6/B.n.ah(b2+(b3-b2)*b0+(b4-b2)*b1+(b2-b3-b4+a1[v+i])*b0*b1,8,255),0.94,1.45)
v=a0.gj5(a0)
t=a0.gjA(a0)
s=B.e.ah(B.n.aq(a0.ga8(a0)*b5),0,255)
r=B.e.ah(B.n.aq(a0.gak()*b5),0,255)
m=B.e.ah(B.n.aq(a0.gal(a0)*b5),0,255)
l=a7.a
if(l!=null)l.fT(v,t,s,r,m)}return a7},
cse(d,e,f){var x,w,v,u,t,s,r,q,p,o,n=C.b4(120,0,!1,y.i)
for(x=0;x<f;++x)for(w=x*e,v=0;v<e;++v){for(u=0,t=0,s=-1;s<=1;++s){r=x+s
if(r<0||r>=f)continue
for(q=r*e,p=-1;p<=1;++p){o=v+p
if(o<0||o>=e)continue
u+=d[q+o];++t}}n[w+v]=u/t}return n},
cpt(d,e){var x,w,v,u,t,s=A.coX(d),r=A.bTG(d,s)?s:d
if(e===B.vV)return A.c4N(A.cuX(r),null,1.2)
x=e===B.mr
w=A.cqU(r,x?1.06:1.04)
v=A.c3M(w)
u=x&&v.a<100?1.04:1
t=x?1.06:1.03
if(u===1&&t===1)return w
return A.c4N(w,u,t)},
cqU(a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j=null,i=Math.max(1,B.e.ad(a1.gaM(0),48)),h=Math.max(1,B.e.ad(a1.ga7(0),48)),g=0,f=0,e=0,d=0,a0=0
for(;;){x=a1.a
x=x==null?j:x.b
if(!(a0<(x==null?0:x)))break
w=0
for(;;){x=a1.a
v=x==null
u=v?j:x.a
if(!(w<(u==null?0:u)))break
t=v?j:x.c2(w,a0,j)
if(t==null)t=new C.dK()
g+=t.ga8(t)
f+=t.gak()
e+=t.gal(t);++d
w+=i}a0+=h}if(d===0)return a1
g/=d
f/=d
e/=d
s=new A.bJX(a2,(g+f+e)/3)
r=s.$1(g)
q=s.$1(f)
p=s.$1(e)
if(Math.abs(r-1)<0.015&&Math.abs(q-1)<0.015&&Math.abs(p-1)<0.015)return a1
o=C.jI(a1,!1,!1)
for(x=o.a,x=x.gV(x);x.q();){t=x.gK(x)
v=t.gj5(t)
u=t.gjA(t)
n=B.n.ah(t.ga8(t)*r,0,255)
m=B.n.ah(t.gak()*q,0,255)
l=B.n.ah(t.gal(t)*p,0,255)
k=o.a
if(k!=null)k.fT(v,u,n,m,l)}return o},
bTG(d,e){var x,w,v
if(e.gaM(0)<1||e.ga7(0)<1||e.gaM(0)!==d.gaM(0)||e.ga7(0)!==d.ga7(0))return!1
if(A.c3B(e))return!1
x=A.c3h(d)
w=A.c3h(e)
if(x>4&&w<x*0.72)return!1
v=A.c31(d)
return A.c31(e)-v<0.22},
c3B(d){var x,w=A.c3M(d)
if(w.c<4)return!0
x=w.b
if(x<8)return!0
return w.a>246&&x<18},
c3M(d){var x,w,v,u,t,s,r,q,p=null,o=Math.max(1,B.e.ad(d.gaM(0),40)),n=Math.max(1,B.e.ad(d.ga7(0),40)),m=0,l=0,k=0,j=0
for(;;){x=d.a
x=x==null?p:x.b
if(!(j<(x==null?0:x)))break
w=0
for(;;){x=d.a
v=x==null
u=v?p:x.a
if(!(w<(u==null?0:u)))break
t=v?p:x.c2(w,j,p)
if(t==null)t=new C.dK()
s=0.299*t.ga8(t)+0.587*t.gak()+0.114*t.gal(t)
m+=s
l+=s*s;++k
w+=o}j+=n}if(k===0)return D.bDs
r=m/k
q=l/k-r*r
return new C.dD(r,q<=0?0:Math.sqrt(q),k)},
c3h(d){var x,w,v,u,t,s,r=null,q=Math.max(1,B.e.ad(d.ga7(0),36)),p=0,o=0,n=0
for(;;){x=d.a
x=x==null?r:x.b
if(!(n<(x==null?0:x)))break
w=0
for(;;){x=d.a
v=x==null
u=v?r:x.a
if(!(w<(u==null?0:u)-1))break
t=v?r:x.c2(w,n,r)
if(t==null)t=new C.dK()
x=t.ga8(t)
v=t.gak()
u=t.gal(t);++w
s=d.a
t=s==null?r:s.c2(w,n,r)
if(t==null)t=new C.dK()
p+=Math.abs(0.299*x+0.587*v+0.114*u-(0.299*t.ga8(t)+0.587*t.gak()+0.114*t.gal(t)));++o}n+=q}if(o===0)return 0
return p/o},
c31(d){var x,w,v,u,t,s,r=null,q=Math.max(1,B.e.ad(d.gaM(0),40)),p=Math.max(1,B.e.ad(d.ga7(0),40)),o=0,n=0,m=0
for(;;){x=d.a
x=x==null?r:x.b
if(!(m<(x==null?0:x)))break
w=0
for(;;){x=d.a
v=x==null
u=v?r:x.a
if(!(w<(u==null?0:u)))break
t=v?r:x.c2(w,m,r)
if(t==null)t=new C.dK()
s=0.299*t.ga8(t)+0.587*t.gak()+0.114*t.gal(t)
if(s<4||s>251)++o;++n
w+=q}m+=p}if(n===0)return 1
return o/n},
a9r:function a9r(){},
aKc:function aKc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
aKa:function aKa(d,e){this.a=d
this.b=e},
aKd:function aKd(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
aKb:function aKb(d){this.a=d},
bxj:function bxj(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},
bIX:function bIX(){},
bJK:function bJK(d,e){this.a=d
this.b=e},
bfL:function bfL(d,e,f){this.a=d
this.b=e
this.c=f},
bKf:function bKf(d,e){this.a=d
this.b=e},
bK1:function bK1(d){this.a=d},
bK2:function bK2(){},
bJX:function bJX(d,e){this.a=d
this.b=e},
ci3(d){var x
switch(d.a){case 0:x=D.bBW
break
case 1:x=D.bBV
break
case 2:x=D.bBU
break
default:x=null}return x},
T7:function T7(d,e){this.a=d
this.b=e},
cv8(d){var x=d.length
if(x>=3&&d[0]===255&&d[1]===216)return"JPEG"
if(x>=8&&d[0]===137&&d[1]===80&&d[2]===78&&d[3]===71)return"PNG"
if(x>=12&&d[0]===82&&d[1]===73&&d[2]===70&&d[3]===70)return"WEBP"
return"UNKNOWN"},
wL:function wL(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
J4:function J4(d,e,f,g,h,i){var _=this
_.b=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i},
Hg:function Hg(d,e,f){this.a=d
this.b=e
this.c=f},
c4N(a2,a3,a4){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1={}
a1.a=a4
a1.b=v
a1.c=w
a1.d=x
a1.d=1
a1.b=a1.c=null
if(a2.gow())a2=C.bNt(a2)
a4=B.n.ah(a4,0,2)
a1.a=a4
a1.c=null
a1.d=B.e.ah(1,0,1000)
C.cr()
C.cr()
C.cr()
C.cr()
C.cr()
C.cr()
C.cr()
C.cr()
C.cr()
u=a4!==null?1-a4:0
t=new A.bKw(a1,!1,a3,u)
for(s=a2.geP(),r=s.length,q=a3!=null,p=0.5*u,o=0;o<s.length;s.length===r||(0,C.r)(s),++o){n=s[o]
m=n.a
m=m==null?null:m.gbP()
m=(m==null?B.aj:m)===B.aj&&n.geZ()>=3
if(m){m=t.$3(0,0,0)
l=t.$3(0,0,0)
A.ct2(n,m,l,t.$3(0,0,0))
continue}for(m=n.a,m=m.gV(m);m.q();){k=m.gK(m)
j=k.gek()
i=k.gem()
h=k.ges()
if(q&&a3!==1){g=B.n.ah(a3,0,1000)
f=j*g
e=i*g
d=h*g}else{d=h
e=i
f=j}l=a1.a
if(l!=null){f=p+f*l
e=p+e*l
d=p+d*l}l=a1.c
if(l!=null){f*=l
e*=l
d*=l}a0=a1.d
l=1-a0
k.sek(B.n.ah(j*l+f*a0,0,1))
k.sem(B.n.ah(i*l+e*a0,0,1))
k.ses(B.n.ah(h*l+d*a0,0,1))}}return a2},
bKw:function bKw(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ct2(d,e,f,g){var x,w,v,u,t=d.be(),s=d.geZ()
for(x=t.length,w=t.$flags|0,v=0;v<x;v+=s){u=e[t[v]]
w&2&&C.e(t)
t[v]=u
u=v+1
t[u]=f[t[u]]
u=v+2
t[u]=g[t[u]]}},
cuX(d){var x,w,v,u,t,s,r,q,p,o=null
if(d.gow())d=C.bNt(d)
for(x=d.geP(),w=x.length,v=0;v<x.length;x.length===w||(0,C.r)(x),++v){u=x[v]
t=u.a
if((t==null?o:t.gcu())!=null){t=u.a
s=t==null?o:t.gcu()
r=s.a
for(q=0;q<r;++q){p=0.299*s.iR(q)+0.587*s.iQ(q)+0.114*s.iP(q)
s.oY(q,p)
s.oW(q,p)
s.oV(q,p)}}else{t=u.a
t=t==null?o:t.gbP()
t=(t==null?B.aj:t)===B.aj&&u.geZ()>=3
if(t){t=u.a
t=t==null?o:J.cM(t.gX(t))
if(t==null){t=u.a
t=t==null?o:t.gX(t)
if(t==null)t=B.A.gX(new Uint8Array(0))
t=J.cM(t)}A.cq0(t,u.geZ(),1)}else for(t=u.a,t=t.gV(t);t.q();){s=t.gK(t)
p=s.gfO()
s.sa8(0,p)
s.sak(p)
s.sal(0,p)}}}return d},
cq0(d,e,f){var x,w,v,u,t,s,r,q,p,o,n,m=d.length
if(f===1){for(x=d.$flags|0,w=0;w<m;w+=e){v=w+1
u=w+2
t=B.n.G(0.299*d[w]+0.587*d[v]+0.114*d[u])
x&2&&C.e(d)
d[w]=t
d[v]=t
d[u]=t}return}s=1-f
for(x=d.$flags|0,w=0;w<m;w+=e){r=d[w]
v=w+1
q=d[v]
u=w+2
p=d[u]
o=(0.299*r+0.587*q+0.114*p)*f
n=B.n.G(B.n.ah(r*s+o,0,255))
x&2&&C.e(d)
d[w]=n
d[v]=B.n.G(B.n.ah(q*s+o,0,255))
d[u]=B.n.G(B.n.ah(p*s+o,0,255))}}},D
J=c[1]
C=c[0]
B=c[2]
A=a.updateHolder(c[3],A)
D=c[4]
A.a9r.prototype={
a9y(d,e,f,g){return A.bKd(new A.aKc(g,d,e,f),y.G)},
brU(d,e){return this.a9y(d,null,0,e)},
bkw(d,e){return A.bKd(new A.aKa(e,d),y.p)},
btm(d,e,f,g,h){return A.bKd(new A.aKd(h,g,e,d,f),y.q)},
bnW(d){return A.bKd(new A.aKb(d),y.F)},
$ibXl:1}
A.bxj.prototype={}
A.bfL.prototype={}
A.T7.prototype={}
A.wL.prototype={}
A.J4.prototype={}
A.Hg.prototype={}
var z=a.updateTypes(["Hg()"])
A.bNn.prototype={
$2(d,e){var x=d.a-e.a,w=d.b-e.b
return Math.sqrt(x*x+w*w)},
$S:1103}
A.aKc.prototype={
$0(){var x=this,w=A.c48(x.a,x.b,x.c,x.d),v=w.a,u=A.bSi(v,3000),t=new Uint8Array(C.aE(C.lR(92).lF(u,B.dv)))
if(t.length===0)C.M(B.kp)
return new A.J4(t,v.gaM(0),v.ga7(0),w.e,w.d,w.f)},
$S:1104}
A.aKa.prototype={
$0(){var x,w,v=C.mk(this.a)
if(v==null)C.M(B.kp)
x=A.bSi(A.c4I(v,this.b),3000)
w=new Uint8Array(C.aE(C.lR(92).lF(x,B.dv)))
if(w.length===0)C.M(B.kp)
return w},
$S:319}
A.aKd.prototype={
$0(){var x,w=this,v=A.c48(w.a,w.d,w.c,w.b).a,u=A.ci3(w.e),t=A.c64(v.gaM(0),v.ga7(0),u.a),s=t.a
v=s===v.gaM(0)&&t.b===v.ga7(0)?v:C.jp(v,null,t.b,B.qL,!1,null,s)
x=new Uint8Array(C.aE(C.lR(u.b).lF(v,B.dv)))
if(x.length===0)C.M(B.kp)
return new A.Hg(x,v.gaM(0),v.ga7(0))},
$S:z+0}
A.aKb.prototype={
$0(){return A.cqa(this.a)},
$S:1105}
A.bIX.prototype={
$1(d){return d.a6a()},
$S:179}
A.bJK.prototype={
$1(d){var x=this.b,w=this.a.hX(B.e.ab(d,x),B.e.bv(d,x))
return B.n.aq(0.299*w.ga8(w)+0.587*w.gak()+0.114*w.gal(w))},
$S:33}
A.bKf.prototype={
$4(d,e,f,g){var x=this.a,w=d+(e-d)*x
return B.e.ah(B.n.aq(w+(f+(g-f)*x-w)*this.b),0,255)},
$S:1106}
A.bK1.prototype={
$2(d,e){var x=this.a
return B.n.bn(x[e],x[d])},
$S:66}
A.bK2.prototype={
$1(d){var x=(d+0.5)/7
return 4*x*(1-x)},
$S:404}
A.bJX.prototype={
$1(d){var x
if(d<1)return 1
x=this.a
return B.n.ah(this.b/d,2-x,x)},
$S:2}
A.bKw.prototype={
$3(d,e,f){var x,w,v,u,t,s,r,q,p,o=this,n=new Uint8Array(256)
for(x=o.a,w=o.c,v=w!=null,u=o.b,t=0.5*o.d,s=0;s<256;++s){r=s/255
q=u?Math.pow((r+d)*e,f):r
if(v&&w!==1)q*=B.n.ah(w,0,1000)
p=x.a
if(p!=null)q=t+q*p
p=x.c
if(p!=null)q*=p
p=x.d
n[s]=B.n.G(B.n.ah(B.n.ah(r*(1-p)+q*p,0,1)*255,0,255))}return n},
$S:1107};(function inheritance(){var x=a.inheritMany
x(C.OF,[A.bNn,A.bK1])
x(C.O,[A.a9r,A.bxj,A.bfL,A.T7,A.wL,A.J4,A.Hg])
x(C.OE,[A.aKc,A.aKa,A.aKd,A.aKb])
x(C.tu,[A.bIX,A.bJK,A.bKf,A.bK2,A.bJX,A.bKw])})()
C.c2u(b.typeUniverse,JSON.parse('{"a9r":{"bXl":[]}}'))
var y=(function rtii(){var x=C.aw
return{q:x("Hg"),F:x("wL"),u:x("G<ej>"),r:x("G<J<w>>"),n:x("G<+(w,w)>"),v:x("G<a3>"),t:x("G<w>"),H:x("J<a3>"),G:x("J4"),p:x("cY"),i:x("a3"),S:x("w"),I:x("w?")}})();(function constants(){D.bBU=new A.T7(1400,62)
D.bBV=new A.T7(2000,78)
D.bBW=new A.T7(3000,90)
D.bDs=new C.dD(0,0,0)
D.bDt=new C.dD(255,255,255)})()};
(a=>{a["aozKCPjpm43JAQVxioqdzEnzLR4="]=a.current})($__dart_deferred_initializers__);