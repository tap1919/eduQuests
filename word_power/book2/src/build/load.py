import sys, re, json
sys.path.insert(0,'/tmp/b2'); sys.path.insert(0,'/tmp/wp2')
from data import W
from extra import X
from battle2 import F, EXTRA
from scen2 import SCEN
CH=[]
for m in ['story2_a','story2_b','story2_c']:
    mod=__import__(m); CH+=mod.CH
