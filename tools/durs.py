import sys, json
sys.path.insert(0,'/home/claude/ayinhet-reels/tools')
import compose2
spec=json.load(open(sys.argv[1])); out=[]
for b in spec['beats']:
    s,sr=compose2.tts(b.get('speak',b['say']),spec.get('voice','am_michael'),spec.get('speed',1.1)); out.append(round(len(s)/sr+b.get('gap',0.12),3))
print(json.dumps(out))
