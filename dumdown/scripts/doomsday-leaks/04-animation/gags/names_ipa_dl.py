# names_ipa_dd + Doomsday-leaks names
from names_ipa_dd import IPA, ph as _ph0
import re, names_ipa_dd as B
IPA.update({'Silvestri': 'sɪlvˈɛstɹi', 'Sylvie': 'sˈɪlvi', 'Clea': 'klˈeɪə', 'Latverian': 'lætvˈɛɹiən', 'VisionQuest': 'vˈɪʒən kwˈɛst', 'Octopus': 'ˈɑːktəpəs'})
B._R = re.compile(r"(?<![\w'])(" + '|'.join(sorted(map(re.escape, IPA), key=len, reverse=True)) + r")(?![\w])")
_R = B._R
def ph(t): return B.ph(t)
