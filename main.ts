f=require('fs'),i=f.readdirSync('/input')[0],o='',c=0,q='';
for (x of (''+f.readFileSync('/input/'+i)).split('\n').slice(1).join('\n'))x==q?++c:(q&&(o+='\n'==q?'\n':c+q),q=x,c=1);
f.writeFileSync('/output/'+i.slice(0, - 2) +'out',o)