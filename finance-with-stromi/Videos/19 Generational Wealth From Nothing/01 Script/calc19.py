# Recomputes every worked number in shots19.py (Finance 19). Run: python3 calc19.py
# Mabel is a made-up composite. Market growth uses a cautious 7%/yr assumption (US stocks did better than that 1987-2025).
def card(bal, apr, pay_fn):
    m=0; interest=0
    while bal>0.01 and m<1200:
        i=bal*apr/12; interest+=i; p=min(pay_fn(bal+i), bal+i); bal=bal+i-p; m+=1
    return m, interest
apr=0.187
m,i=card(3900,apr,lambda b:max(0.02*b,20)); print(f'$3,900 @18.7% minimum (2% or $20): {m} months = {m/12:.1f} yrs, interest ${i:,.0f}')
m,i=card(3900,apr,lambda b:200); print(f'$3,900 @18.7% fixed $200/mo: {m} months, interest ${i:,.0f}')
print('rule of 72 at 7%:', round(72/7,1),'years to double')
# 401(k) contributions by year (employee + match)
sched={}
for y in range(1987,1992): sched[y]=16000*0.06*1.5      # 6% of $16k + 50% match
for y in range(1992,2000): sched[y]=28000*0.06*1.5
for y in range(2000,2012): sched[y]=6000
for y in range(2012,2026): sched[y]=9000
def grow(r):
    v=0
    for y in range(1987,2026): v=v*(1+r)+sched.get(y,0)
    return v
tot=sum(sched.values()); v7=grow(0.07); v6=grow(0.06)
print(f'401k put in 1987-2025: ${tot:,.0f}; value end-2025 @7%: ${v7:,.0f}; @6% (1% fee): ${v6:,.0f}; fee cost ${v7-v6:,.0f}')
print(f'growth share @7%: {100*(v7-tot)/v7:.0f}% of the pot is growth, not deposits')
# laundromat
price=150000; down=30000; loan=price-down; r=0.09/12; n=120
pmt=loan*r/(1-(1+r)**-n); print(f'laundromat loan ${loan:,} @9% 10y: ${pmt:,.0f}/mo')
house_then, house_now = 78000, 300000
laund_now = 3.5*85000
print(f'laundromat value ~3.5x $85k profit: ${laund_now:,.0f}; house ${house_now:,}')
print(f'estate approx: ${v7+laund_now+house_now:,.0f}')
# Dot custodial Roth: $1,000/yr age 10..17, then grow to 65 at 7%
v=0
for a in range(10,18): v=v*1.07+1000
for a in range(18,65): v*=1.07
print(f'Dot custodial Roth $8,000 total -> age 65 @7%: ${v:,.0f}')
# same $8,000 started at 35 instead
v=0
for a in range(35,43): v=v*1.07+1000
for a in range(43,65): v*=1.07
print(f'same $8,000 from 35-42 -> 65: ${v:,.0f}')
