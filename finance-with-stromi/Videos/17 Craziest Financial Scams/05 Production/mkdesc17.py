import json,re,sys
T=json.load(open('/home/user/w17/audio/vo/timing.json'))
ids=sorted(T.keys(),key=lambda s:int(s[1:])); ids=[i for i in ids if re.fullmatch(r'S\d+',i)]
CH={'S01':'The Scam Machine','S05':'Ponzi: The Stamp That Fooled Boston','S10':'Stratton Oakmont: The Phone Room','S15':'Madoff: The Most Trusted Man on Wall Street','S22':'Galleon: The Spy Network','S27':'Theranos: One Drop of Blood','S32':"1MDB: The Country's Piggy Bank",'S38':'FTX: The Back Door','S43':'Truong My Lan: The Bank She Secretly Owned','S48':'Your Wallet: Spot the Five Levers'}
t=0; ch=[]
for i in ids:
    if i in CH: ch.append((t,CH[i]))
    t+=T[i]['dur']
fmt=lambda s:'%d:%02d'%(int(s)//60,int(s)%60)
chap='\n'.join(fmt(a)+' '+b for a,b in ch)
desc=f"""Ponzi promised 50% in 45 days. Madoff faked $64.8 billion of statements. One company said a single drop of blood could run hundreds of tests. And a bank in Vietnam was quietly emptied of about $12.5 billion. They look like different crimes, but they all run on the same machine.

In this animated story we follow that machine through a hundred years of financial fraud: Charles Ponzi in 1920 Boston, Jordan Belfort's Stratton Oakmont, Bernie Madoff, Raj Rajaratnam's Galleon insider-trading ring, Elizabeth Holmes and Theranos, the 1MDB scandal, Sam Bankman-Fried and FTX, and Truong My Lan and Saigon Commercial Bank. You'll learn the five levers every scam pulls (too-good returns, a famous face, a secret edge, hurry, and nobody checking the vault) and a simple checklist to protect your own money.

⏱️ CHAPTERS
{chap}

💬 Which scam shocked you most? Tell us in the comments.
🔔 Subscribe to Finance with Stromi for money, explained simply.

This is a cartoon retelling of real cases. Some scenes and dialogue are dramatised; Gus, Pip and the other side characters are made up. Facts come from court records, guilty pleas, verdicts and official charges as of recording. People who have been charged but not convicted (including Jho Low) deny wrongdoing and are presumed innocent. Money figures are estimates. This video is general education, not financial or legal advice.

Sources: US v. Ponzi records and Boston Post coverage (1920); SEC and US Attorney (EDNY) releases on Stratton Oakmont and Jordan Belfort; SEC v. Madoff, US v. Madoff (SDNY) and the Madoff Recovery Initiative (SIPA trustee) plus Madoff Victim Fund reports; Harry Markopolos, "No One Would Listen" (2010); US v. Rajaratnam and US v. Gupta (SDNY); John Carreyrou, "Bad Blood" (2018) and US v. Holmes (ND Cal); US DOJ 1MDB civil forfeiture complaints and the Goldman Sachs 2020 resolution; Kuala Lumpur High Court verdict on Najib Razak (Dec 2025); US v. Bankman-Fried (SDNY) and the FTX Chapter 11 plan; Ho Chi Minh City People's Court rulings on Truong My Lan (2024) and Vietnam's 2025 Penal Code amendment.

Music by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0 License, http://creativecommons.org/licenses/by/4.0/
Tracks: Hidden Agenda, Sneaky Snitch, Investigations, Thinking Music, Carefree, Dark Times, Gymnopedie No 1, Hep Cats, Wallpaper, Easy Lemon, The Entertainer, Maple Leaf Rag, Fluffing a Duck, Monkeys Spinning Monkeys.
Sound effects: BigSoundBank.com.

#Scams #Madoff #FinancialLiteracy #PersonalFinance #TrueCrime
"""
open(sys.argv[1],'w').write(desc); print(chap); print('total',fmt(t),len(desc))
