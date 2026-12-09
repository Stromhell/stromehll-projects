function buildShots(tl){return []}
window.TESTS={
 a:{dur:3,c0:[960,960,1],draw:(p,t)=>bgField('sunrise',t)+carry({x:700,y:GY+120,day:2,mode:'arms',ph:1,t})+carry({x:1250,y:GY+120,day:200,mode:'sh',ph:2,t})},
 b:{dur:3,c0:[960,900,1],draw:(p,t)=>bgFest('day',t,{mood:'laugh'})+stone(960,GY+150)+GARRICK({x:500,y:GY+140,ex:'smirk'})+LENDER({x:1500,y:GY+140,ex:'stern'})+NAN({x:1250,y:GY+140})+HERO({x:960,y:GY+150,ex:'sad'})},
 c:{dur:3,c0:[960,960,1],draw:(p,t)=>bgBarn(t,{door:'night'})+carry({x:900,y:GY+160,day:1460,mode:'sh',t,up:1})+barnShade()},
};
Object.assign(window.TESTS,{
 d:{dur:3,c0:[960,1050,1.9],draw:(p,t)=>bgField('day',t)+carry({x:520,y:GY+120,day:30,mode:'arms',ph:1,t})+carry({x:960,y:GY+120,day:365,mode:'sh',ph:2,t})+carry({x:1420,y:GY+120,day:1460,mode:'sh',t,up:0.3})},
 e:{dur:3,c0:[960,1050,1.9],draw:(p,t)=>bgFest('dusk',t,{mood:'shock'})+GARRICK({x:560,y:GY+140,ex:'smirk'})+LENDER({x:1340,y:GY+140,ex:'stern'})+NAN({x:1100,y:GY+140,ex:'smile'})+HERO({x:860,y:GY+150,ex:'sad'})+bull({x:1300,y:GY+330,s:0.5,g:0,walk:1,ph:1})+bull({x:640,y:GY+330,s:1.0,g:1,f:-1})},
});
