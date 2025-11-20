let DESSIN = 155;

function setup()
createCanvas(NP, NP, SVG); // Canvas SVG
translate(0, 30);
scale(1, 0.85);
noFill();
stroke(0);


let X = Array(M+1).fill(0);
let Y = Array(M+1).fill(0);
let L = Array(N).fill(0), A = Array(N).fill(0), B = Array(N).fill(0), C = Array(N).fill(0), D = Array(N).fill(0), E = Array(N).fill(0);


X[0] = 0; X[1] = NP;
Y[0] = NP/5; Y[1] = NP/5;

L[0]=1/3; L[1]=1/3; L[2]=1/3; L[3]=1/3; L[4]=1/Math.sqrt(3); L[5]=1/3; L[6]=1/3;
A[0]=PI/3; A[1]=A[0]; A[2]=0; A[3]=-A[0]; A[4]=-5*PI/6; A[5]=0; A[6]=0;
B[0]=1; B[4]=1; B[5]=1;

let XD,YD,XA,YA,X0,Y0,X1,Y1,A0,L0,I,LL,AA,BB,CC,DD,EE,T1,T2,T3,R;
beginShape();

for (let II = 0; II <= M-1; II++) {
XD = X[II]; YD = Y[II]; XA = X[II+1]; YA = Y[II+1];
X0 = XD; Y0 = YD;

A0 = (XA != XD) ? Math.atan((YA-YD)/(XA-XD)) : (PI/2 * Math.sign(YA-YD));
if ((XA-XD) < 0) A0 += PI;

L0 = Math.sqrt(Math.pow(XA-XD,2) + Math.pow(YA-YD,2));
I = 0;

while (I <= Math.pow(N, K) - 1) {
LL = L0; AA = A0; BB = 1; CC = 0; EE = 1; T1 = I;

for (let J = K-1; J >= 0; J--) {
R = Math.pow(N, J);
T2 = Math.floor(T1 / R);
T3 = (EE === 1) ? T2 : N-1-T2;

AA += BB * EE * A[T3];
LL *= L[T3];

BB = BB * (1 - 2*B[T3]);
CC = C[T3];
DD = D[T3];
EE = EE * (1 - 2*E[T3]);
T1 = T1 - T2 * R;

if (CC === 1) break;
}

X0 += LL * Math.cos(AA);
Y0 += LL * Math.sin(AA);

if (DD === 1) {
endShape();
beginShape();
vertex(X0, Y0);
} else {
vertex(X0, Y0);
}

if (CC === 1) I += R; else I += 1;
}
}

endShape();
save("dessin.svg");