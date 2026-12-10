import cv2,numpy as np
R='/mnt/project-files/What-If-You-SnapYT.App.mp4'
cap=cv2.VideoCapture(R);fps=30
def fr(t):
    cap.set(cv2.CAP_PROP_POS_FRAMES,int(t*fps));ok,f=cap.read();return f
cuts=[20+x for x in [0.1,.633,1.033,1.567,2.6,3.0,4.6,6.167,6.933,10.1,14.1,15.4,19.9,20.8,21.53,22.2,23.07,23.67,24.23,25.8,27.4,29.03,29.77,31.67,33.6,34.37,34.97,36.43,37.13,39.63,41.9,42.47,43.97,45.2]]
rows=[]
G=lambda t:cv2.cvtColor(cv2.resize(fr(t),(640,360)),cv2.COLOR_BGR2GRAY)
for a,b in zip(cuts,cuts[1:]):
    if b-a<0.6: continue
    tm=(a+b)/2
    g1=G(tm);g2=G(tm+1/30);same=float(np.abs(g1.astype(int)-g2).mean());g3=G(tm+0.2)
    fl=cv2.calcOpticalFlowFarneback(g1,g3,None,.5,3,25,3,5,1.2,0)
    ys,xs=np.mgrid[0:360:8,0:640:8];P=np.stack([xs.ravel(),ys.ravel()],1).astype(np.float32);Q=P+fl[::8,::8].reshape(-1,2)
    M,inl=cv2.estimateAffinePartial2D(P,Q,ransacReprojThreshold=1.0)
    sc=np.hypot(M[0,0],M[1,0]);res=np.linalg.norm((P@M[:,:2].T+M[:,2])-Q,axis=1)
    rows.append((round(a,1),round(b-a,1),'dup' if same<0.4 else 'new',round((sc-1)*500,1),round(M[0,2]*5,1),round(M[1,2]*5,1),round(float(inl.mean()),2),round(float(np.percentile(res,90)),1)))
print('start dur nextframe zoom%/s panx/s pany/s rigidShare residP90')
for r in rows: print(*r)
sel=[(30.1,34.1),(34.1,35.4),(45.8,47.4),(57.1,59.6)]
W=np.zeros((4*180,6*320,3),np.uint8)
for i,(a,b) in enumerate(sel):
    for j in range(6): W[i*180:(i+1)*180,j*320:(j+1)*320]=cv2.resize(fr(a+0.1+(b-a-0.2)*j/5),(320,180))
cv2.imwrite('strips.jpg',W,[cv2.IMWRITE_JPEG_QUALITY,82])
