import os, zipfile, sys
src=sys.argv[1]; out=sys.argv[2]
files=['idioms.html']+['sw/'+f for f in sorted(os.listdir(src+'/sw'))]
res=''.join(f'      <file href="{f}"/>\n' for f in files)
manifest=f'''<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="say-what-idiom-book" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd http://www.imsglobal.org/xsd/imsmd_rootv1p2p1 imsmd_rootv1p2p1.xsd http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="org1">
    <organization identifier="org1">
      <title>Say What?!</title>
      <item identifier="item1" identifierref="res1" isvisible="true">
        <title>Say What?! Idioms</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="idioms.html">
{res}    </resource>
  </resources>
</manifest>
'''
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED) as z:
    z.writestr('imsmanifest.xml',manifest)
    for f in files: z.write(f'{src}/{f}',f)
print(out,len(files)+1,'files', os.path.getsize(out))
