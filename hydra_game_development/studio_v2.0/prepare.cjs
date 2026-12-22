const fs=require('fs'),path=require('path');
if(!process.argv[2])throw Error('Supply the extracted ORBIT V0.4 directory');
for(const asset of ['academy/launch-orbit.webp','academy/academy-training-station.png','commander-performance/commander-welcome.mp4']){
 const source=path.resolve(process.argv[2],'assets',asset),dest=path.join(__dirname,'demo',path.basename(asset));
 if(fs.existsSync(dest)){if(!fs.readFileSync(dest).equals(fs.readFileSync(source)))throw Error('Existing asset differs: '+dest)}
 else fs.copyFileSync(source,dest,fs.constants.COPYFILE_EXCL)
}
