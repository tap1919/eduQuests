# Usage: python3 build_scorm.py OUT.zip [GAME_DIR]
# GAME_DIR defaults to ../game (the offline play build). Its index.html is packed as words.html.
import os, zipfile, sys
here=os.path.dirname(os.path.abspath(__file__))
out=sys.argv[1]; src=sys.argv[2] if len(sys.argv)>2 else os.path.join(here,'..','game')
files=['words.html']+['wp/'+f for f in sorted(os.listdir(src+'/wp'))]
srcname={'words.html':'index.html'}
res=''.join(f'      <file href="{f}"/>\n' for f in files)
manifest=f'''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="word-power-book" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="org1">
    <organization identifier="org1">
      <title>Word Power</title>
      <item identifier="item1" identifierref="res1" isvisible="true">
        <title>Word Power</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="words.html">
{res}    </resource>
  </resources>
</manifest>
'''
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('imsmanifest.xml',manifest)
    for f in files: z.write(f'{src}/{srcname.get(f,f)}',f)
print(out,len(files)+1,'files')
