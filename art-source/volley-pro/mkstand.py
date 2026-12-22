from retarget import *
m=json.load(open('ath/pro-motion.json'));W,r,i=clip('40_10',200,None,40);m['clips']['idle']=pack(W,r,30,0);m['clips']['idle']['n']-=0;json.dump(m,open('spec/motion.json','w'));print(m['clips']['idle']['n'])
