K.load('expo_hall', PL + 'expo_hall.jpg');
window.SHOTS = [{ plate: 'expo_hall', cam: { z: [1, 1], x: [1280, 1280], y: [720, 720] }, init: S => {
  S.D.figs = [{ x: 600, y: 1300, s: 1, ...LT.LABTECH(), pose: 'stand' }, { x: 1000, y: 1300, s: 1.5, ...LT.STEVE(), pose: 'stand' }, { x: 1500, y: 1300, s: 1.5, ...LT.LINUS(), pose: 'sit' }, { x: 2000, y: 1300, s: 1.5, ...LT.FELIX(), pose: 'reach' }];
  S.D.live = [c => { c.strokeStyle = '#f00'; c.lineWidth = 3; for (let y = 600; y <= 1400; y += 100) { c.beginPath(); c.moveTo(0, y); c.lineTo(2560, y); c.stroke(); c.fillStyle='#ff0'; c.font='30px Anton'; c.fillText(y, 10, y-4); } }]; } }];
