from retarget import *
out={'names':NAMES,'clips':{}}
W,r,i=clip('09_01',1,None,4);sel=slice(1,1+22+6);
def cut(W,r,s):return {k:v[s] for k,v in W.items()},r[s]
w,q=cut(W,r,sel);out['clips']['run']=pack(w,q,30,6);out['clips']['run']['speed']=float(np.mean(speed(q,30)))
W,r,i=clip('77_03');w,q=cut(W,r,slice(70,215));out['clips']['idle']=pack(w,q,30,25)
W,r,i=clip('16_03',1,None,4);y=r[:,1];ap=int(y.argmax());lo=int(y[:ap].argmin());print('low',lo,'apex',ap,'y',np.round(y[lo-4:ap+22],2))
w,q=cut(W,r,slice(lo-2,ap+20));out['clips']['jump']=pack(w,q,30,0);out['clips']['jump']['apex']=ap-lo+2
W,r,i=clip('40_10',1000,1700,4);q=r.copy();out['clips']['stand']=pack(W,q,30,30)
print({k:(v['n'],v.get('speed')) for k,v in out['clips'].items()})
json.dump(out,open('ath/pro-motion.json','w'),separators=(',',':'))
