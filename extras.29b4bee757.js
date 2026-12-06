/* qrcode-generator 1.4.4 — Kazuhiko Arase — MIT License */
var qrcode=function(){function i(t,r){function a(t,r){g=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(l=4*u+17),e(0,0),e(l-7,0),e(0,l-7),i(),o(),v(t,r),7<=u&&h(t),null==n&&(n=w(u,f,c)),d(n,r)}var u=t,f=y[r],g=null,l=0,n=null,c=[],s={},e=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||l<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||l<=r+n||(g[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},o=function(){for(var t=8;t<l-8;t+=1)null==g[t][6]&&(g[t][6]=t%2==0);for(var r=8;r<l-8;r+=1)null==g[6][r]&&(g[6][r]=r%2==0)},i=function(){for(var t=B.getPatternPosition(u),r=0;r<t.length;r+=1)for(var e=0;e<t.length;e+=1){var n=t[r],o=t[e];if(null==g[n][o])for(var i=-2;i<=2;i+=1)for(var a=-2;a<=2;a+=1)g[n+i][o+a]=-2==i||2==i||-2==a||2==a||0==i&&0==a}},h=function(t){for(var r=B.getBCHTypeNumber(u),e=0;e<18;e+=1){var n=!t&&1==(r>>e&1);g[Math.floor(e/3)][e%3+l-8-3]=n}for(e=0;e<18;e+=1){n=!t&&1==(r>>e&1);g[e%3+l-8-3][Math.floor(e/3)]=n}},v=function(t,r){for(var e=f<<3|r,n=B.getBCHTypeInfo(e),o=0;o<15;o+=1){var i=!t&&1==(n>>o&1);o<6?g[o][8]=i:o<8?g[o+1][8]=i:g[l-15+o][8]=i}for(o=0;o<15;o+=1){i=!t&&1==(n>>o&1);o<8?g[8][l-o-1]=i:o<9?g[8][15-o-1+1]=i:g[8][15-o-1]=i}g[l-8][8]=!t},d=function(t,r){for(var e=-1,n=l-1,o=7,i=0,a=B.getMaskFunction(r),u=l-1;0<u;u-=2)for(6==u&&(u-=1);;){for(var f=0;f<2;f+=1)if(null==g[n][u-f]){var c=!1;i<t.length&&(c=1==(t[i]>>>o&1)),a(n,u-f)&&(c=!c),g[n][u-f]=c,-1==(o-=1)&&(i+=1,o=7)}if((n+=e)<0||l<=n){n-=e,e=-e;break}}},w=function(t,r,e){for(var n=b.getRSBlocks(t,r),o=M(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=C(i[u],l.getLength()-1).mod(l);a[u]=new Array(l.getLength()-1);for(g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=0<=s?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};s.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=x(t);break;case"Alphanumeric":e=m(t);break;case"Byte":e=L(t);break;case"Kanji":e=D(t);break;default:throw"mode:"+r}c.push(e),n=null},s.isDark=function(t,r){if(t<0||l<=t||r<0||l<=r)throw t+","+r;return g[t][r]},s.getModuleCount=function(){return l},s.make=function(){if(u<1){for(var t=1;t<40;t++){for(var r=b.getRSBlocks(t,f),e=M(),n=0;n<c.length;n++){var o=c[n];e.put(o.getMode(),4),e.put(o.getLength(),B.getLengthInBits(o.getMode(),t)),o.write(e)}var i=0;for(n=0;n<r.length;n++)i+=r[n].dataCount;if(e.getLengthInBits()<=8*i)break}u=t}a(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){a(!0,e);var n=B.getLostPoint(s);(0==e||n<t)&&(t=n,r=e)}return r}())},s.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<s.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<s.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=s.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},s.createSvgTag=function(t,r,e,n){var o={};"object"==typeof t&&(t=(o=t).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,f,c=s.getModuleCount()*t+2*r,g="";for(f="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",g+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',g+=o.scalable?"":' width="'+c+'px" height="'+c+'px"',g+=' viewBox="0 0 '+c+" "+c+'" ',g+=' preserveAspectRatio="xMinYMin meet"',g+=n.text||e.text?' role="img" aria-labelledby="'+p([n.id,e.id].join(" ").trim())+'"':"",g+=">",g+=n.text?'<title id="'+p(n.id)+'">'+p(n.text)+"</title>":"",g+=e.text?'<description id="'+p(e.id)+'">'+p(e.text)+"</description>":"",g+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',g+='<path d="',a=0;a<s.getModuleCount();a+=1)for(u=a*t+r,i=0;i<s.getModuleCount();i+=1)s.isDark(a,i)&&(g+="M"+(i*t+r)+","+u+f);return g+='" stroke="transparent" fill="black"/>',g+="</svg>"},s.createDataURL=function(o,t){o=o||2,t=void 0===t?4*o:t;var r=s.getModuleCount()*o+2*t,i=t,a=r-t;return I(r,r,function(t,r){if(i<=t&&t<a&&i<=r&&r<a){var e=Math.floor((t-i)/o),n=Math.floor((r-i)/o);return s.isDark(n,e)?0:1}return 1})},s.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=s.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=s.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=p(e),o+='"'),o+="/>"};var p=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return s.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*s.getModuleCount()+2*t,u=t,f=a-t,c={"██":"█","█ ":"▀"," █":"▄","  ":" "},g={"██":"▀","█ ":"▀"," █":" ","  ":" "},l="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<f&&u<=r&&r<f&&s.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<f&&u<=r+1&&r+1<f&&s.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",l+=t<1&&f<=r+1?g[i]:c[i];l+="\n"}return a%2&&0<t?l.substring(0,l.length-a-1)+Array(1+a).join("▀"):l.substring(0,l.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=s.getModuleCount()*t+2*r,u=r,f=a-r,c=Array(t+1).join("██"),g=Array(t+1).join("  "),l="",h="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),h="",n=0;n<a;n+=1)i=1,u<=n&&n<f&&u<=e&&e<f&&s.isDark(o,Math.floor((n-u)/t))&&(i=0),h+=i?c:g;for(o=0;o<t;o+=1)l+=h+"\n"}return l.substring(0,l.length-1)},s.renderTo2dContext=function(t,r){r=r||2;for(var e=s.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=s.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},s}i.stringToBytes=(i.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,i.createStringToBytes=function(u,f){var i=function(){function t(){var t=r.read();if(-1==t)throw"eof";return t}for(var r=S(u),e=0,n={};;){var o=r.read();if(-1==o)break;var i=t(),a=t()<<8|t();n[String.fromCharCode(o<<8|i)]=a,e+=1}if(e!=f)throw e+" != "+f;return n}(),a="?".charCodeAt(0);return function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);if(n<128)r.push(n);else{var o=i[t.charAt(e)];"number"==typeof o?(255&o)==o?r.push(o):(r.push(o>>>8),r.push(255&o)):r.push(a)}}return r}};var r,t,a=1,u=2,o=4,f=8,y={L:1,M:0,Q:3,H:2},e=0,n=1,c=2,g=3,l=4,h=5,s=6,v=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],(t={}).getBCHTypeInfo=function(t){for(var r=t<<10;0<=d(r)-d(1335);)r^=1335<<d(r)-d(1335);return 21522^(t<<10|r)},t.getBCHTypeNumber=function(t){for(var r=t<<12;0<=d(r)-d(7973);)r^=7973<<d(r)-d(7973);return t<<12|r},t.getPatternPosition=function(t){return r[t-1]},t.getMaskFunction=function(t){switch(t){case e:return function(t,r){return(t+r)%2==0};case n:return function(t,r){return t%2==0};case c:return function(t,r){return r%3==0};case g:return function(t,r){return(t+r)%3==0};case l:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case h:return function(t,r){return t*r%2+t*r%3==0};case s:return function(t,r){return(t*r%2+t*r%3)%2==0};case v:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},t.getErrorCorrectPolynomial=function(t){for(var r=C([1],0),e=0;e<t;e+=1)r=r.multiply(C([1,w.gexp(e)],0));return r},t.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case o:case f:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case o:return 16;case f:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case o:return 16;case f:return 12;default:throw"mode:"+t}}},t.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);5<i&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},t);function d(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r}var w=function(){for(var r=new Array(256),e=new Array(256),t=0;t<8;t+=1)r[t]=1<<t;for(t=8;t<256;t+=1)r[t]=r[t-4]^r[t-5]^r[t-6]^r[t-8];for(t=0;t<255;t+=1)e[r[t]]=t;var n={glog:function(t){if(t<1)throw"glog("+t+")";return e[t]},gexp:function(t){for(;t<0;)t+=255;for(;256<=t;)t-=255;return r[t]}};return n}();function C(n,o){if(void 0===n.length)throw n.length+"/"+o;var r=function(){for(var t=0;t<n.length&&0==n[t];)t+=1;for(var r=new Array(n.length-t+o),e=0;e<n.length-t;e+=1)r[e]=n[e+t];return r}(),i={getAt:function(t){return r[t]},getLength:function(){return r.length},multiply:function(t){for(var r=new Array(i.getLength()+t.getLength()-1),e=0;e<i.getLength();e+=1)for(var n=0;n<t.getLength();n+=1)r[e+n]^=w.gexp(w.glog(i.getAt(e))+w.glog(t.getAt(n)));return C(r,0)},mod:function(t){if(i.getLength()-t.getLength()<0)return i;for(var r=w.glog(i.getAt(0))-w.glog(t.getAt(0)),e=new Array(i.getLength()),n=0;n<i.getLength();n+=1)e[n]=i.getAt(n);for(n=0;n<t.getLength();n+=1)e[n]^=w.gexp(w.glog(t.getAt(n))+r);return C(e,0).mod(t)}};return i}function p(){var e=[],o={writeByte:function(t){e.push(255&t)},writeShort:function(t){o.writeByte(t),o.writeByte(t>>>8)},writeBytes:function(t,r,e){r=r||0,e=e||t.length;for(var n=0;n<e;n+=1)o.writeByte(t[n+r])},writeString:function(t){for(var r=0;r<t.length;r+=1)o.writeByte(t.charCodeAt(r))},toByteArray:function(){return e},toString:function(){var t="";t+="[";for(var r=0;r<e.length;r+=1)0<r&&(t+=","),t+=e[r];return t+="]"}};return o}var k,A,b=(k=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],(A={}).getRSBlocks=function(t,r){var e=function(t,r){switch(r){case y.L:return k[4*(t-1)+0];case y.M:return k[4*(t-1)+1];case y.Q:return k[4*(t-1)+2];case y.H:return k[4*(t-1)+3];default:return}}(t,r);if(void 0===e)throw"bad rs block @ typeNumber:"+t+"/errorCorrectionLevel:"+r;for(var n,o,i=e.length/3,a=[],u=0;u<i;u+=1)for(var f=e[3*u+0],c=e[3*u+1],g=e[3*u+2],l=0;l<f;l+=1)a.push((n=g,o=void 0,(o={}).totalCount=c,o.dataCount=n,o));return a},A),M=function(){var e=[],n=0,o={getBuffer:function(){return e},getAt:function(t){var r=Math.floor(t/8);return 1==(e[r]>>>7-t%8&1)},put:function(t,r){for(var e=0;e<r;e+=1)o.putBit(1==(t>>>r-e-1&1))},getLengthInBits:function(){return n},putBit:function(t){var r=Math.floor(n/8);e.length<=r&&e.push(0),t&&(e[r]|=128>>>n%8),n+=1}};return o},x=function(t){var r=a,n=t,e={getMode:function(){return r},getLength:function(t){return n.length},write:function(t){for(var r=n,e=0;e+2<r.length;)t.put(o(r.substring(e,e+3)),10),e+=3;e<r.length&&(r.length-e==1?t.put(o(r.substring(e,e+1)),4):r.length-e==2&&t.put(o(r.substring(e,e+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return e},m=function(t){var r=u,n=t,e={getMode:function(){return r},getLength:function(t){return n.length},write:function(t){for(var r=n,e=0;e+1<r.length;)t.put(45*o(r.charAt(e))+o(r.charAt(e+1)),11),e+=2;e<r.length&&t.put(o(r.charAt(e)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return e},L=function(t){var r=o,e=i.stringToBytes(t),n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=0;r<e.length;r+=1)t.put(e[r],8)}};return n},D=function(t){var r=f,e=i.stringToBytesFuncs.SJIS;if(!e)throw"sjis not supported.";!function(){var t=e("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=e(t),n={getMode:function(){return r},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return n},S=function(t){var e=t,n=0,o=0,i=0,r={read:function(){for(;i<8;){if(n>=e.length){if(0==i)return-1;throw"unexpected end of file./"+i}var t=e.charAt(n);if(n+=1,"="==t)return i=0,-1;t.match(/^\s$/)||(o=o<<6|a(t.charCodeAt(0)),i+=6)}var r=o>>>i-8&255;return i-=8,r}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return r},I=function(t,r,e){for(var n=function(t,r){var n=t,o=r,l=new Array(t*r),e={setPixel:function(t,r,e){l[r*n+t]=e},write:function(t){t.writeString("GIF87a"),t.writeShort(n),t.writeShort(o),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(n),t.writeShort(o),t.writeByte(0);var r=i(2);t.writeByte(2);for(var e=0;255<r.length-e;)t.writeByte(255),t.writeBytes(r,e,255),e+=255;t.writeByte(r.length-e),t.writeBytes(r,e,r.length-e),t.writeByte(0),t.writeString(";")}},i=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,o=h(),i=0;i<r;i+=1)o.add(String.fromCharCode(i));o.add(String.fromCharCode(r)),o.add(String.fromCharCode(e));var a=p(),u=function(t){var e=t,n=0,o=0,r={write:function(t,r){if(t>>>r!=0)throw"length over";for(;8<=n+r;)e.writeByte(255&(t<<n|o)),r-=8-n,t>>>=8-n,n=o=0;o|=t<<n,n+=r},flush:function(){0<n&&e.writeByte(o)}};return r}(a);u.write(r,n);var f=0,c=String.fromCharCode(l[f]);for(f+=1;f<l.length;){var g=String.fromCharCode(l[f]);f+=1,o.contains(c+g)?c+=g:(u.write(o.indexOf(c),n),o.size()<4095&&(o.size()==1<<n&&(n+=1),o.add(c+g)),c=g)}return u.write(o.indexOf(c),n),u.write(e,n),u.flush(),a.toByteArray()},h=function(){var r={},e=0,n={add:function(t){if(n.contains(t))throw"dup key:"+t;r[t]=e,e+=1},size:function(){return e},indexOf:function(t){return r[t]},contains:function(t){return void 0!==r[t]}};return n};return e}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=p();n.write(a);for(var u=function(){function e(t){a+=String.fromCharCode(r(63&t))}var n=0,o=0,i=0,a="",t={},r=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return t.writeByte=function(t){for(n=n<<8|255&t,o+=8,i+=1;6<=o;)e(n>>>o-6),o-=6},t.flush=function(){if(0<o&&(e(n<<6-o),o=n=0),i%3!=0)for(var t=3-i%3,r=0;r<t;r+=1)a+="="},t.toString=function(){return a},t}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return i}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||57344<=n?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}(function(){return qrcode});
/* السجلات المدرسية — extras */
/* السجلات المدرسية — extras
   1) رمز QR في ملفات PDF للسجلات      2) شجرة إنجاز المدرسة
   3) الإدخال بالصوت                    4) دمج نسختين احتياطيتين
   5) العرض التقديمي لملف الزيارة الإشرافية
   Reads the app's state through window.__SR.get(name) (added by tools/build-extras.py). */
(function () {
  "use strict";
  var SR = function (n) { try { return window.__SR && window.__SR.get(n); } catch (e) { return undefined; } };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; }); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var opt = function (k, d) { try { var v = localStorage.getItem("sr-x-" + k); return v == null ? d : v; } catch (e) { return d; } };
  var setOpt = function (k, v) { try { localStorage.setItem("sr-x-" + k, v); } catch (e) {} };
  var toast = function (m) { var z = SR("z"); if (typeof z === "function") z(m); };
  var pct = function (d, t) { return t ? Math.round(d / t * 100) : 0; };
  var short = function (s) { return String(s || "").replace(/^معيار\s+/, ""); };

  /* ---------- 0) Unified line icons instead of emoji ----------
     sr-icons.woff (tools/build-icons.py) draws the site's emoji as Phosphor line icons. It is added
     as extra faces of the site's own font families, limited to the emoji code points, so every
     place that uses those fonts picks the icons up without any change to text or code.
     font-variant-emoji:text asks the browser not to force colour emoji; VS16 (U+FE0F), which
     still forces colour, is removed from displayed text after mapped emoji. */
  var ICON_FONT = "sr-icons.e4ce3a9d69.woff", ICON_RANGE = "U+200D,U+2139,U+23EE,U+23F0,U+23F1,U+23F3,U+25A6,U+2600,U+260E,U+2611,U+2696,U+2699,U+26A0,U+26A1,U+26BD,U+26FA,U+2705,U+2709,U+270B,U+270D,U+270F,U+2728,U+2753,U+2757,U+2795,U+2B07,U+2B50,U+FE0F,U+1F308,U+1F30D,U+1F319,U+1F31F,U+1F32A,U+1F331,U+1F333,U+1F337,U+1F33F,U+1F34E,U+1F34F,U+1F361,U+1F373,U+1F388,U+1F389,U+1F392,U+1F393,U+1F399,U+1F39F,U+1F3A1,U+1F3A4,U+1F3A8,U+1F3A9,U+1F3AB,U+1F3AD,U+1F3AF,U+1F3B2,U+1F3B5,U+1F3C5,U+1F3C6,U+1F3D6,U+1F3E0,U+1F3E5,U+1F3EB,U+1F3F0,U+1F411,U+1F440,U+1F441,U+1F442,U+1F44B,U+1F44D,U+1F44F,U+1F464,U+1F465,U+1F466,U+1F468,U+1F46A,U+1F476,U+1F48A,U+1F490,U+1F4A1,U+1F4A4,U+1F4A7,U+1F4AC,U+1F4AD,U+1F4BB,U+1F4BC,U+1F4BE,U+1F4C1,U+1F4C2,U+1F4C3,U+1F4C4,U+1F4C5,U+1F4C6,U+1F4C8,U+1F4C9,U+1F4CA,U+1F4CB,U+1F4CC,U+1F4CD,U+1F4CE,U+1F4CF,U+1F4D5,U+1F4D6,U+1F4D8,U+1F4DA,U+1F4DC,U+1F4DD,U+1F4DE,U+1F4E2,U+1F4E3,U+1F4E4,U+1F4E5,U+1F4E6,U+1F4E8,U+1F4EE,U+1F4F1,U+1F4F2,U+1F4F5,U+1F4F7,U+1F4F8,U+1F500,U+1F501,U+1F504,U+1F50A,U+1F50D,U+1F50E,U+1F511,U+1F512,U+1F514,U+1F516,U+1F517,U+1F522,U+1F525,U+1F52C,U+1F552,U+1F553,U+1F558,U+1F5A5,U+1F5A8,U+1F5BC,U+1F5C2,U+1F5D1,U+1F5D3,U+1F5E3,U+1F5FA,U+1F60A,U+1F634,U+1F64B,U+1F64C,U+1F64F,U+1F680,U+1F689,U+1F68C,U+1F6A6,U+1F6A8,U+1F6A9,U+1F6AA,U+1F6AB,U+1F6AD,U+1F6B6,U+1F6E0,U+1F914,U+1F91D,U+1F927,U+1F932,U+1F96A,U+1F9B7,U+1F9D1,U+1F9D2,U+1F9E0,U+1F9E9,U+1F9EA,U+1F9ED,U+1F9F0,U+1F9F9,U+1F9FE,U+1FA79,U+1FA7A,U+1FA91,U+1FAAA", ICON_CHARS = "\\u{2139}\\u{23EE}\\u{23F0}\\u{23F1}\\u{23F3}\\u{25A6}\\u{2600}\\u{260E}\\u{2611}\\u{2696}\\u{2699}\\u{26A0}\\u{26A1}\\u{26BD}\\u{26FA}\\u{2705}\\u{2709}\\u{270B}\\u{270D}\\u{270F}\\u{2728}\\u{2753}\\u{2757}\\u{2795}\\u{2B07}\\u{2B50}\\u{1F308}\\u{1F30D}\\u{1F319}\\u{1F31F}\\u{1F32A}\\u{1F331}\\u{1F333}\\u{1F337}\\u{1F33F}\\u{1F34E}\\u{1F34F}\\u{1F361}\\u{1F373}\\u{1F388}\\u{1F389}\\u{1F392}\\u{1F393}\\u{1F399}\\u{1F39F}\\u{1F3A1}\\u{1F3A4}\\u{1F3A8}\\u{1F3A9}\\u{1F3AB}\\u{1F3AD}\\u{1F3AF}\\u{1F3B2}\\u{1F3B5}\\u{1F3C5}\\u{1F3C6}\\u{1F3D6}\\u{1F3E0}\\u{1F3E5}\\u{1F3EB}\\u{1F3F0}\\u{1F411}\\u{1F440}\\u{1F441}\\u{1F442}\\u{1F44B}\\u{1F44D}\\u{1F44F}\\u{1F464}\\u{1F465}\\u{1F46A}\\u{1F476}\\u{1F48A}\\u{1F490}\\u{1F4A1}\\u{1F4A4}\\u{1F4A7}\\u{1F4AC}\\u{1F4AD}\\u{1F4BB}\\u{1F4BC}\\u{1F4BE}\\u{1F4C1}\\u{1F4C2}\\u{1F4C3}\\u{1F4C4}\\u{1F4C5}\\u{1F4C6}\\u{1F4C8}\\u{1F4C9}\\u{1F4CA}\\u{1F4CB}\\u{1F4CC}\\u{1F4CD}\\u{1F4CE}\\u{1F4CF}\\u{1F4D5}\\u{1F4D6}\\u{1F4D8}\\u{1F4DA}\\u{1F4DC}\\u{1F4DD}\\u{1F4DE}\\u{1F4E2}\\u{1F4E3}\\u{1F4E4}\\u{1F4E5}\\u{1F4E6}\\u{1F4E8}\\u{1F4EE}\\u{1F4F1}\\u{1F4F2}\\u{1F4F5}\\u{1F4F7}\\u{1F4F8}\\u{1F500}\\u{1F501}\\u{1F504}\\u{1F50A}\\u{1F50D}\\u{1F50E}\\u{1F511}\\u{1F512}\\u{1F514}\\u{1F516}\\u{1F517}\\u{1F522}\\u{1F525}\\u{1F52C}\\u{1F552}\\u{1F553}\\u{1F558}\\u{1F5A5}\\u{1F5A8}\\u{1F5BC}\\u{1F5C2}\\u{1F5D1}\\u{1F5D3}\\u{1F5E3}\\u{1F5FA}\\u{1F60A}\\u{1F634}\\u{1F64B}\\u{1F64C}\\u{1F64F}\\u{1F680}\\u{1F689}\\u{1F68C}\\u{1F6A6}\\u{1F6A8}\\u{1F6A9}\\u{1F6AA}\\u{1F6AB}\\u{1F6AD}\\u{1F6B6}\\u{1F6E0}\\u{1F914}\\u{1F91D}\\u{1F927}\\u{1F932}\\u{1F96A}\\u{1F9B7}\\u{1F9D2}\\u{1F9E0}\\u{1F9E9}\\u{1F9EA}\\u{1F9ED}\\u{1F9F0}\\u{1F9F9}\\u{1F9FE}\\u{1FA79}\\u{1FA7A}\\u{1FA91}\\u{1FAAA}";
  if (opt("icons", "1") === "1" && ICON_FONT.indexOf("__") !== 0) {
    var fontCss = document.createElement("style");
    fontCss.id = "srxIcons";
    fontCss.textContent = ["IBM Plex Sans Arabic", "MoeFont"].map(function (fam) {
      return '@font-face{font-family:"' + fam + '";src:url(' + ICON_FONT + ') format("woff");font-weight:100 900;font-style:normal;font-display:block;unicode-range:' + ICON_RANGE + "}";
    }).join("\n") + "\nhtml{font-variant-emoji:text}";
    document.head.appendChild(fontCss);
    var vsRe = new RegExp("([" + ICON_CHARS + "])\\uFE0F", "gu");
    var skip = function (n) { var p = n.parentElement; return !p || p.closest("textarea,input,[contenteditable],script,style"); };
    var fixText = function (n) { if (n.nodeValue.indexOf("️") >= 0 && !skip(n)) { var v = n.nodeValue.replace(vsRe, "$1"); if (v !== n.nodeValue) n.nodeValue = v; } };
    var fixTree = function (root) {
      if (root.nodeType === 3) return fixText(root);
      if (root.nodeType !== 1) return;
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t;
      while ((t = w.nextNode())) fixText(t);
    };
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") fixText(m.target);
        else m.addedNodes.forEach(fixTree);
      });
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    if (document.body) fixTree(document.body);
    document.title = document.title.replace(vsRe, "$1");
  }

  /* ---------- data ---------- */
  function stats() {
    var GA = SR("GA") || [], st = SR("st") || [], doneOf = SR("_t") || function () { return 0; };
    var B = SR("B") || { settings: {}, committees: {}, staff: [] };
    var stds = st.map(function (name) {
      var recs = GA.filter(function (r) { return r.std === name; }).map(function (r) {
        return { id: r.id, title: r.title, total: r.pages.length, done: doneOf(r) };
      });
      var total = recs.reduce(function (a, r) { return a + r.total; }, 0);
      var done = recs.reduce(function (a, r) { return a + r.done; }, 0);
      return { name: name, recs: recs, total: total, done: done };
    });
    var total = stds.reduce(function (a, s) { return a + s.total; }, 0);
    var done = stds.reduce(function (a, s) { return a + s.done; }, 0);
    var Ft = SR("Ft") || {};
    var committees = Object.keys(B.committees || {}).map(function (k) {
      var c = B.committees[k] || {}, members = (c.members || []).filter(function (m) { return m && m.name; });
      return { name: c.name || (Ft[k] && Ft[k].name) || k, members: members.length };
    }).filter(function (c) { return c.members; });
    var ev = 0; try { var I = SR("I"); ev = ((I && I("evidence", { items: [] }).items) || []).length; } catch (e) {}
    return {
      s: B.settings || {}, stds: stds, total: total, done: done,
      recsDone: stds.reduce(function (a, s) { return a + s.recs.filter(function (r) { return r.total && r.done >= r.total; }).length; }, 0),
      recs: stds.reduce(function (a, s) { return a + s.recs.length; }, 0),
      committees: committees, staff: (B.staff || []).filter(function (x) { return x && (x.name || x.n); }).length, evidence: ev
    };
  }

  /* ---------- shared UI ---------- */
  var css = document.createElement("style");
  css.textContent = [
    ".srx-ov{position:fixed;inset:0;z-index:9000;background:#0b1f1dcc;display:flex;align-items:center;justify-content:center;padding:16px}",
    ".srx-box{background:var(--sheet,#fff);color:var(--ink,#14211f);border-radius:18px;max-width:720px;width:100%;max-height:calc(100vh - 32px);overflow:auto;padding:22px;box-shadow:0 20px 60px #0006}",
    ".srx-box h2{margin:0 0 6px;font-size:20px}.srx-box p.srx-sub{margin:0 0 14px;opacity:.75;font-size:14px;line-height:1.7}",
    ".srx-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}",
    ".srx-ws{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin:6px 0 18px}.srx-wscol{min-width:0;background:var(--sheet);border:1px solid var(--rule-soft);border-radius:18px;padding:14px 16px;box-shadow:0 1px 2px #16302f0d,0 8px 24px #16302f08}.srx-wscol h2{font-size:16px;margin:0 0 8px;color:var(--ink)}.srx-wscol ul{list-style:none;margin:0;padding:0}.srx-wscol li a{display:flex;align-items:center;gap:10px;padding:8px 6px;border-radius:10px;color:var(--ink);text-decoration:none;min-height:40px}.srx-wscol li a:hover{background:var(--auto-bg)}.srx-wscol li a span:nth-child(2){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.srx-wscol li small{color:var(--ink-soft);font-size:12px;white-space:nowrap}.srx-ws-empty{margin:4px 0;color:var(--ink-soft);font-size:14px;line-height:1.8}",
    ".srx-bento{margin:0 0 20px}.srx-bhead{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin:0 2px 10px}.srx-bhead h2{font-size:20px;margin:0;color:var(--ink)}.srx-bhead a{color:var(--brand);font-weight:600;text-decoration:none;font-size:14px}.srx-bgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.srx-tile{background:var(--sheet);border:1px solid var(--rule-soft);border-radius:18px;box-shadow:0 1px 2px #16302f0d,0 8px 24px #16302f08;display:flex;flex-direction:column;transition:transform .18s ease,box-shadow .18s ease}.srx-tile:hover{transform:translateY(-2px);box-shadow:0 2px 4px #16302f12,0 14px 30px #16302f12}.srx-tile.big{grid-column:span 2;background:linear-gradient(150deg,#0e5c55,#17776d);border-color:transparent;color:#fff}.srx-tmain{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:4px;padding:16px 16px 10px;flex:1;color:inherit;text-decoration:none;border-radius:18px}.srx-tmain:focus-visible{outline:3px solid var(--hi);outline-offset:2px}.srx-tmain .ic{font-size:26px;line-height:1}.srx-tmain b{font-size:17px;margin-top:6px}.srx-tmain .d{font-size:13.5px;line-height:1.7;color:var(--ink-soft)}.srx-tile.big .srx-tmain{justify-content:center;padding:20px 22px}.srx-tile.big .ic{font-size:40px}.srx-tile.big b{font-size:24px}.srx-tile.big .d{color:#ffffffd9;font-size:15px}.srx-tsub{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 14px}.srx-tsub a{font-size:12.5px;padding:3px 10px;border-radius:999px;background:var(--auto-bg);color:var(--brand);text-decoration:none}.srx-tsub a:hover{background:#d3e9e4}",
    "@media(max-width:860px){.srx-bgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}@media(max-width:600px){.srx-ws{grid-template-columns:minmax(0,1fr)}.srx-tmain{padding:14px 14px 8px}.srx-tile.big .srx-tmain{padding:18px}}",
    ".srx-favbtn.on{background:var(--hi);border-color:#e7c76a;color:#5b4520}",
    ".srx-task{background:var(--auto-bg);border:1px solid #cfe5e0;border-radius:16px;padding:12px 14px;margin:10px 0 16px}.srx-task h2{font-size:16px;margin:0 0 8px;color:var(--brand)}.srx-task div{display:flex;flex-wrap:wrap;gap:8px}.srx-task a{background:var(--sheet);border:1px solid var(--rule-soft);border-radius:999px;padding:6px 14px;color:var(--ink);text-decoration:none;font-weight:600}.srx-task a:hover{border-color:var(--brand)}.srx-favlist{list-style:none;margin:0 0 6px;padding:0}.srx-favlist a{display:block;padding:10px 8px;border-bottom:1px solid var(--rule-soft);color:var(--ink);text-decoration:none}",
    ".srx-tab{display:none}@media(max-width:760px){.srx-tab{display:grid;grid-template-columns:repeat(4,1fr);position:fixed;inset:auto 0 0 0;z-index:60;background:#fffffff2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-top:1px solid var(--rule);padding:4px 4px calc(4px + env(safe-area-inset-bottom))}.srx-tab a,.srx-tab button{all:unset;display:flex;flex-direction:column;align-items:center;gap:1px;padding:6px 0;font-size:11.5px;color:var(--ink-soft);border-radius:12px;cursor:pointer;min-height:44px;justify-content:center}.srx-tab span{font-size:19px;line-height:1.1;filter:grayscale(1);opacity:.75}.srx-tab .on{color:var(--brand);font-weight:700;background:var(--auto-bg)}.srx-tab .on span{filter:none;opacity:1}body{padding-bottom:calc(64px + env(safe-area-inset-bottom))}#readBtn,.readbtn{bottom:calc(76px + env(safe-area-inset-bottom))!important}#srxMic{bottom:calc(76px + env(safe-area-inset-bottom))!important}.toast{bottom:calc(80px + env(safe-area-inset-bottom))!important}}@media print{.srx-tab,.srx-ws,.srx-bento,.srx-task,.srx-favbtn{display:none!important}}",
    ".srx-licbar{display:flex;align-items:center;justify-content:center;gap:12px;flex-wrap:wrap;padding:7px 14px;background:#f4efe3;color:#5b4520;font-size:14px;border-bottom:1px solid #e6dcc4}.srx-licbar button{font:inherit;font-size:13px;border:1px solid #a0712b;background:#fff;color:#7a5418;border-radius:999px;padding:3px 14px;cursor:pointer}.srx-licbar.is-locked{background:#fbeae6;color:#7d2f22;border-color:#efc9c0}.srx-licbar.is-locked button{background:#0E5C55;border-color:#0E5C55;color:#fff}",
    "@media print{body.srx-locked>*{display:none!important}body.srx-locked:before{content:'البرنامج للاطلاع فقط حتى تفعيل الاشتراك';display:block;padding:40px;font-size:20px;text-align:center}}",
    ".srx-steps{margin:0 0 12px;padding-inline-start:22px;line-height:1.9;font-size:15px}.srx-steps li{margin-bottom:4px}a.srx-btn{text-decoration:none;display:inline-flex;align-items:center}",
    ".srx-btn{font:inherit;font-weight:700;border-radius:10px;padding:10px 16px;border:1px solid var(--rule,#d5ddd9);background:var(--sheet,#fff);color:inherit;cursor:pointer}",
    ".srx-btn.pri{background:#0e5c55;border-color:#0e5c55;color:#fff}.srx-btn:disabled{opacity:.5;cursor:default}",
    ".srx-file{display:block;border:1.5px dashed var(--rule,#c9d3cf);border-radius:12px;padding:12px;margin-top:10px;font-size:14px}",
    ".srx-file b{display:block;margin-bottom:6px}.srx-file small{display:block;margin-top:6px;opacity:.75}",
    ".srx-sum{margin-top:12px;font-size:14px;line-height:1.9;background:var(--auto-bg,#f2f6f4);border-radius:10px;padding:10px 14px}",
    ".srx-sw{display:flex!important;align-items:center;gap:6px;margin-top:6px;font-size:13px;font-weight:700;color:#0e5c55}",
    ".srx-tree svg{width:100%;height:auto;display:block}",
    /* voice */
    "#srxMic{position:fixed;z-index:8500;inset-inline-start:16px;bottom:84px;width:52px;height:52px;border-radius:50%;border:0;background:#0e5c55;color:#fff;font-size:22px;box-shadow:0 6px 18px #0004;cursor:pointer;display:none;align-items:center;justify-content:center}",
    "#srxMic.on{display:flex}#srxMic.rec{background:#c0392b;animation:srxp 1.2s infinite}",
    "@keyframes srxp{0%{box-shadow:0 0 0 0 #c0392b88}70%{box-shadow:0 0 0 14px #c0392b00}100%{box-shadow:0 0 0 0 #c0392b00}}",
    "@media (prefers-reduced-motion:reduce){#srxMic.rec{animation:none}}",
    /* presentation */
    ".srx-pres{position:fixed;inset:0;z-index:9500;background:#0e3b37;color:#fff;display:flex;flex-direction:column;font-family:inherit}",
    ".srx-slide{flex:1;display:none;flex-direction:column;align-items:center;justify-content:safe center;text-align:center;padding:32px 24px;overflow:auto}",
    ".srx-slide.on{display:flex}.srx-slide h1{font-size:clamp(26px,4.5vw,52px);margin:0 0 12px}.srx-slide h2{font-size:clamp(20px,3vw,34px);margin:0 0 18px;color:#f2b53a}",
    ".srx-slide .big{font-size:clamp(64px,14vw,160px);font-weight:700;line-height:1;color:#f2b53a}.srx-slide .lead{font-size:clamp(15px,2vw,22px);opacity:.9;line-height:1.8}",
    ".srx-slide img.logo{max-width:140px;max-height:140px;background:#fff;border-radius:16px;padding:10px;margin-bottom:18px}",
    ".srx-bars{width:min(900px,100%);display:grid;gap:10px;text-align:start}",
    ".srx-bars div{display:grid;grid-template-columns:minmax(120px,1.3fr) 3fr 56px;gap:10px;align-items:center;font-size:clamp(13px,1.6vw,18px)}",
    ".srx-bars i{display:block;height:14px;border-radius:8px;background:#ffffff26;overflow:hidden}.srx-bars i b{display:block;height:100%;background:#f2b53a;border-radius:8px}",
    ".srx-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;width:min(900px,100%)}",
    ".srx-kpis div{background:#ffffff14;border-radius:16px;padding:18px}.srx-kpis b{display:block;font-size:clamp(30px,5vw,54px);color:#f2b53a}",
    ".srx-clist{columns:2 220px;width:min(900px,100%);text-align:start;font-size:clamp(13px,1.6vw,18px);line-height:2}",
    ".srx-pres .srx-tree{width:auto;max-width:100%;background:#fff;border-radius:18px;padding:8px}",
    ".srx-pres .srx-tree svg{height:calc(100vh - 190px);max-height:660px;min-height:260px;width:auto;max-width:100%}",
    ".srx-nav{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px calc(10px + env(safe-area-inset-bottom,0px));background:#0a2e2b}",
    ".srx-nav button{font:inherit;font-weight:700;background:#ffffff1f;color:#fff;border:0;border-radius:10px;padding:10px 16px;cursor:pointer;white-space:nowrap}",
    "@media (max-width:480px){.srx-nav{gap:6px;padding-inline:10px}.srx-nav button{padding:9px 10px;font-size:14px}.srx-dots i{width:6px;height:6px}}",
    ".srx-dots{display:flex;gap:6px}.srx-dots i{width:8px;height:8px;border-radius:50%;background:#ffffff40}.srx-dots i.on{background:#f2b53a}"
  ].join("\n");
  document.head.appendChild(css);

  function modal(html) {
    var ov = document.createElement("div");
    ov.className = "srx-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true");
    ov.innerHTML = '<div class="srx-box">' + html + "</div>";
    /* On phones, a page wider than the screen (e.g. the attendance table) widens the layout
       viewport and pushes a fixed overlay off-screen; clip sideways overflow while open. */
    var H = document.documentElement, oldX = [H.style.overflowX, document.body.style.overflowX];
    H.style.overflowX = document.body.style.overflowX = "hidden";
    var close = function () {
      ov.remove(); document.removeEventListener("keydown", onKey);
      H.style.overflowX = oldX[0]; document.body.style.overflowX = oldX[1];
    };
    var onKey = function (e) { if (e.key === "Escape") close(); };
    ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("[data-close]")) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
    var f = ov.querySelector("button,input"); if (f) f.focus();
    return { el: ov, close: close };
  }
  function saveFile(name, blob, ext) {
    var Ht = SR("Ht");
    if (typeof Ht === "function") return Ht(name, blob, ext);
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name + "." + ext;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* Public address of the site. Inside the desktop app (app://) links and QR codes still point to the web site. */
  var PUBLIC_SITE = "https://victorysaudi0-svg.github.io/school-sejelat/";
  function siteBase() { return /^https?:$/.test(location.protocol) ? location.origin + location.pathname : PUBLIC_SITE; }

  /* ---------- 1) QR code on PDFs ---------- */
  function pageUrl() {
    var h = location.hash || "";
    if (!/^#r-[\w-]+/.test(h)) return "";
    return siteBase() + h.match(/^#r-[\w-]+/)[0];
  }
  function qrSrc(url) { var q = window.qrcode(0, "M"); q.addData(url); q.make(); return q.createDataURL(8, 0); }
  function qrBlock(url) {
    return '<div class="srx-qr" style="position:absolute;left:11.5mm;top:14.5mm;display:flex;align-items:center;gap:2mm;direction:ltr;z-index:5">' +
      '<img src="' + qrSrc(url) + '" alt="" style="display:block;width:13mm;height:13mm;image-rendering:pixelated">' +
      '<span dir="rtl" style="text-align:right;font:500 6.5pt/1.4 \'IBM Plex Sans Arabic\',sans-serif;color:#666">امسح الرمز<br>لفتح السجل</span></div>';
  }
  /* Ks(): called with the laid-out A4 page elements, before each is captured into the PDF. */
  window.__srPages = function (pages) {
    if (opt("qr", "1") !== "1") return;
    var url = pageUrl(); if (!url) return;
    var html = qrBlock(url);
    pages.forEach(function (pg) {
      if (getComputedStyle(pg).position === "static") pg.style.position = "relative";
      pg.insertAdjacentHTML("beforeend", html);
    });
  };
  /* Ht(…,"html"): full HTML documents (certificates, letters…) — only record pages get a QR. */
  window.__srPrint = function (name, data) {
    if (opt("qr", "1") !== "1" || typeof data !== "string") return data;
    var url = pageUrl(); if (!url) return data;
    var block = qrBlock(url);
    var withBlocks = data.replace(/(<(div|section)\b[^>]*\bclass="(?:pg|p|c)(?:\s[^"]*)?"[^>]*>)/g, "$1" + block);
    if (withBlocks === data) return data;
    var style = "<style>.pg,.p,.c{position:relative}</style>";
    return /<\/head>/i.test(withBlocks) ? withBlocks.replace(/<\/head>/i, style + "</head>") : style + withBlocks;
  };

  /* ---------- 2) Achievement tree ---------- */
  function treeSvg(S) {
    var W = 800, H = 690, cx = W / 2, base = 640, top = 175;
    var out = [], leaves = [], labels = [], canopy = [], branches = [];
    var halo = ' stroke="#f6faf7" stroke-width="5" stroke-linejoin="round" paint-order="stroke"';
    var stds = S.stds.filter(function (s) { return s.recs.length; }), n = stds.length;
    stds.forEach(function (sd, i) {
      var side = i % 2 ? 1 : -1;
      var y0 = base - 120 - (base - 120 - top - 10) * (i / Math.max(1, n - 1));
      var len = 175 + 80 * Math.sin(Math.PI * (i + 0.5) / n);
      var x1 = cx + side * len, y1 = y0 - 70;
      var mx = cx + side * len * 0.5, my = y0 - 8;
      branches.push('<path d="M' + cx + " " + y0 + " Q" + mx + " " + my + " " + x1 + " " + y1 + '" stroke="#7a5233" stroke-width="' + (10 - i * 0.5).toFixed(1) + '" fill="none" stroke-linecap="round"/>');
      canopy.push('<circle cx="' + (cx + side * len * 0.62).toFixed(0) + '" cy="' + (y0 - 46).toFixed(0) + '" r="62"/>', '<circle cx="' + x1.toFixed(0) + '" cy="' + (y1 + 4).toFixed(0) + '" r="48"/>');
      var m = sd.recs.length;
      sd.recs.forEach(function (r, k) {
        var t = 0.28 + 0.72 * (k + 0.5) / m;
        var bx = (1 - t) * (1 - t) * cx + 2 * (1 - t) * t * mx + t * t * x1;
        var by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
        var dx = 2 * (1 - t) * (mx - cx) + 2 * t * (x1 - mx), dy = 2 * (1 - t) * (my - y0) + 2 * t * (y1 - my);
        var L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
        var off = (k % 2 ? 1 : -1) * (11 + (k % 3) * 6);
        var lx = bx + nx * off, ly = by + ny * off;
        var ang = Math.atan2(dy, dx) * 180 / Math.PI + (k % 2 ? 40 : -40);
        var p = r.total ? r.done / r.total : 0;
        var fill = p >= 1 ? "#2e9e5b" : p > 0 ? "#a6d8b0" : "#ffffff";
        var stroke = p >= 1 ? "#1f7a43" : p > 0 ? "#4fae69" : "#b7c8bb";
        leaves.push('<ellipse cx="' + lx.toFixed(1) + '" cy="' + ly.toFixed(1) + '" rx="12" ry="6.5" transform="rotate(' + ang.toFixed(0) + " " + lx.toFixed(1) + " " + ly.toFixed(1) + ')" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.4"><title>' + esc(r.title) + " — " + AR(pct(r.done, r.total)) + "٪</title></ellipse>");
      });
      var tx = Math.max(150, Math.min(W - 150, x1 + side * 6)).toFixed(0);
      labels.push('<text x="' + tx + '" y="' + (y1 - 26).toFixed(0) + '" font-size="14" font-weight="700" fill="#16423c" text-anchor="middle"' + halo + ">" + esc(short(sd.name)) + "</text>");
      labels.push('<text x="' + tx + '" y="' + (y1 - 10).toFixed(0) + '" font-size="13" font-weight="700" fill="#2e9e5b" text-anchor="middle"' + halo + ">" + AR(pct(sd.done, sd.total)) + "٪</text>");
    });
    var P = pct(S.done, S.total);
    out.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" font-family="IBM Plex Sans Arabic, Tahoma, sans-serif" direction="rtl">');
    out.push('<rect width="' + W + '" height="' + H + '" fill="#f6faf7"/>');
    out.push('<g fill="#e2f1e5">' + canopy.join("") + '<ellipse cx="' + cx + '" cy="' + (top + 40) + '" rx="120" ry="80"/></g>');
    out.push('<ellipse cx="' + cx + '" cy="' + (base + 10) + '" rx="320" ry="20" fill="#d9e8da"/>');
    out.push('<path d="M' + (cx - 30) + " " + (base + 8) + " C" + (cx - 14) + " " + (base - 130) + " " + (cx - 16) + " " + (top + 60) + " " + cx + " " + (top - 10) +
      " C" + (cx + 16) + " " + (top + 60) + " " + (cx + 14) + " " + (base - 130) + " " + (cx + 30) + " " + (base + 8) + 'Z" fill="#7a5233"/>');
    out.push(branches.join(""), leaves.join(""), labels.join(""));
    out.push('<text x="' + cx + '" y="44" font-size="27" font-weight="700" fill="#0e3b37" text-anchor="middle">شجرة إنجاز ' + esc(S.s.school || "المدرسة") + "</text>");
    out.push('<text x="' + cx + '" y="76" font-size="16" fill="#4f6f69" text-anchor="middle">' + AR(P) + "٪ من الصفحات منجزة · " + AR(S.recsDone) + " من " + AR(S.recs) + " سجلًا مكتمل</text>");
    var ly = H - 14;
    out.push('<g font-size="13" fill="#4f6f69" text-anchor="start">' +
      '<ellipse cx="' + (cx + 170) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#2e9e5b"/><text x="' + (cx + 154) + '" y="' + ly + '">سجل مكتمل</text>' +
      '<ellipse cx="' + (cx + 40) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#a6d8b0" stroke="#4fae69"/><text x="' + (cx + 24) + '" y="' + ly + '">قيد الإنجاز</text>' +
      '<ellipse cx="' + (cx - 90) + '" cy="' + (ly - 4) + '" rx="10" ry="6" fill="#fff" stroke="#b7c8bb"/><text x="' + (cx - 106) + '" y="' + ly + '">لم يبدأ</text></g>');
    out.push("</svg>");
    return out.join("");
  }
  function svgToPng(svg, w, cb) {
    var img = new Image(), url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    img.onload = function () {
      var c = document.createElement("canvas"), r = img.height / img.width;
      c.width = w; c.height = Math.round(w * r);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); c.toBlob(cb, "image/png");
    };
    img.onerror = function () { URL.revokeObjectURL(url); cb(null); };
    img.src = url;
  }
  function openTree() {
    var S = stats(), svg = treeSvg(S);
    var m = modal('<h2>🌳 شجرة إنجاز المدرسة</h2><p class="srx-sub">كل ورقة سجل، وكل غصن معيار. تخضرّ الورقة كلما أنجزت صفحات سجلها، فاملأ شجرتك قبل زيارة المشرف.</p>' +
      '<div class="srx-tree">' + svg + '</div><div class="srx-row"><button class="srx-btn pri" id="srxTreeDl">⬇ تنزيل صورة للمشاركة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxTreeDl").onclick = function () {
      svgToPng(svg, 1600, function (b) { if (b) saveFile("شجرة إنجاز " + (S.s.school || "المدرسة"), b, "png"); else toast("تعذّر تجهيز الصورة"); });
    };
  }

  /* ---------- 3) Voice input ---------- */
  var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Rec) {
    var mic = document.createElement("button");
    mic.id = "srxMic"; mic.type = "button"; mic.textContent = "🎤";
    mic.setAttribute("aria-label", "اكتب بالصوت"); mic.title = "اكتب بالصوت";
    document.body.appendChild(mic);
    var target = null, rec = null;
    var editable = function (el) {
      if (!el || el === mic) return false;
      if (el.isContentEditable) return true;
      if (el.tagName === "TEXTAREA") return !el.readOnly && !el.disabled;
      return el.tagName === "INPUT" && /^(text|search|)$/i.test(el.getAttribute("type") || "") && !el.readOnly && !el.disabled;
    };
    var stop = function () { try { rec && rec.stop(); } catch (e) {} };
    document.addEventListener("focusin", function (e) {
      if (opt("voice", "1") !== "1") return;
      if (editable(e.target)) { target = e.target; mic.classList.add("on"); }
    });
    document.addEventListener("focusout", function () {
      setTimeout(function () { if (!rec && !editable(document.activeElement)) mic.classList.remove("on"); }, 200);
    });
    mic.addEventListener("mousedown", function (e) { e.preventDefault(); });   // keep the caret in the field
    mic.addEventListener("click", function () {
      if (rec) { stop(); return; }
      if (!target || !document.contains(target)) return;
      rec = new Rec(); rec.lang = "ar-SA"; rec.interimResults = false; rec.continuous = true;
      rec.onresult = function (ev) {
        var txt = "";
        for (var i = ev.resultIndex; i < ev.results.length; i++) if (ev.results[i].isFinal) txt += ev.results[i][0].transcript;
        if (!txt) return;
        target.focus();
        var cur = target.isContentEditable ? "" : (target.value || "");
        var pre = target.isContentEditable ? "" : cur.slice(0, target.selectionStart || 0);
        txt = (pre && !/\s$/.test(pre) ? " " : "") + txt.trim();
        if (!document.execCommand("insertText", false, txt) && !target.isContentEditable) {
          target.value = cur + txt; target.dispatchEvent(new Event("input", { bubbles: true }));
        }
      };
      rec.onerror = function (ev) {
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") toast("اسمح للموقع باستخدام الميكروفون من إعدادات المتصفح");
        else if (ev.error !== "no-speech" && ev.error !== "aborted") toast("تعذّر التعرّف على الصوت، حاول مرة أخرى");
      };
      rec.onend = function () { rec = null; mic.classList.remove("rec"); mic.textContent = "🎤"; mic.title = "اكتب بالصوت"; };
      try { rec.start(); mic.classList.add("rec"); mic.textContent = "■"; mic.title = "إيقاف التسجيل"; toast("🎤 تكلّم الآن… اضغط مرة أخرى للإيقاف"); }
      catch (e) { rec = null; }
    });
    addEventListener("hashchange", stop);
  }

  /* ---------- 4) Merge two backups ---------- */
  var isObj = function (v) { return v && typeof v === "object" && !Array.isArray(v); };
  var empty = function (v) { return v == null || v === "" || (Array.isArray(v) && !v.length) || (isObj(v) && !Object.keys(v).length); };
  /* Lists are merged item by item only when every item has its own id (or name) and no
     two items share one; positional lists (scores, survey answers, member ids…) are taken
     whole from the newer copy, so nothing is reordered, deduplicated or lost. */
  function itemKey(x) {
    if (!isObj(x)) return null;
    return x.id != null && x.id !== "" ? "id:" + x.id : x.name ? "name:" + x.name : null;
  }
  function keyed(arr) {
    var seen = {};
    return arr.every(function (x) { var k = itemKey(x); if (!k || seen[k]) return false; seen[k] = 1; return true; });
  }
  function mergeVal(older, newer) {
    if (empty(newer)) return older === undefined ? newer : older;
    if (empty(older)) return newer;
    if (Array.isArray(older) && Array.isArray(newer)) {
      if (!keyed(older) || !keyed(newer)) return newer;
      var map = new Map(), order = [];
      older.concat(newer).forEach(function (x) {
        var k = itemKey(x);
        if (!map.has(k)) order.push(k);
        map.set(k, map.has(k) ? mergeVal(map.get(k), x) : x);
      });
      return order.map(function (k) { return map.get(k); });
    }
    if (isObj(older) && isObj(newer)) {
      var o = {};
      Object.keys(older).concat(Object.keys(newer)).forEach(function (k) { if (!(k in o)) o[k] = mergeVal(older[k], newer[k]); });
      return o;
    }
    return newer;
  }
  function count(b) {
    var n = function (o) { return o ? Object.keys(o).length : 0; };
    return { staff: (b.staff || []).length, comm: n(b.committees), pages: n(b.pages), done: Object.keys(b.done || {}).filter(function (k) { return b.done[k]; }).length, extra: n(b.extra) };
  }
  function openMerge() {
    var m = modal('<h2>🔀 دمج نسختين احتياطيتين</h2><p class="srx-sub">لو عمل أكثر من شخص على أجهزة مختلفة (القائد والوكيل مثلًا): نزّل نسخة احتياطية من كل جهاز، ثم اخترهما هنا لتحصل على ملف واحد يجمع عمل الجميع. بياناتك الحالية لا تتغير؛ استرجع الملف المدموج من صفحة «النسخة الاحتياطية» عندما تكون جاهزًا.</p>' +
      '<label class="srx-file"><b>النسخة الأولى</b><input type="file" accept=".json,application/json" id="srxF1"><small id="srxI1"></small></label>' +
      '<label class="srx-file"><b>النسخة الثانية</b><input type="file" accept=".json,application/json" id="srxF2"><small id="srxI2"></small></label>' +
      '<div class="srx-sum" id="srxSum" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxGo" disabled>⬇ تنزيل النسخة المدموجة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var files = [null, null];
    var read = function (i) {
      var inp = m.el.querySelector("#srxF" + (i + 1)), info = m.el.querySelector("#srxI" + (i + 1));
      inp.onchange = function () {
        files[i] = null; info.textContent = ""; update();
        var f = inp.files[0]; if (!f) return;
        f.text().then(function (t) {
          var d; try { d = JSON.parse(t); } catch (e) {}
          if (!d || d.app !== "school-records") { info.textContent = "⚠️ هذا الملف ليس نسخة احتياطية من السجلات المدرسية"; return; }
          files[i] = d; var c = count(d);
          info.textContent = "✓ " + (d.settings && d.settings.school || "") + " · " + (d.at ? new Date(d.at).toLocaleDateString("ar-SA") : "") +
            " · " + AR(c.staff) + " منسوبًا · " + AR(c.comm) + " لجنة · " + AR(c.done) + " صفحة منجزة";
          if (d.at) { var O = SR("O"); try { info.textContent = info.textContent.replace(new Date(d.at).toLocaleDateString("ar-SA"), O(d.at.slice(0, 10))); } catch (e) {} }
          update();
        });
      };
    };
    var merged = null;
    var update = function () {
      var go = m.el.querySelector("#srxGo"), sum = m.el.querySelector("#srxSum");
      merged = null; go.disabled = true; sum.hidden = true;
      if (!files[0] || !files[1]) return;
      var a = files[0], b = files[1];
      if ((a.at || "") > (b.at || "")) { var t = a; a = b; b = t; }      // b = the newer copy wins conflicts
      var keep = { app: "school-records", v: Math.max(+a.v || 1, +b.v || 1), at: new Date().toISOString() };
      merged = Object.assign({}, mergeVal(a, b), keep);
      merged.done = Object.assign({}, a.done || {}, b.done || {});
      Object.keys(merged.done).forEach(function (k) { merged.done[k] = !!((a.done || {})[k] || (b.done || {})[k]); });
      var c = count(merged);
      sum.innerHTML = "<b>النتيجة بعد الدمج:</b><br>" + AR(c.staff) + " منسوبًا · " + AR(c.comm) + " لجنة وفريقًا · " + AR(c.done) + " صفحة منجزة · " + AR(c.pages) + " صفحة معدّلة<br><small>عند اختلاف القيمة نفسها في النسختين تُعتمد النسخة الأحدث.</small>";
      sum.hidden = false; go.disabled = false;
    };
    read(0); read(1);
    m.el.querySelector("#srxGo").onclick = function () {
      if (!merged) return;
      var name = "نسخة مدموجة - " + ((merged.settings && merged.settings.school) || "السجلات المدرسية") + " - " + new Date().toISOString().slice(0, 10);
      saveFile(name, new Blob([JSON.stringify(merged)], { type: "application/json" }), "json");
    };
  }

  /* ---------- 5) Visit-file presentation ---------- */
  function openPresentation() {
    var S = stats(), P = pct(S.done, S.total), s = S.s;
    var slides = [];
    slides.push('<div id="srxLogo"></div><h1>' + esc(s.school || "المدرسة") + '</h1><p class="lead">' + esc([s.admin, s.stage ? "المرحلة " + s.stage : "", s.year ? "العام الدراسي " + s.year + "هـ" : ""].filter(Boolean).join(" · ")) + "</p>" +
      (s.principal ? '<p class="lead">قائد المدرسة: ' + esc(s.principal) + "</p>" : ""));
    slides.push('<h2>جاهزية السجلات</h2><div class="big">' + AR(P) + '٪</div><p class="lead">' + AR(S.done) + " من " + AR(S.total) + " صفحة منجزة · " + AR(S.recsDone) + " من " + AR(S.recs) + " سجلًا مكتمل</p>");
    slides.push('<h2>الإنجاز حسب المعايير</h2><div class="srx-bars">' + S.stds.map(function (sd) {
      var p = pct(sd.done, sd.total);
      return "<div><span>" + esc(short(sd.name)) + '</span><i><b style="width:' + p + '%"></b></i><span>' + AR(p) + "٪</span></div>";
    }).join("") + "</div>");
    slides.push('<h2>شجرة إنجاز المدرسة</h2><div class="srx-tree">' + treeSvg(S) + "</div>");
    slides.push('<h2>فريق المدرسة</h2><div class="srx-kpis"><div><b>' + AR(S.staff) + "</b>منسوبًا</div><div><b>" + AR(S.committees.length) + "</b>لجنة وفريقًا</div><div><b>" + AR(S.evidence) + "</b>شاهدًا موثّقًا</div></div>" +
      (S.committees.length ? '<div class="srx-clist" style="margin-top:20px">' + S.committees.map(function (c) { return "• " + esc(c.name) + " (" + AR(c.members) + ")"; }).join("<br>") + "</div>" : ""));
    slides.push("<h1>شكرًا لزيارتكم</h1><p class=\"lead\">" + esc(s.school || "") + "</p>");

    var el = document.createElement("div");
    el.className = "srx-pres"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "عرض ملف الزيارة");
    el.innerHTML = slides.map(function (h, i) { return '<section class="srx-slide' + (i ? "" : " on") + '">' + h + "</section>"; }).join("") +
      '<div class="srx-nav"><button id="srxNext">التالي ←</button><div class="srx-dots">' + slides.map(function (_, i) { return '<i class="' + (i ? "" : "on") + '"></i>'; }).join("") +
      '</div><span style="display:flex;gap:8px"><button id="srxPrev">→ السابق</button><button id="srxX">✕ إنهاء</button></span></div>';
    document.body.appendChild(el);
    var i = 0, secs = el.querySelectorAll(".srx-slide"), dots = el.querySelectorAll(".srx-dots i");
    var go = function (n) {
      i = Math.max(0, Math.min(secs.length - 1, n));
      secs.forEach(function (x, k) { x.classList.toggle("on", k === i); });
      dots.forEach(function (x, k) { x.classList.toggle("on", k === i); });
    };
    var end = function () {
      document.removeEventListener("keydown", key);
      if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
      el.remove();
    };
    var key = function (e) {
      if (e.key === "Escape") end();
      else if (e.key === "ArrowLeft" || e.key === " " || e.key === "PageDown") { e.preventDefault(); go(i + 1); }   // RTL: left = next
      else if (e.key === "ArrowRight" || e.key === "PageUp") { e.preventDefault(); go(i - 1); }
    };
    document.addEventListener("keydown", key);
    el.querySelector("#srxNext").onclick = function () { go(i + 1); };
    el.querySelector("#srxPrev").onclick = function () { go(i - 1); };
    el.querySelector("#srxX").onclick = end;
    var x0 = null;
    el.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    el.addEventListener("touchend", function (e) {
      if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) go(dx > 0 ? i + 1 : i - 1);   // RTL: swipe right = next
    });
    if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    var qn = SR("qn");
    if (typeof qn === "function") qn().then(function (src) {
      var box = el.querySelector("#srxLogo"); if (src && box) box.innerHTML = '<img class="logo" src="' + esc(src) + '" alt="شعار المدرسة">';
    }).catch(function () {});
  }

  /* ---------- 6) Student QR cards + camera scanner for late arrivals ---------- */
  var JSQR_SRC = "jsqr.80ce3eb485.js";                      // filled in by tools/build-extras.py
  var CODE_PREFIX = "SRS:";                       // card QR = "SRS:" + student id (no names inside)
  var students = function () { try { return (SR("lA") || function () { return []; })() || []; } catch (e) { return []; } };
  var classes = function () { try { return (SR("fA") || function () { return []; })() || []; } catch (e) { return []; } };
  var hhmm = function () { var d = new Date(); return ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); };

  function cardHtml(s, S) {
    var q = window.qrcode(0, "M"); q.addData(CODE_PREFIX + s.id); q.make();
    return '<div style="width:85mm;height:54mm;box-sizing:border-box;border:.3mm solid #0e5c55;border-radius:3mm;overflow:hidden;display:flex;flex-direction:column;background:#fff;direction:rtl;font-family:\'IBM Plex Sans Arabic\',sans-serif">' +
      '<div style="background:#0e5c55;color:#fff;padding:2mm 3mm;font:700 8.5pt/1.3 \'IBM Plex Sans Arabic\',sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">' + esc(S.school || "المدرسة") + "</div>" +
      '<div style="flex:1;display:flex;align-items:center;gap:3mm;padding:2.5mm 3mm">' +
      '<div style="flex:1;min-width:0"><div style="font:700 12pt/1.35 \'IBM Plex Sans Arabic\',sans-serif;color:#14211f">' + esc(s.name) + '</div>' +
      '<div style="font:500 9pt/1.6 \'IBM Plex Sans Arabic\',sans-serif;color:#4f6f69">الفصل: ' + esc(s.cls || "—") + "</div>" +
      '<div style="font:400 7pt/1.5 \'IBM Plex Sans Arabic\',sans-serif;color:#7a8f8a;margin-top:1mm">بطاقة الطالب' + (S.year ? " · " + esc(S.year) + "هـ" : "") + "</div></div>" +
      '<img src="' + q.createDataURL(6, 0) + '" alt="" style="width:30mm;height:30mm;image-rendering:pixelated;flex:none"></div></div>';
  }
  function printCards(cls) {
    var Ks = SR("Ks"), S = (SR("B") || {}).settings || {};
    var list = students().filter(function (s) { return s && s.id && s.name && (!cls || s.cls === cls); });
    if (!list.length) { toast("لا يوجد طلاب في هذا الفصل. أضفهم من «الطلاب والفصول»."); return; }
    list.sort(function (a, b) { return String(a.cls || "").localeCompare(String(b.cls || ""), "ar") || String(a.name).localeCompare(String(b.name), "ar"); });
    var rows = [];
    for (var i = 0; i < list.length; i += 2)
      rows.push('<div class="srx-cardrow" style="display:flex;gap:6mm;justify-content:center;margin:0 0 5mm">' + cardHtml(list[i], S) + (list[i + 1] ? cardHtml(list[i + 1], S) : '<div style="width:85mm"></div>') + "</div>");
    var title = "بطاقات الطلاب" + (cls ? " - " + cls : "");
    if (typeof Ks === "function") Ks(title, [{ title: title, html: '<p style="text-align:center;font-size:10pt;color:#555;margin:0 0 4mm">قصّ البطاقات على الحواف، ويمكن تغليفها لتدوم طوال العام. الرمز لا يحتوي اسم الطالب.</p>' + rows.join("") }]);
  }

  var saving = Promise.resolve();
  function markLate(stu, undo) {
    var job = saving.then(function () {
      var X = SR("X"), W = SR("W"), I = SR("I");
      var day = X(), month = day.slice(0, 7).replace("-", "_");
      var key = "att_" + month, rec = JSON.parse(JSON.stringify(I(key, { days: {} }) || { days: {} }));
      rec.days = rec.days || {};
      var d = rec.days[day] || { abs: [], late: [] }; d.abs = d.abs || []; d.late = d.late || [];
      var had = d.late.indexOf(stu.id) >= 0;
      if (!undo && had) return "dup";
      if (undo) d.late = d.late.filter(function (x) { return x !== stu.id; });
      else { d.late.push(stu.id); d.abs = d.abs.filter(function (x) { return x !== stu.id; }); }   // came late, so not absent
      rec.days[day] = d;
      var tk = "xlate_" + month, times = JSON.parse(JSON.stringify(I(tk, {}) || {}));
      times[day] = times[day] || {};
      if (undo) delete times[day][stu.id]; else times[day][stu.id] = hhmm();
      return Promise.resolve(W(key, rec)).then(function () { return W(tk, times); }).then(function () { return undo ? "undone" : "ok"; });
    });
    saving = job.catch(function () {});
    return job;
  }
  function todayLate() {
    var X = SR("X"), I = SR("I"); if (!X || !I) return [];
    var day = X(), month = day.slice(0, 7).replace("-", "_");
    var d = ((I("att_" + month, { days: {} }) || {}).days || {})[day] || {};
    var times = ((I("xlate_" + month, {}) || {})[day]) || {};
    var byId = {}; students().forEach(function (s) { byId[s.id] = s; });
    return (d.late || []).map(function (id) { return { s: byId[id] || { id: id, name: "طالب غير معروف" }, t: times[id] || "" }; }).reverse();
  }
  function beep(ok) {
    try {
      var A = beep.ctx || (beep.ctx = new (window.AudioContext || window.webkitAudioContext)());
      var o = A.createOscillator(), g = A.createGain(); o.connect(g); g.connect(A.destination);
      o.frequency.value = ok ? 880 : 300; g.gain.value = 0.15; o.start(); o.stop(A.currentTime + (ok ? 0.12 : 0.3));
    } catch (e) {}
    try { var ua = navigator.userActivation; if (navigator.vibrate && (!ua || ua.hasBeenActive)) navigator.vibrate(ok ? 60 : [80, 60, 80]); } catch (e) {}
  }
  function loadJsQR() {
    if (window.jsQR) return Promise.resolve(window.jsQR);
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = JSQR_SRC; s.onload = function () { window.jsQR ? res(window.jsQR) : rej(); }; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function openScanner() {
    var m = modal('<h2>📷 مسح بطاقات المتأخرين</h2><p class="srx-sub">وجّه الكاميرا إلى رمز بطاقة الطالب؛ يُسجَّل متأخرًا اليوم في «الحضور والغياب» فورًا.</p>' +
      '<div class="srx-cam"><video playsinline muted></video><i></i></div>' +
      '<div class="srx-scanmsg" id="srxMsg" aria-live="assertive">جارٍ تشغيل الكاميرا…</div>' +
      '<div class="srx-row" style="margin-top:8px"><input class="srx-in" id="srxManual" list="srxStuDL" placeholder="نسي بطاقته؟ اكتب اسمه…" autocomplete="off"><button class="srx-btn" id="srxAdd">تسجيل</button></div>' +
      '<datalist id="srxStuDL">' + students().map(function (s) { return '<option value="' + esc(s.name) + '">' + esc(s.cls || "") + "</option>"; }).join("") + "</datalist>" +
      '<h3 class="srx-h3">متأخرو اليوم <span id="srxCount"></span></h3><ul class="srx-late" id="srxList"></ul>' +
      '<div class="srx-row"><button class="srx-btn" data-close>إنهاء</button></div>');
    var video = m.el.querySelector("video"), msg = m.el.querySelector("#srxMsg"), stream = null, stopped = false, last = {}, timer = null;
    var byId = {}; students().forEach(function (s) { byId[s.id] = s; });
    var render = function () {
      var L = todayLate();
      m.el.querySelector("#srxCount").textContent = "(" + AR(L.length) + ")";
      m.el.querySelector("#srxList").innerHTML = L.map(function (x) {
        return "<li><b>" + esc(x.s.name) + "</b><span>" + esc(x.s.cls || "") + "</span><span class=\"num\">" + AR(x.t) + '</span><button type="button" data-undo="' + esc(x.s.id) + '" title="إلغاء التسجيل">✕</button></li>';
      }).join("") || '<li class="empty">لم يُسجَّل أحد بعد.</li>';
    };
    var show = function (text, kind) { msg.textContent = text; msg.className = "srx-scanmsg " + (kind || ""); };
    var handle = function (stu) {
      if (!stu) { beep(false); show("⚠️ بطاقة غير معروفة — ليست لطالب في هذه المدرسة", "bad"); return; }
      markLate(stu).then(function (r) {
        if (r === "dup") { beep(false); show("ℹ️ " + stu.name + " مسجّل متأخرًا من قبل", "warn"); }
        else { beep(true); show("✓ " + stu.name + " · " + (stu.cls || "") + " · " + AR(hhmm()), "ok"); }
        render();
      }).catch(function () { beep(false); show("تعذّر الحفظ، حاول مرة أخرى", "bad"); });
    };
    var onCode = function (raw) {
      var now = Date.now(); if (last[raw] && now - last[raw] < 4000) return; last[raw] = now;
      if (raw.indexOf(CODE_PREFIX) !== 0) { beep(false); show("⚠️ هذا ليس رمز بطاقة طالب", "bad"); return; }
      handle(byId[raw.slice(CODE_PREFIX.length)]);
    };
    m.el.querySelector("#srxAdd").onclick = function () {
      var inp = m.el.querySelector("#srxManual"), v = inp.value.trim(); if (!v) return;
      var hit = students().filter(function (s) { return s.name === v; });
      if (hit.length === 1) { handle(hit[0]); inp.value = ""; } else show(hit.length ? "أكثر من طالب بهذا الاسم؛ استخدم البطاقة" : "لم أجد طالبًا بهذا الاسم", "bad");
    };
    m.el.querySelector("#srxManual").addEventListener("keydown", function (e) { if (e.key === "Enter") m.el.querySelector("#srxAdd").click(); });
    m.el.querySelector("#srxList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-undo]"); if (!b) return;
      var stu = byId[b.getAttribute("data-undo")] || { id: b.getAttribute("data-undo") };
      markLate(stu, true).then(function () { show("أُلغي تسجيل " + (stu.name || "الطالب"), ""); render(); });
    });
    var cleanup = function () {
      stopped = true; clearTimeout(timer);
      if (stream) stream.getTracks().forEach(function (t) { t.stop(); });
      var re = SR("Cs"); if (/^#attendance$/.test(location.hash) && typeof re === "function") try { re(); } catch (e) {}
    };
    var origClose = m.close; m.close = function () { cleanup(); origClose(); };
    new MutationObserver(function (_, ob) { if (!document.contains(m.el)) { cleanup(); ob.disconnect(); } }).observe(document.body, { childList: true });
    render();
    if (!students().length) { show("أضف قائمة الطلاب أولًا من «الطلاب والفصول».", "bad"); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { show("المتصفح لا يسمح بالكاميرا هنا؛ استخدم خانة الاسم بالأسفل.", "bad"); return; }
    navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 } }, audio: false }).then(function (s) {
      if (stopped) { s.getTracks().forEach(function (t) { t.stop(); }); return; }
      stream = s; video.srcObject = s; return video.play();
    }).then(function () {
      if (stopped || !stream) return;
      var useNative = "BarcodeDetector" in window;
      var detector = null;
      var ready = useNative
        ? window.BarcodeDetector.getSupportedFormats().then(function (f) { if (f.indexOf("qr_code") < 0) throw 0; detector = new window.BarcodeDetector({ formats: ["qr_code"] }); })
        : Promise.reject();
      var canvas = document.createElement("canvas"), ctx = canvas.getContext("2d", { willReadFrequently: true });
      ready.catch(function () { detector = null; return loadJsQR(); }).then(function () {
        show("جاهز — وجّه الكاميرا إلى البطاقة", "");
        var tick = function () {
          if (stopped) return;
          var p;
          if (detector) p = detector.detect(video).then(function (r) { return r[0] && r[0].rawValue; });
          else {
            var w = Math.min(640, video.videoWidth || 640), h = Math.round(w * (video.videoHeight || 480) / (video.videoWidth || 640));
            canvas.width = w; canvas.height = h; ctx.drawImage(video, 0, 0, w, h);
            var r = window.jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
            p = Promise.resolve(r && r.data);
          }
          p.then(function (code) { if (code) onCode(code); }).catch(function () {}).then(function () { timer = setTimeout(tick, 250); });
        };
        tick();
      }).catch(function () { show("تعذّر تشغيل قارئ الرموز؛ استخدم خانة الاسم بالأسفل.", "bad"); });
    }).catch(function (err) {
      show(err && err.name === "NotAllowedError" ? "اسمح للموقع باستخدام الكاميرا من إعدادات المتصفح، أو استخدم خانة الاسم." : "لم أجد كاميرا؛ استخدم خانة الاسم بالأسفل.", "bad");
    });
  }
  function openCards() {
    var cl = classes();
    var m = modal('<h2>🪪 بطاقات الطلاب وماسح التأخر</h2><p class="srx-sub">اطبع لكل طالب بطاقة عليها رمز، ثم امسح بطاقات المتأخرين بكاميرا الجوال عند البوابة؛ يُسجَّلون في «الحضور والغياب» فورًا مع وقت الوصول.</p>' +
      '<div class="srx-row" style="align-items:center"><label style="font-weight:700">الفصل <select class="srx-in" id="srxCls" style="width:auto"><option value="">كل الفصول</option>' +
      cl.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + "</option>"; }).join("") + '</select></label><button class="srx-btn" id="srxPrintCards">🖨️ طباعة البطاقات (PDF)</button></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxOpenScan">📷 فتح ماسح المتأخرين</button><button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxPrintCards").onclick = function () { var c = m.el.querySelector("#srxCls").value; m.close(); printCards(c); };
    m.el.querySelector("#srxOpenScan").onclick = function () { m.close(); openScanner(); };
  }
  css.textContent += [
    ".srx-cam{position:relative;border-radius:14px;overflow:hidden;background:#000;aspect-ratio:4/3;max-height:52vh;margin:0 auto}",
    ".srx-cam video{width:100%;height:100%;object-fit:cover;display:block}",
    ".srx-cam i{position:absolute;inset:18% 22%;border:3px solid #f2b53a;border-radius:14px;box-shadow:0 0 0 999px #0005}",
    ".srx-scanmsg{margin-top:10px;padding:10px 14px;border-radius:10px;font-weight:700;background:var(--auto-bg,#f2f6f4);font-size:16px;min-height:24px}",
    ".srx-scanmsg.ok{background:#e3f5e9;color:#1f7a43}.srx-scanmsg.warn{background:#fff6dd;color:#8a6500}.srx-scanmsg.bad{background:#fde8e6;color:#a23a2e}",
    ".srx-in{font:inherit;flex:1;min-width:0;border:1px solid var(--rule,#c9d3cf);border-radius:10px;padding:9px 12px;background:var(--sheet,#fff);color:inherit}",
    ".srx-h3{margin:16px 0 6px;font-size:16px}",
    ".srx-late{list-style:none;margin:0;padding:0;max-height:30vh;overflow:auto;border:1px solid var(--rule,#e1e8e4);border-radius:10px}",
    ".srx-late li{display:grid;grid-template-columns:1fr auto auto auto;gap:10px;align-items:center;padding:8px 12px;border-top:1px solid var(--rule,#eef2f0)}",
    ".srx-late li:first-child{border-top:0}.srx-late li.empty{display:block;opacity:.7}",
    ".srx-late li span{opacity:.75;font-size:14px}.srx-late button{border:0;background:none;color:#a23a2e;font-size:16px;cursor:pointer;padding:2px 6px}"
  ].join("\n");

  /* ---------- 7) Read-only share links ----------
     The page(s) are rendered the way the PDF export renders them, compressed into the link itself
     (view.html#d=…), so nothing is uploaded anywhere. view.html sanitises what it shows. */
  function currentRecord() {
    var m = /^#r-(.+)$/.exec(location.hash || ""); if (!m) return null;
    var rn = SR("rn") || {}, id = m[1], n = 0, mm = /^(.*)-(\d+)$/.exec(id);
    if (!rn[id] && mm && rn[mm[1]]) { id = mm[1]; n = +mm[2] - 1; }
    var rec = rn[id]; if (!rec) return null;
    return { rec: rec, page: Math.max(0, Math.min(rec.pages.length - 1, n)) };
  }
  var b64url = function (buf) {
    var u = new Uint8Array(buf), s = "";
    for (var i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  };
  var stripImgs = function (html) {      // keep only the site's own images; uploads/logos stay private and the link short
    return String(html || "").replace(/<img\b[^>]*>/gi, function (t) {
      var s = (t.match(/\bsrc="([^"]*)"/i) || [])[1] || "";
      return /\/img\/[0-9a-f]{12}\.jpg$/.test(s) ? t : "";
    });
  };
  function buildLink(cur, whole) {
    var To = SR("To"), Bl = SR("Bl"), Ko = SR("Ko"), Ls = SR("Ls"), S = (SR("B") || {}).settings || {};
    var pages = To(whole ? Ko(cur.rec) : Bl(cur.rec, cur.page));
    var X = SR("X"), O = SR("O"), at = ""; try { at = O(X()); } catch (e) {}
    var payload = {
      v: 1, s: S.school || "", at: at,
      t: cur.rec.title + (whole ? "" : " — " + (pages[0] && pages[0].title || "")),
      h: stripImgs(Ls()),
      p: pages.map(function (p) { return { t: p.title || "", h: stripImgs(p.html) }; })
    };
    var stream = new Blob([JSON.stringify(payload)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return new Response(stream).arrayBuffer().then(function (buf) {
      return { url: siteBase().replace(/[^/]*$/, "") + "view.html" + "#d=" + b64url(buf), pages: pages.length };
    });
  }
  function openShare() {
    var cur = currentRecord(); if (!cur) return;
    if (!window.CompressionStream) { toast("متصفحك لا يدعم إنشاء روابط المشاركة؛ حدّثه أو استخدم متصفحًا آخر."); return; }
    var n = cur.rec.pages.length;
    var m = modal('<h2>🔗 مشاركة للاطلاع</h2><p class="srx-sub">رابط يفتح السجل للقراءة فقط على أي جوال، دون حساب. المحتوى داخل الرابط نفسه ولا يُرفع إلى أي خادم؛ لذلك <b>كل من يصله الرابط يستطيع قراءة ما فيه</b>، فأرسله لمن يحق له الاطلاع فقط. والرابط نسخة من هذه اللحظة: إن عدّلت السجل فشارك رابطًا جديدًا.</p>' +
      '<div class="srx-row"><label class="srx-pick"><input type="radio" name="srxWhat" value="page" checked> هذه الصفحة فقط</label>' +
      (n > 1 ? '<label class="srx-pick"><input type="radio" name="srxWhat" value="all"> السجل كاملًا (' + AR(n) + " صفحة)</label>" : "") + "</div>" +
      '<div class="srx-sum" id="srxLinkInfo">جارٍ تجهيز الرابط…</div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxShareGo" disabled>مشاركة</button><button class="srx-btn" id="srxCopy" disabled>نسخ الرابط</button><button class="srx-btn" id="srxOpenV" disabled>معاينة</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var link = null, title = cur.rec.title;
    var make = function () {
      var whole = (m.el.querySelector("[name=srxWhat]:checked") || {}).value === "all";
      var info = m.el.querySelector("#srxLinkInfo"); info.textContent = "جارٍ تجهيز الرابط…";
      ["#srxShareGo", "#srxCopy", "#srxOpenV"].forEach(function (s) { m.el.querySelector(s).disabled = true; });
      buildLink(cur, whole).then(function (r) {
        link = r.url;
        var len = link.length, kb = Math.round(len / 1024);
        info.innerHTML = "✓ الرابط جاهز · " + AR(r.pages) + " صفحة · " + AR(kb || 1) + " ك.ب" +
          (len > 60000 ? '<br><b style="color:#a23a2e">الرابط طويل جدًا وقد لا يُرسَل في واتساب؛ شارك صفحة واحدة بدل السجل كاملًا.</b>' :
           len > 8000 ? "<br><small>رابط طويل نسبيًا؛ يعمل في واتساب، وقد لا يعمل في الرسائل النصية.</small>" : "");
        ["#srxShareGo", "#srxCopy", "#srxOpenV"].forEach(function (s) { m.el.querySelector(s).disabled = false; });
      }).catch(function () { info.textContent = "تعذّر تجهيز الرابط."; });
    };
    m.el.querySelectorAll("[name=srxWhat]").forEach(function (r) { r.onchange = make; });
    m.el.querySelector("#srxCopy").onclick = function () {
      if (!link) return;
      (navigator.clipboard ? navigator.clipboard.writeText(link) : Promise.reject()).then(function () { toast("✓ نُسخ الرابط"); }, function () { window.prompt("انسخ الرابط:", link); });
    };
    m.el.querySelector("#srxOpenV").onclick = function () { if (link) window.open(link, "_blank", "noopener"); };
    m.el.querySelector("#srxShareGo").onclick = function () {
      if (!link) return;
      var text = "📄 " + title + " — للاطلاع";
      if (navigator.share) navigator.share({ title: title, text: text, url: link }).catch(function () {});
      else window.open("https://wa.me/?text=" + encodeURIComponent(text + "\n" + link), "_blank", "noopener");
    };
    make();
  }
  css.textContent += "\n.srx-pick{display:inline-flex;align-items:center;gap:6px;font-weight:700;border:1px solid var(--rule,#d5ddd9);border-radius:10px;padding:8px 12px;cursor:pointer}";

  /* ---------- 8) «صباح المدير» read aloud ----------
     Uses the device's own Arabic text-to-speech (no service, nothing leaves the device).
     Each card is spoken as its own utterance (long ones get cut off in some browsers) and
     outlined while it is read. */
  var TTS = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
  var HMONTHS = ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"];
  var EMOJI = /[\p{Extended_Pictographic}⬜⬛■-◿←-⇿️‍]/gu;
  function speakable(el) {
    var c = el.cloneNode(true);
    c.querySelectorAll("a,button,.btn,input,select,textarea").forEach(function (x) { x.remove(); });
    c.querySelectorAll("li").forEach(function (li) { li.appendChild(document.createTextNode("، ")); });
    c.querySelectorAll("h1,h2,h3,b,p,small,div,span").forEach(function (x) { x.appendChild(document.createTextNode(" ")); });
    var t = (c.textContent || "").replace(/[‎‏]/g, "");
    t = t.replace(/([٠-٩0-9]{1,2})\/([٠-٩0-9]{1,2})\/([٠-٩0-9]{4})\s*هـ/g, function (_, d, mo, y) {
      var n = +String(mo).replace(/[٠-٩]/g, function (x) { return "٠١٢٣٤٥٦٧٨٩".indexOf(x); });
      return d + " " + (HMONTHS[n - 1] || mo) + " " + y + " هجرية";
    });
    t = t.replace(/(^|[^٠-٩0-9/])([١-٩1-9])\/([١-٩1-9])(?![٠-٩0-9/])/g, "$1صف $2 شعبة $3")   // ١/٣ → صف ١ شعبة ٣
      .replace(/[·•—–]/g, "، ").replace(/…/g, "");
    return t.replace(EMOJI, " ").replace(/\s+/g, " ").replace(/\s+([.،:])/g, "$1")
      .replace(/([.،:])(\s*[.،])+/g, "$1").replace(/[\s.،]+$/, "").trim();
  }
  function arVoice() {
    var vs = TTS.getVoices().filter(function (v) { return /^ar/i.test(v.lang); });
    return vs.filter(function (v) { return /SA/i.test(v.lang); })[0] || vs[0] || null;
  }
  var speaking = null;
  function stopSpeaking() {
    if (!speaking) return;
    speaking = null; try { TTS.cancel(); } catch (e) {}
    document.querySelectorAll(".srx-speaking").forEach(function (x) { x.classList.remove("srx-speaking"); });
    var b = document.getElementById("srxListen"); if (b) b.textContent = "🔊 استمع إلى ملخص اليوم";
  }
  function speakMorning() {
    if (speaking) { stopSpeaking(); return; }
    var pp = document.querySelector(".panel-page"); if (!pp) return;
    var parts = [], head = pp.querySelector("header");
    if (head) { var h = head.cloneNode(true); h.querySelectorAll(".backlink").forEach(function (x) { x.remove(); }); parts.push({ el: null, text: speakable(h) }); }
    pp.querySelectorAll("section.mbox, section.card").forEach(function (s) { var t = speakable(s); if (t) parts.push({ el: s, text: t + "." }); });
    if (!parts.length) return;
    var voice = arVoice();
    if (!voice && TTS.getVoices().length) toast("لا يوجد صوت عربي في جهازك؛ أضفه من إعدادات الجهاز (القراءة الصوتية) ليُقرأ الملخص بالعربية.");
    var token = speaking = {};
    var btn = document.getElementById("srxListen"); if (btn) btn.textContent = "⏹ إيقاف القراءة";
    var i = 0;
    var next = function () {
      if (speaking !== token) return;
      document.querySelectorAll(".srx-speaking").forEach(function (x) { x.classList.remove("srx-speaking"); });
      if (i >= parts.length) { stopSpeaking(); return; }
      var p = parts[i++], u = new SpeechSynthesisUtterance(p.text);
      u.lang = voice ? voice.lang : "ar-SA"; if (voice) u.voice = voice; u.rate = 0.95;
      if (p.el) { p.el.classList.add("srx-speaking"); p.el.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      u.onend = next; u.onerror = function (e) { if (e.error !== "interrupted" && e.error !== "canceled") next(); };
      TTS.speak(u);
    };
    try { TTS.cancel(); } catch (e) {}
    next();
  }
  if (TTS) {
    TTS.getVoices(); if ("onvoiceschanged" in TTS) TTS.addEventListener("voiceschanged", function () {});
    addEventListener("hashchange", stopSpeaking);
    addEventListener("pagehide", stopSpeaking);
  }
  css.textContent += "\n.srx-speaking{outline:3px solid #f2b53a;outline-offset:3px;transition:outline-color .2s}" +
    "\n.srx-speakers{margin-top:10px}";

  /* ---------- 9) Calm, official pass (design critique 2026-12-04) ---------- */

  /* 9a) Arabic number–noun agreement in UI text: «٥٦ سجلات» → «٥٦ سجلًا», «٢ صفحة» → «صفحتان»,
     «١ مهمة» → «مهمة واحدة». Only plain text nodes in the interface; record pages, PDFs and
     fields are left alone. [singular, plural (3–10), dual, accusative (11–99), feminine] */
  var NOUNS = [
    ["سجل", "سجلات", "سجلان", "سجلًا"], ["صفحة", "صفحات", "صفحتان", "صفحةً", 1], ["طالب", "طلاب", "طالبان", "طالبًا"],
    ["لجنة", "لجان", "لجنتان", "لجنةً", 1], ["خطة", "خطط", "خطتان", "خطةً", 1], ["مهمة", "مهام", "مهمتان", "مهمةً", 1],
    ["تكليف", "تكليفات", "تكليفان", "تكليفًا"], ["ملاحظة", "ملاحظات", "ملاحظتان", "ملاحظةً", 1], ["معلم", "معلمين", "معلمان", "معلمًا"],
    ["أداة", "أدوات", "أداتان", "أداةً", 1], ["فصل", "فصول", "فصلان", "فصلًا"], ["حصة", "حصص", "حصتان", "حصةً", 1],
    ["شاهد", "شواهد", "شاهدان", "شاهدًا"], ["عضو", "أعضاء", "عضوان", "عضوًا"], ["نموذج", "نماذج", "نموذجان", "نموذجًا"],
    ["يوم", "أيام", "يومان", "يومًا"], ["اجتماع", "اجتماعات", "اجتماعان", "اجتماعًا"], ["برنامج", "برامج", "برنامجان", "برنامجًا"],
    ["زيارة", "زيارات", "زيارتان", "زيارةً", 1], ["رسالة", "رسائل", "رسالتان", "رسالةً", 1], ["درس", "دروس", "درسان", "درسًا"],
    ["منسوب", "منسوبين", "منسوبان", "منسوبًا"]
  ];
  var nounOf = {}, formList = [];
  NOUNS.forEach(function (n) {
    [n[0], n[1], n[2], n[3], n[3].replace(/[ً-ْ]/g, "")].forEach(function (f) { if (!nounOf[f]) { nounOf[f] = n; formList.push(f); } });
  });
  formList.sort(function (a, b) { return b.length - a.length; });
  var countRe = new RegExp("(^|[^0-9٠-٩٫.,/:+])([0-9٠-٩]+)\\s+(" + formList.join("|") + ")(?=$|[\\s.،,:؛!؟)»«\\-—])", "g");
  var toInt = function (s) { return +String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }); };
  function agree(text) {
    if (!/[0-9٠-٩]\s+[ء-ي]/.test(text)) return text;
    return text.replace(countRe, function (all, pre, num, word) {
      var n = toInt(num), w = nounOf[word], h = n % 100;
      if (!w || n === 0) return all;
      if (n === 1) return pre + w[0] + (w[4] ? " واحدة" : " واحد");
      if (n === 2) return pre + w[2];
      if (h >= 3 && h <= 10) return pre + num + " " + w[1];
      if (h >= 11) return pre + num + " " + w[3];
      return pre + num + " " + w[0];
    });
  }
  var agreeSkip = function (n) { var p = n.parentElement; return !p || p.closest("textarea,input,select,[contenteditable],script,style,.doc,.paper,.pdfhost,.srv"); };
  var agreeNode = function (n) { if (agreeSkip(n)) return; var v = agree(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; };
  /* Stat tiles keep the number and its noun in separate elements: «<b>٥٦</b><span>سجل</span>». */
  var agreePair = function (numEl) {
    var lab = numEl.nextElementSibling, raw = numEl.textContent.trim();
    if (!lab || lab.children.length || !/^[0-9٠-٩]+$/.test(raw) || numEl.closest(".doc,.paper,.pdfhost,.srv")) return;
    var word = lab.textContent.trim(), w = nounOf[word], n = toInt(raw);
    if (!w || n === 0) return;
    var h = n % 100, want = n <= 2 ? w[0] : (h >= 3 && h <= 10) ? w[1] : h >= 11 ? w[3] : w[0];
    if (word !== want) lab.textContent = lab.textContent.replace(word, want);
  };
  var agreeTree = function (root) {
    if (root.nodeType === 3) { agreeNode(root); if (root.parentElement && root.parentElement.matches(".num")) agreePair(root.parentElement); return; }
    if (root.nodeType !== 1) return;
    if (root.matches(".num")) agreePair(root);
    root.querySelectorAll(".num").forEach(agreePair);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), t;
    while ((t = w.nextNode())) agreeNode(t);
  };
  new MutationObserver(function (ms) {
    ms.forEach(function (m) { if (m.type === "characterData") agreeTree(m.target); else m.addedNodes.forEach(agreeTree); });
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  if (document.body) agreeTree(document.body);

  /* 9b) Attendance: every tick is saved at once (leaving the page used to drop unsaved ticks),
     absent/late are exclusive, the whole cell is the tap target, and «لا غياب» clears a class. */
  var attQueue = Promise.resolve(), attRefresh = null;
  function attSave() {
    var body = document.getElementById("attBody"); if (!body) return attQueue;
    var Q = SR("Q"), X = SR("X"), I = SR("I"), W = SR("W"); if (!Q || !I || !W) return attQueue;
    var day = Q("attdate", X()), key = "att_" + day.slice(0, 7).replace("-", "_");
    var ids = {}, abs = [], late = [];
    body.querySelectorAll("[data-abs]").forEach(function (c) { ids[c.dataset.abs] = 1; if (c.checked) abs.push(c.dataset.abs); });
    body.querySelectorAll("[data-late]").forEach(function (c) { ids[c.dataset.late] = 1; if (c.checked) late.push(c.dataset.late); });
    var st = document.getElementById("aStat"); if (st) st.textContent = "جارٍ الحفظ…";
    attQueue = attQueue.then(function () {
      var rec = JSON.parse(JSON.stringify(I(key, { days: {} }) || { days: {} })); rec.days = rec.days || {};
      var old = rec.days[day] || { abs: [], late: [] };
      rec.days[day] = {
        abs: (old.abs || []).filter(function (x) { return !ids[x]; }).concat(abs),
        late: (old.late || []).filter(function (x) { return !ids[x]; }).concat(late)
      };
      return Promise.resolve(W(key, rec)).then(function () {
        try { SR("J=false"); } catch (e) {}
        var s = document.getElementById("aStat"); if (s) { var d = new Date(); s.textContent = "✓ حُفظ تلقائيًا " + AR(("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2)); }
        clearTimeout(attRefresh);                   // refresh totals and the parents' message list once ticking stops
        attRefresh = setTimeout(function () {
          var Cs = SR("Cs"); if (!/^#attendance/.test(location.hash) || typeof Cs !== "function" || document.activeElement && document.activeElement.closest && document.activeElement.closest("#attBody select")) return;
          var y = scrollY; Cs(); scrollTo(0, y);
        }, 2500);
      });
    }).catch(function () { var s = document.getElementById("aStat"); if (s) s.textContent = "⚠️ تعذّر الحفظ — اضغط «حفظ»"; });
    return attQueue;
  }
  document.addEventListener("change", function (e) {
    var cb = e.target.closest && e.target.closest("#attBody [data-abs], #attBody [data-late]"); if (!cb) return;
    if (cb.checked) { var other = cb.closest("tr").querySelector(cb.hasAttribute("data-abs") ? "[data-late]" : "[data-abs]"); if (other) other.checked = false; }
    attSave();
  });
  document.addEventListener("click", function (e) {
    var td = e.target.closest && e.target.closest("#attBody td");
    if (td && e.target === td) { var cb = td.querySelector(":scope > input[type=checkbox]"); if (cb) cb.click(); }
    if (e.target.closest && e.target.closest("#srxAllHere")) {
      var body = document.getElementById("attBody"), on = body.querySelectorAll("[data-abs]:checked, [data-late]:checked");
      if (on.length && !window.confirm("سيُلغى تحديد " + AR(on.length) + " من الغياب والتأخر في هذا الفصل. متابعة؟")) return;
      on.forEach(function (c) { c.checked = false; });
      attSave().then(function () { toast("✓ سُجّل: لا غياب في هذا الفصل"); });
    }
  });
  function attDecorate() {
    var body = document.getElementById("attBody"); if (!body) return;
    body.querySelectorAll("tbody tr").forEach(function (tr) {       // idempotent: the app re-renders the table after saves
      var a = tr.querySelector("[data-abs]"); if (!a || /:/.test(a.getAttribute("aria-label") || "")) return;
      var nm = ((tr.querySelector(".snm") || {}).textContent || "").trim(); if (!nm) return;
      var l = tr.querySelector("[data-late]");
      a.setAttribute("aria-label", "غائب: " + nm); if (l) l.setAttribute("aria-label", "متأخر: " + nm);
    });
    var save = document.getElementById("aSave");
    if (save && !document.getElementById("srxAllHere") && body.querySelector("[data-abs]")) {
      save.insertAdjacentHTML("beforebegin", '<button class="btn" type="button" id="srxAllHere">✓ لا غياب في هذا الفصل</button>');
      var st = document.getElementById("aStat"); if (st && !st.textContent) st.textContent = "يُحفظ كل تحديد تلقائيًا";
    }
  }

  /* 9c) Home for returning users: the product pitch steps aside, extras fold away. */
  function homeCalm() {
    var home = !location.hash || location.hash === "#";
    var Q = SR("Q"), S = (SR("B") || {}).settings || {};
    var known = !!((Q && Q("hubrole", "")) || (S.school && !/^اسم المدرسة$/.test(S.school)));
    document.body.classList.toggle("srx-ret", home && known);
    var fun = home && document.querySelector(".funbar");
    if (fun && !fun.closest(".srx-more")) {
      var d = document.createElement("details"); d.className = "srx-more";
      d.innerHTML = "<summary>العدّاد التنازلي وأوسمة المدرسة</summary>";
      fun.parentNode.insertBefore(d, fun); d.appendChild(fun);
    }
  }

  /* 9d) «صباح المدير» greets the person using the site, not always the principal. */
  function morningGreet() {
    if (!/^#morning$/.test(location.hash)) return;
    var h1 = document.querySelector(".panel-page > header h1"); if (!h1 || h1.dataset.srxgreet) return;
    var Q = SR("Q"), role = Q ? Q("hubrole", "") : "", me = Q ? String(Q("perfme", "") || "") : "";
    h1.dataset.srxgreet = "1";
    if (!role || /^(principal|deputy|all)$/.test(role) || !me) return;
    h1.textContent = h1.textContent.replace(/(أ\.\s*)\S+/, "$1" + me.split(" ")[0]);
    document.title = "صباح المدرسة";
  }

  /* 9e) Lesson prep: say which fields a "prepared" lesson still lacks. */
  var PREP_NEED = ["الواجب", "الوسائل", "الأنشطة"];
  function prepHints() {
    if (!/^#weekprep/.test(location.hash)) return;
    document.querySelectorAll('.panel-page input[aria-label="عنوان الدرس"], .panel-page textarea[aria-label="عنوان الدرس"]').forEach(function (t) {
      var box = t.parentElement;
      while (box && box !== document.body && !box.querySelector('[aria-label="الواجب"]')) box = box.parentElement;
      if (!box || box === document.body || box.querySelectorAll('[aria-label="عنوان الدرس"]').length > 1) return;
      if (!t.value.trim()) { var o = box.querySelector(":scope > .srx-missing"); if (o) o.remove(); return; }
      var miss = PREP_NEED.filter(function (lb) { var f = box.querySelector('[aria-label="' + lb + '"]'); return f && !f.value.trim(); });
      var p = box.querySelector(":scope > .srx-missing");
      if (!miss.length) { if (p) p.remove(); return; }
      if (!p) { p = document.createElement("p"); p.className = "srx-missing"; box.appendChild(p); }
      var txt = "ناقص: " + miss.join("، ");
      if (p.textContent !== txt) p.textContent = txt;
    });
  }
  var prepTimer = null;
  document.addEventListener("input", function (e) { if (/^#weekprep/.test(location.hash) && e.target.closest && e.target.closest(".panel-page")) { clearTimeout(prepTimer); prepTimer = setTimeout(prepHints, 300); } });

  css.textContent += [
    ".srx-more{margin:8px 0}",
    ".srx-more>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;padding:12px 16px;border:1px solid var(--rule,#d5ddd9);border-radius:12px;background:var(--sheet,#fff);font-weight:700;color:var(--ink-soft,#52645f)}",
    ".srx-more>summary::-webkit-details-marker{display:none}",
    ".srx-more>summary::before{content:'';width:8px;height:8px;border:solid currentColor;border-width:0 0 2px 2px;transform:rotate(45deg);transition:transform .2s}",
    ".srx-more[open]>summary::before{transform:rotate(-45deg)}",
    ".srx-more[open]>summary{margin-bottom:10px}",
    ".srx-missing{margin:8px 0 0;padding:6px 10px;border-radius:8px;background:var(--warn-bg,#fff2d9);color:var(--warn,#9a5b00);font-size:13px;font-weight:700}"
  ].join("\n");

  /* ---------- 11) Team work: «أرسل عملي» / «استيراد ودمج» ----------
     Every device keeps its own data. To combine the staff's work without any server, each device
     logs which records ITS user changed and when (every write goes through B.db.doc(path)).
     «أرسل عملي» packs only those records with their times; «استيراد ودمج» merges each record by
     time: the newer side wins a conflict, lists keyed by id/name are unioned, newer deletions apply.
     So a teacher's stale copy of attendance can never overwrite the deputy's newer register.
     A snapshot is kept before every merge, with «تراجع عن آخر دمج». */
  var CHG_KEY = "sr-x-changes", importAt = null;
  var loadChg = function () { try { return JSON.parse(localStorage.getItem(CHG_KEY) || "{}") || {}; } catch (e) { return {}; } };
  var saveChg = function (c) { try { localStorage.setItem(CHG_KEY, JSON.stringify(c)); } catch (e) {} };
  function logChange(path, at, deleted) {
    var c = loadChg(); c[path] = { at: at || new Date().toISOString() }; if (deleted) c[path].del = 1; saveChg(c);
  }
  function wrapDb() {
    var B = SR("B"); if (!B || !B.db || B.db.__srx || typeof B.db.doc !== "function") return;
    var orig = B.db.doc.bind(B.db);
    B.db.doc = function (path) {
      var d = orig(path);
      if (d && typeof d.set === "function" && /^(extra|pages|committees|assign|reports|config)\//.test(path)) {
        var os = d.set.bind(d), od = d.delete && d.delete.bind(d);
        d.set = function (v) { if (locked()) { nag(); return Promise.resolve(); } logChange(path, importAt); return os(v); };
        if (od) d["delete"] = function () { if (locked()) { nag(); return Promise.resolve(); } logChange(path, importAt, true); return od(); };
      }
      return d;
    };
    B.db.__srx = 1;
  }
  setInterval(wrapDb, 1000); wrapDb();

  function readPath(path) {      // current value of a record, as the app keeps it in memory
    var B = SR("B") || {}, p = path.split("/"), k = p.slice(1).join("/");
    if (path === "config/staff") return B.staff ? { list: B.staff } : undefined;
    if (path === "config/school") return B.settings;
    var map = { extra: B.extra, pages: B.overrides, committees: B.committees, assign: B.assign, reports: B.reports }[p[0]];
    return map ? map[k] : undefined;
  }
  function writeMemory(path, val) {
    var B = SR("B") || {}, p = path.split("/"), k = p.slice(1).join("/");
    if (path === "config/staff") { B.staff = (val && val.list) || []; return; }
    if (path === "config/school") { B.settings = val; return; }
    var map = { extra: B.extra, pages: B.overrides, committees: B.committees, assign: B.assign, reports: B.reports }[p[0]];
    if (map) { if (val == null) delete map[k]; else map[k] = val; }
  }
  var who = function () { var Q = SR("Q"); return { name: (Q && Q("perfme", "")) || "", role: (Q && Q("hubrole", "")) || "" }; };
  var ROLE_AR = { principal: "قائد المدرسة", deputy: "الوكيل", teacher: "المعلم", counsel: "الموجه الطلابي", activity: "رائد النشاط", health: "الموجه الصحي", lab: "محضر المختبر", lrc: "أمين مصادر التعلم", all: "" };

  function sendWork() {
    var c = loadChg(), items = [];
    Object.keys(c).forEach(function (path) {
      var v = readPath(path);
      if (c[path].del) items.push({ path: path, at: c[path].at, del: 1 });
      else if (v !== undefined) items.push({ path: path, at: c[path].at, data: v });
    });
    var done = SR("ge") || {}, me = who();
    if (!items.length && !Object.keys(done).length) { toast("لا يوجد عمل مسجّل على هذا الجهاز بعد."); return; }
    var pack = { app: "school-records", kind: "sr-work", v: 1, at: new Date().toISOString(), from: me, school: ((SR("B") || {}).settings || {}).school || "", items: items, done: done };
    var name = "عمل " + (me.name || "منسوب") + (ROLE_AR[me.role] ? " (" + ROLE_AR[me.role] + ")" : "") + " - " + new Date().toISOString().slice(0, 10);
    saveFile(name, new Blob([JSON.stringify(pack)], { type: "application/json" }), "json");
    setOpt("lastsend", new Date().toISOString());
    renderTeam();
  }

  var SNAP_KEY = "sr-x-premerge";
  function snapshotNow(res) {       // full copy before a merge, in IndexedDB (localStorage may be too small)
    var B = SR("B") || {};
    var added = res ? res.changes.filter(function (p) { return readPath(p) === undefined; }) : [];   // records the merge creates
    var snap = { app: "school-records", v: 1, at: new Date().toISOString(), settings: B.settings, staff: B.staff, committees: B.committees, assign: B.assign, pages: B.overrides, reports: B.reports, extra: B.extra, done: SR("ge") || {}, chg: loadChg(), added: added };
    return idb("put", SNAP_KEY, JSON.stringify(snap));
  }
  function idb(op, key, val) {
    return new Promise(function (res, rej) {
      var rq = indexedDB.open("sr-x", 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore("kv"); };
      rq.onerror = function () { rej(rq.error); };
      rq.onsuccess = function () {
        var tx = rq.result.transaction("kv", op === "get" ? "readonly" : "readwrite"), st = tx.objectStore("kv");
        var r = op === "get" ? st.get(key) : op === "del" ? st.delete(key) : st.put(val, key);
        tx.oncomplete = function () { res(r.result); }; tx.onerror = function () { rej(tx.error); };
      };
    });
  }

  function planMerge(packs) {     // decide, per record, what the merge would write
    var c = loadChg(), plan = {}, done = {};
    packs.forEach(function (pk) {
      (pk.items || []).forEach(function (it) {
        var cur = plan[it.path] || { at: (c[it.path] || {}).at || "", val: readPath(it.path), del: !!(c[it.path] || {}).del, from: [] };
        var newer = String(it.at) > String(cur.at);
        if (it.del) { if (newer) { cur.del = true; cur.val = undefined; cur.at = it.at; } }
        else if (cur.del) { if (newer) { cur.val = it.data; cur.del = false; cur.at = it.at; } }      // a newer local delete stays deleted
        else if (cur.val === undefined) { cur.val = it.data; if (newer) cur.at = it.at; }
        else { cur.val = newer ? mergeVal(cur.val, it.data) : mergeVal(it.data, cur.val); if (newer) cur.at = it.at; }
        cur.from.push(pk.from && pk.from.name || "");
        plan[it.path] = cur;
      });
      Object.keys(pk.done || {}).forEach(function (k) { if (pk.done[k]) done[k] = 1; });
    });
    var changes = Object.keys(plan).filter(function (path) {
      var before = readPath(path), p = plan[path];
      return p.del ? before !== undefined : JSON.stringify(before) !== JSON.stringify(p.val);
    });
    var ge = SR("ge") || {}, newDone = Object.keys(done).filter(function (k) { return !ge[k]; });
    return { plan: plan, changes: changes, newDone: newDone };
  }
  function applyMerge(res) {
    var B = SR("B"); if (!B || !B.db) return Promise.reject();
    var jobs = res.changes.map(function (path) {
      var p = res.plan[path];
      importAt = p.at;                       // keep the original edit time, so later sends stay correct
      var d = B.db.doc(path), w = p.del ? d["delete"]() : d.set(path === "config/staff" ? { list: (p.val && p.val.list) || [], at: p.at } : p.val);
      importAt = null;
      writeMemory(path, p.del ? null : p.val);
      return w;
    });
    var ge = SR("ge"); res.newDone.forEach(function (k) { ge[k] = 1; });
    try { SR("Xr")(); } catch (e) {}
    return Promise.all(jobs).then(function () { try { SR("xt")(); } catch (e) {} });
  }
  var LABEL = function (path) {
    var p = path.split("/"), k = p.slice(1).join("/");
    if (path === "config/staff") return "قائمة المنسوبين";
    if (path === "config/school") return "بيانات المدرسة";
    if (p[0] === "committees") { var cm = (SR("B") || {}).committees || {}, F = SR("Ft") || {}; return "لجنة: " + ((cm[k] && cm[k].name) || (F[k] && F[k].name) || k); }
    if (p[0] === "pages") return "صفحة سجل معدّلة";
    if (p[0] === "assign") return "إسناد";
    if (p[0] === "reports") return "تقرير";
    if (/^att_/.test(k)) { var ym = k.slice(4).split("_"); return "الغياب والتأخر · " + (["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"][+ym[1] - 1] || ym[1]) + " " + ym[0]; }
    return { students: "قائمة الطلاب", grades: "الدرجات", minutes: "محاضر الاجتماعات", duty: "جدول المناوبة", tt: "الجدول المدرسي", timetable: "الجدول المدرسي", evidence: "الشواهد", behavior: "السلوك", tasks: "التكليفات", visits: "الزيارات الصفية", board: "الإعلانات", lessons: "تحضير الدروس", hw: "الواجبات", points: "نقاط السلوك" }[k] || "بيانات: " + k;
  };
  function importWork() {
    var m = modal('<h2>📥 استيراد عمل الزملاء ودمجه</h2><p class="srx-sub">اختر ملفات «عمل …» التي أرسلها المنسوبون (يمكن اختيار عدة ملفات معًا). تُدمج في بيانات هذا الجهاز: في كل سجل يُعتمد التعديل الأحدث، وتُجمع القوائم دون حذف شيء. وتُحفظ نسخة من بيانات الجهاز قبل الدمج للتراجع عند الحاجة.</p>' +
      '<label class="srx-file"><b>ملفات العمل</b><input type="file" accept=".json,application/json" multiple id="srxWorkFiles"><small id="srxWorkInfo"></small></label>' +
      '<div class="srx-sum" id="srxWorkPlan" hidden></div>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxWorkGo" disabled>دمج</button><button class="srx-btn" data-close>إغلاق</button></div>');
    var res = null, packs = [];
    m.el.querySelector("#srxWorkFiles").onchange = function (e) {
      var files = Array.prototype.slice.call(e.target.files || []);
      var info = m.el.querySelector("#srxWorkInfo"), planBox = m.el.querySelector("#srxWorkPlan"), go = m.el.querySelector("#srxWorkGo");
      res = null; go.disabled = true; planBox.hidden = true; info.textContent = "جارٍ القراءة…";
      Promise.all(files.map(function (f) { return f.text().then(function (t) { try { return JSON.parse(t); } catch (x) { return null; } }); })).then(function (list) {
        packs = list.filter(function (p) { return p && p.app === "school-records" && p.kind === "sr-work"; });
        var bad = list.length - packs.length;
        info.textContent = packs.map(function (p) { return "✓ " + (p.from && p.from.name || "منسوب") + (ROLE_AR[p.from && p.from.role] ? " (" + ROLE_AR[p.from.role] + ")" : "") + " · " + AR((p.items || []).length) + " سجلًا"; }).join("   ") +
          (bad ? "   ⚠️ " + AR(bad) + " ملف ليس ملف عمل من هذا الموقع" : "");
        if (!packs.length) return;
        res = planMerge(packs);
        var groups = {}; res.changes.forEach(function (p) { var l = LABEL(p); groups[l] = (groups[l] || 0) + 1; });
        var lines = Object.keys(groups).map(function (l) { return "• " + esc(l) + (groups[l] > 1 ? " (" + AR(groups[l]) + ")" : ""); });
        if (res.newDone.length) lines.push("• صفحات منجزة جديدة (" + AR(res.newDone.length) + ")");
        planBox.innerHTML = lines.length ? "<b>سيتغيّر على هذا الجهاز:</b><br>" + lines.join("<br>") : "<b>لا جديد:</b> كل ما في الملفات موجود على هذا الجهاز.";
        planBox.hidden = false; go.disabled = !lines.length;
      });
    };
    m.el.querySelector("#srxWorkGo").onclick = function () {
      if (!res) return;
      var go = this; go.disabled = true; go.textContent = "جارٍ الدمج…";
      snapshotNow(res).then(function () { return applyMerge(res); }).then(function () {
        setOpt("lastmerge", new Date().toISOString());
        toast("✓ دُمج عمل " + AR(packs.length) + (packs.length > 2 ? " منسوبين" : packs.length === 2 ? " منسوبَين" : " منسوب"));
        m.close(); renderTeam();
      }).catch(function () { go.textContent = "دمج"; go.disabled = false; toast("تعذّر الدمج؛ لم يتغيّر شيء على هذا الجهاز"); });
    };
  }
  function undoMerge() {
    idb("get", SNAP_KEY).then(function (s) {
      if (!s) { toast("لا توجد نسخة محفوظة قبل آخر دمج."); return; }
      if (!window.confirm("استرجاع بيانات هذا الجهاز كما كانت قبل آخر دمج؟")) return;
      var snap = JSON.parse(s), $m = SR("$m"), st = document.createElement("span"), B = SR("B");
      var file = new File([JSON.stringify(Object.assign({}, snap, { chg: undefined, added: undefined }))], "snap.json");
      var drop = (snap.added || []).map(function (path) { writeMemory(path, null); return B.db.doc(path)["delete"](); });   // remove what the merge added
      return Promise.all(drop).then(function () { return $m(file, st); }).then(function () {
        saveChg(snap.chg || {}); return idb("del", SNAP_KEY);
      }).then(function () { setOpt("lastmerge", ""); toast("✓ استُرجعت البيانات كما كانت قبل الدمج"); try { SR("xt")(); } catch (e) {} renderTeam(); });
    }).catch(function () { toast("تعذّر التراجع"); });
  }
  function fmtWhen(iso) { if (!iso) return ""; try { var O = SR("O"); return O(iso.slice(0, 10)); } catch (e) { return iso.slice(0, 10); } }
  function renderTeam() {
    var box = document.getElementById("srxTeam"); if (!box) return;
    var n = Object.keys(loadChg()).length, last = opt("lastsend", ""), lm = opt("lastmerge", "");
    box.querySelector("#srxTeamStat").textContent = "السجلات المعدّلة على هذا الجهاز: " + AR(n) + (last ? " · آخر إرسال " + fmtWhen(last) : " · لم يُرسَل العمل بعد");
    var u = box.querySelector("#srxUndoMerge"); if (u) u.hidden = !lm;
  }
  function teamCard() {
    return '<section class="card" id="srxTeam"><h2>👥 العمل الجماعي بين المنسوبين</h2>' +
      '<p class="status">يعمل كل منسوب على جهازه، ثم يرسل عمله إلى قائد المدرسة (أو من يجمع العمل) عبر حساب Microsoft Teams أو OneDrive الرسمي للمدرسة. يُرسَل ما عدّلتَه أنت فقط مع وقت كل تعديل، فلا تطغى نسخة قديمة على عمل زميل أحدث.</p>' +
      '<p class="status" id="srxTeamStat"></p>' +
      '<div class="row-actions"><button class="btn primary" type="button" id="srxSendWork">📤 أرسل عملي</button>' +
      '<button class="btn" type="button" id="srxImportWork">📥 استيراد عمل الزملاء ودمجه</button>' +
      '<button class="btn" type="button" id="srxUndoMerge" hidden>↩ تراجع عن آخر دمج</button></div>' +
      '<p class="status" style="font-size:13px">تنبيه: الحذف من داخل القوائم (مثل حذف طالب من قائمة) لا ينتقل بالدمج؛ احذفه من جهاز من يجمع العمل.</p></section>';
  }


  /* ---------- 12) Install as an app ---------- */
  var installEvt = null, SETUP_URL = "https://github.com/victorysaudi0-svg/school-sejelat/releases/latest";
  addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installEvt = e; });
  addEventListener("appinstalled", function () { installEvt = null; toast("✓ ثُبّت البرنامج، وتجده بين برامج جهازك"); var c = document.querySelector('[data-srx="install"]'); if (c) c.remove(); });
  function isInstalled() {
    return window.__srDesktop || (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
  }
  function platform() {
    var u = navigator.userAgent;
    if (/iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1)) return "ios";
    if (/Android/.test(u)) return "android";
    if (/Macintosh/.test(u)) return /Chrome|Edg\//.test(u) ? "chromium" : "mac";
    return "chromium";
  }
  var STEPS = {
    ios: ["افتح الموقع في Safari.", "اضغط زر المشاركة ⬆️ أسفل الشاشة.", "اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة»."],
    android: ["افتح الموقع في Chrome.", "اضغط القائمة ⋮ أعلى الشاشة.", "اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»."],
    mac: ["من شريط القوائم في Safari افتح «ملف».", "اختر «إضافة إلى Dock» ثم «إضافة».", "يظهر البرنامج في الـDock وفي مجلد التطبيقات."],
    chromium: ["في Edge أو Chrome اضغط أيقونة التثبيت ⊕ في آخر شريط العنوان.", "أو من القائمة ⋯ اختر «التطبيقات» ثم «تثبيت هذا الموقع كتطبيق».", "يظهر البرنامج في قائمة ابدأ وعلى سطح المكتب."]
  };
  function openInstall() {
    if (installEvt) {
      var ev = installEvt; installEvt = null;
      ev.prompt(); (ev.userChoice || Promise.resolve({})).then(function (r) { if (r.outcome !== "accepted") installEvt = ev; });
      return;
    }
    var pf = platform(), desk = pf === "chromium" || pf === "mac";
    var m = modal('<h2>💻 تثبيت البرنامج على جهازك</h2><p class="srx-sub">بعد التثبيت يفتح البرنامج من أيقونة على جهازك في نافذة مستقلة، ويعمل دون إنترنت، ويتحدّث وحده. بياناتك تبقى كما هي.</p>' +
      '<ol class="srx-steps">' + STEPS[pf].map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ol>" +
      (desk ? '<p class="srx-sub">إن طلبت تقنية المدرسة ملف تثبيت (setup) لويندوز أو ماك، فهو متاح للتنزيل. البيانات في البرنامج المثبَّت بالملف منفصلة عن بيانات المتصفح، فانقلها بالنسخة الاحتياطية.</p>' : "") +
      '<div class="srx-row">' + (desk ? '<a class="srx-btn" href="' + SETUP_URL + '" target="_blank" rel="noopener">⬇ ملف التثبيت (setup)</a>' : "") + '<button class="srx-btn pri" data-close>تم</button></div>');
    return m;
  }


  /* ---------- 13) Trial and subscription (no server) ----------
     30-day trial from first use on this device, then the school enters an activation code.
     A code is "SR1.<payload>.<signature>": payload "v1|school|expiry|plan|issued", signed (ECDSA P-256)
     with a private key only the owner holds; the site checks it with the public key below, offline.
     A code works on every device of the school named in it. Without a valid code the site is read-only:
     records stay visible and the backup can still be downloaded. */
  var LIC_PUB = {"key_ops":["verify"],"ext":true,"kty":"EC","x":"96ALPdgBt4q9jziB600rEcOdBzeQ4ubjJivGDFd7gPM","y":"FPBDunYZk7xqo2GyYB231KK2Ld2-WY3T-Icienb2lks","crv":"P-256"}, TRIAL_DAYS = 30, DAY = 864e5;
  var licState = { mode: "trial", days: TRIAL_DAYS }, licInfo = null;
  function licGet(k) { try { return localStorage.getItem("sr-x-lic-" + k) || ""; } catch (e) { return ""; } }
  function licSet(k, v) { try { localStorage.setItem("sr-x-lic-" + k, v); } catch (e) {} idb("put", "lic-" + k, v).catch(function () {}); }
  function normName(s) {
    return String(s || "").replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي")
      .replace(/[^ء-يa-z0-9]/gi, "").toLowerCase();
  }
  function ub64(t) { t = t.replace(/-/g, "+").replace(/_/g, "/"); while (t.length % 4) t += "="; var b = atob(t), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function verifyCode(code) {
    var m = /^SR1\.([\w-]+)\.([\w-]+)$/.exec(String(code || "").replace(/\s+/g, ""));
    if (!m || !window.crypto || !crypto.subtle) return Promise.resolve(null);
    var data, sig; try { data = ub64(m[1]); sig = ub64(m[2]); } catch (e) { return Promise.resolve(null); }
    return crypto.subtle.importKey("jwk", LIC_PUB, { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"])
      .then(function (k) { return crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, k, sig, data); })
      .then(function (ok) {
        if (!ok) return null;
        var f = new TextDecoder().decode(data).split("|");
        return f[0] === "v1" ? { school: f[1], exp: f[2], plan: f[3], issued: f[4], code: m[0] } : null;
      }).catch(function () { return null; });
  }
  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function schoolName() { var B = SR("B"); return (B && B.settings && B.settings.school) || ""; }
  /* Never let the clock go backwards: remember the latest date seen. */
  function nowDay() {
    var t = todayISO(), seen = licGet("seen");
    if (seen && seen > t) t = seen; else licSet("seen", t);
    return t;
  }
  function licCompute() {
    var now = nowDay(), first = licGet("first");
    if (!first) { first = now; licSet("first", first); }
    if (licInfo) {
      var same = normName(licInfo.school) === normName(schoolName());
      if (same && licInfo.exp >= now) { licState = { mode: "active", info: licInfo, days: Math.round((Date.parse(licInfo.exp) - Date.parse(now)) / DAY) }; return; }
      licState = { mode: "locked", why: same ? "expired" : "school", info: licInfo }; return;
    }
    var left = TRIAL_DAYS - Math.floor((Date.parse(now) - Date.parse(first)) / DAY);
    licState = left > 0 ? { mode: "trial", days: left } : { mode: "locked", why: "trial" };
  }
  function locked() { return licState.mode === "locked"; }
  function licLoad() {
    /* The trial start is the earliest date kept in either store, so clearing one does not restart it. */
    return Promise.all(["first", "seen", "code"].map(function (k) { return idb("get", "lic-" + k).catch(function () { return ""; }); })).then(function (v) {
      if (v[0] && (!licGet("first") || v[0] < licGet("first"))) licSet("first", v[0]);
      if (v[1] && v[1] > licGet("seen")) licSet("seen", v[1]);
      if (v[2] && !licGet("code")) licSet("code", v[2]);
      return licGet("code") ? verifyCode(licGet("code")) : null;
    }).then(function (info) { licInfo = info; licCompute(); licPaint(); });
  }
  function ownerWa() { var a = document.getElementById("waLink"), m = a && /wa\.me\/(\d{9,})/.exec(a.href); return m ? m[1] : ""; }
  function fmtDay(iso) { try { return SR("O")(iso); } catch (e) { return iso; } }
  function licText() {
    var st = licState;
    if (st.mode === "active") return "الاشتراك مفعّل لمدرسة «" + st.info.school + "» حتى " + fmtDay(st.info.exp) + (st.days <= 14 ? " · بقي " + AR(st.days) + " يومًا" : "");
    if (st.mode === "trial") return "الفترة التجريبية المجانية: بقي " + AR(st.days) + (st.days === 1 ? " يوم" : st.days === 2 ? " يومان" : st.days <= 10 ? " أيام" : " يومًا");
    if (st.why === "school") return "رمز الاشتراك لمدرسة «" + st.info.school + "»، واسم المدرسة في «بيانات المدرسة» مختلف. البرنامج للاطلاع فقط.";
    if (st.why === "expired") return "انتهى الاشتراك في " + fmtDay(st.info.exp) + ". البرنامج للاطلاع فقط حتى التجديد.";
    return "انتهت الفترة التجريبية. البرنامج للاطلاع فقط حتى تفعيل الاشتراك.";
  }
  function licPaint() {
    document.body.classList.toggle("srx-locked", locked());
    var bar = document.getElementById("srxLicBar"), show = locked() || licState.mode === "trial" || licState.days <= 14;
    if (!show) { if (bar) bar.remove(); }
    else {
      if (!bar) { bar = document.createElement("div"); bar.id = "srxLicBar"; bar.setAttribute("role", "status"); document.body.insertBefore(bar, document.body.firstChild); }
      bar.className = "srx-licbar" + (locked() ? " is-locked" : "");
      bar.innerHTML = "<span>" + esc(licText()) + '</span><button type="button" data-srx="lic">' + (licState.mode === "active" ? "تجديد" : "تفعيل الاشتراك") + "</button>";
    }
    var st = document.getElementById("srxLicStat"); if (st) st.textContent = licText();
  }
  function openLicense() {
    var sn = schoolName(), wa = ownerWa();
    var msg = "السلام عليكم، أرغب في الاشتراك في برنامج «السجلات المدرسية» لفصل دراسي.\nاسم المدرسة: " + (sn || "……") + "\nالمدينة: ……";
    var m = modal('<h2>🔑 الاشتراك والتفعيل</h2><p class="srx-sub" id="srxLicMsg">' + esc(licText()) + "</p>" +
      '<p class="srx-sub">الاشتراك لكل مدرسة لا لكل جهاز: رمز واحد يُفعِّل البرنامج على أجهزة القائد والوكيل والمعلمين جميعًا. يرتبط الرمز باسم المدرسة' +
      (sn ? " «<b>" + esc(sn) + "</b>»" : "") + ' كما هو في «بيانات المدرسة».</p>' +
      (sn ? "" : '<p class="srx-sub" style="color:#a3402e">اكتب اسم مدرستك أولًا في «بيانات المدرسة»، ثم اطلب الرمز.</p>') +
      '<label class="srx-file"><b>رمز التفعيل</b><input type="text" id="srxLicCode" dir="ltr" autocomplete="off" spellcheck="false" placeholder="SR1.…"><small id="srxLicErr"></small></label>' +
      '<div class="srx-row"><button class="srx-btn pri" id="srxLicGo">تفعيل</button>' +
      '<a class="srx-btn" target="_blank" rel="noopener" href="https://wa.me/' + wa + "?text=" + encodeURIComponent(msg) + '">💬 طلب رمز عبر واتساب</a>' +
      '<button class="srx-btn" data-close>إغلاق</button></div>');
    m.el.querySelector("#srxLicGo").onclick = function () {
      var code = m.el.querySelector("#srxLicCode").value, err = m.el.querySelector("#srxLicErr");
      err.textContent = "جارٍ التحقق…";
      verifyCode(code).then(function (info) {
        if (!info) { err.textContent = "⚠️ الرمز غير صحيح. انسخه كاملًا كما وصلك."; return; }
        if (normName(info.school) !== normName(schoolName())) { err.textContent = "⚠️ هذا الرمز لمدرسة «" + info.school + "». اكتب اسم المدرسة نفسه في «بيانات المدرسة» ثم أعد المحاولة."; return; }
        if (info.exp < nowDay()) { err.textContent = "⚠️ انتهت صلاحية هذا الرمز في " + fmtDay(info.exp) + "."; return; }
        licSet("code", info.code); licInfo = info; licCompute(); licPaint();
        m.el.querySelector("#srxLicMsg").textContent = licText(); err.textContent = "✓ فُعّل الاشتراك، شكرًا لك";
        toast("✓ فُعّل الاشتراك حتى " + fmtDay(info.exp));
      });
    };
    return m;
  }
  /* Read-only mode: navigation, reading and downloading the backup stay allowed; editing, printing and exports do not. */
  function licAllowed(el) {
    if (el.closest(".srx-ov, #srxLicBar")) return true;
    if (el.closest("a[href]") && !el.closest("a[download], a[data-srx]")) return true;
    if (el.closest('[data-srx="lic"], [data-srx="install"], [data-srx="update"]')) return true;
    if (el.closest("#srxFav, #srxTab, .srx-ws, .srx-bento, .srx-task")) return true;
    if (el.closest("nav, [role=tablist], .tabs, .tabs2, .srx-speakers")) return true;
    if (el.closest('input[type="search"]')) return true;
    var b = el.closest("button"); if (b && /إعدادات القراءة|التنبيهات|القائمة|إغلاق|السابق|التالي|نزّل نسخة|تنزيل نسخة|تنزيل النسخة/.test((b.getAttribute("aria-label") || "") + b.textContent)) return true;
    return false;
  }
  var lastNag = 0;
  function nag() { var t = Date.now(); if (t - lastNag > 4000) { lastNag = t; toast("البرنامج للاطلاع فقط — فعّل الاشتراك للتعديل والطباعة"); } }
  function guard(e) {
    if (!locked()) return;
    var el = e.target && e.target.closest ? e.target : null; if (!el) return;
    if (e.type === "click") {
      if (licAllowed(el)) return;
      if (!el.closest("button, input, select, textarea, label, [contenteditable], [role=button], [onclick], .att, td, a")) return;
    } else if (el.closest('.srx-ov, input[type="search"]')) return;
    e.preventDefault(); e.stopImmediatePropagation(); nag();
  }
  ["click", "beforeinput", "paste", "drop", "change"].forEach(function (t) { document.addEventListener(t, guard, true); });
  addEventListener("keydown", function (e) { if (locked() && (e.ctrlKey || e.metaKey) && /^p$/i.test(e.key)) { e.preventDefault(); nag(); } }, true);
  setInterval(function () { var was = licState.mode; licCompute(); if (licState.mode !== was) licPaint(); }, 60000);
  licLoad();


  /* ---------- 14) Desktop app: check for a newer version (only when asked) ---------- */
  function openUpdate() {
    var A = window.__srApp; if (!A) return;
    var m = modal('<h2>🔄 تحديث البرنامج</h2><p class="srx-sub" id="srxUpdMsg">جارٍ التحقق من وجود إصدار أحدث…</p><div class="srx-row" id="srxUpdRow"><button class="srx-btn" data-close>إغلاق</button></div>');
    A.checkUpdate().then(function (r) {
      var msg = m.el.querySelector("#srxUpdMsg"), row = m.el.querySelector("#srxUpdRow");
      if (!r || !r.ok) {
        msg.textContent = "تعذّر التحقق من وجود تحديث. تأكد من اتصال الجهاز بالإنترنت، أو افتح صفحة التنزيل مباشرة." + (r ? " (إصدارك الحالي " + r.current + ")" : "");
      } else if (r.available) {
        msg.innerHTML = "يوجد إصدار جديد <b>" + esc(r.latest) + "</b>، وإصدارك الحالي " + esc(r.current) + ".<br>نزّل ملف التثبيت الجديد وثبّته فوق القديم، وتبقى بياناتك كما هي. يُستحسن تنزيل نسخة احتياطية قبل التحديث.";
      } else { msg.textContent = "لديك أحدث إصدار (" + r.current + ")."; return; }
      row.insertAdjacentHTML("afterbegin", '<button class="srx-btn pri" id="srxUpdGo">' + (r && r.ok ? "⬇ تنزيل التحديث" : "فتح صفحة التنزيل") + "</button>");
      row.querySelector("#srxUpdGo").onclick = function () { A.openDownload(r.url); };
    });
  }


  /* ---------- 15) Workspace: favourites, recent pages, task tiles, task search, Ctrl K, phone tab bar ---------- */
  var FAV_KEY = "sr-x-fav", REC_KEY = "sr-x-recent";
  function jget(k) { try { return JSON.parse(localStorage.getItem(k) || "[]") || []; } catch (e) { return []; } }
  function jset(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function baseHash() { var m = /^#[\w-]+/.exec(location.hash || ""); return m ? m[0] : ""; }
  function pageTitle() {
    var t = document.title || "";
    if (/^#r-/.test(location.hash)) t = t.split(" · ").pop();   /* records: "page · record" → the record's name */
    else { var h = document.querySelector(".panel-page > header h1, .panel-page h1"); if (h && h.textContent.trim()) t = h.textContent; }
    return t.replace(/\s+/g, " ").trim().slice(0, 70);
  }
  var NOT_PAGES = /^#(find|tools|backup|mypin)$/;
  function trackRecent() {
    var h = baseHash(); if (!h || NOT_PAGES.test(h)) return;
    var t = pageTitle(); if (!t) return;
    var r = jget(REC_KEY).filter(function (x) { return x.h !== h; });
    r.unshift({ h: h, t: t, at: Date.now() }); jset(REC_KEY, r.slice(0, 8));
  }
  function isFav(h) { return jget(FAV_KEY).some(function (x) { return x.h === h; }); }
  function toggleFav() {
    var h = baseHash(); if (!h) return;
    var f = jget(FAV_KEY), on = isFav(h);
    f = on ? f.filter(function (x) { return x.h !== h; }) : [{ h: h, t: pageTitle() }].concat(f);
    jset(FAV_KEY, f.slice(0, 24)); paintFav(); toast(on ? "أُزيل من المفضلة" : "⭐ أُضيف إلى المفضلة في الصفحة الرئيسية");
  }
  function paintFav() {
    var b = document.getElementById("srxFav"); if (!b) return;
    var on = isFav(baseHash());
    b.textContent = on ? "★ في المفضلة" : "☆ أضف إلى المفضلة"; b.setAttribute("aria-pressed", on ? "true" : "false"); b.classList.toggle("on", on);
  }
  function favButton() {
    var h = baseHash(); if (!h || NOT_PAGES.test(h) || document.getElementById("srxFav")) return;
    var host = /^#r-/.test(h) ? document.querySelector(".paper .ph .tools") : document.querySelector(".panel-page > header");
    if (!host) return;
    host.insertAdjacentHTML("beforeend", '<button type="button" class="btn srx-favbtn" id="srxFav"></button>');
    paintFav();
  }
  function ago(t) {
    var m = Math.round((Date.now() - t) / 6e4);
    if (m < 1) return "الآن"; if (m < 60) return "قبل " + AR(m) + " د";
    var h = Math.round(m / 60); if (h < 24) return "قبل " + AR(h) + " س";
    var d = Math.round(h / 24); return d === 1 ? "أمس" : "قبل " + AR(d) + " أيام";
  }
  function wsList(items, empty, withTime) {
    if (!items.length) return '<p class="srx-ws-empty">' + empty + "</p>";
    return "<ul>" + items.slice(0, 6).map(function (x) {
      return '<li><a href="' + esc(x.h) + '"><span class="ic" aria-hidden="true">' + (/^#r-/.test(x.h) ? "📄" : "🧰") + "</span><span>" + esc(x.t) + "</span>" +
        (withTime ? "<small>" + ago(x.at) + "</small>" : "") + "</a></li>";
    }).join("") + "</ul>";
  }
  var TILES = [
    ["records", "📚", "السجلات والنماذج", "٥٦ سجلًا بترويسة مدرستك والتاريخ الهجري، تُعبَّأ وتُطبع وتُنزَّل Word وExcel وPDF.", "", "big"],
    ["#timetable", "🗓️", "الجداول المدرسية", "الحصص والانتظار والمناوبة", [["#cover", "الانتظار"], ["#duty", "المناوبة"]]],
    ["#attendance", "✅", "الحضور والغياب", "الغياب والتأخر وبطاقات الطلاب", [["#staffatt", "الموظفون"], ["#permits", "الاستئذان"]]],
    ["#committees", "👥", "اللجان والاجتماعات", "تشكيل اللجان ومحاضرها", [["#minutes", "المحاضر"], ["#letters", "القرارات"]]],
    ["#portfolio", "🏅", "الإنجاز والشواهد", "ملف الإنجاز ومكتبة الشواهد", [["#evidence", "الشواهد"], ["#visitfile", "الزيارة الإشرافية"]]],
    ["#students", "🎒", "الطلاب والفصول", "بيانات الطلاب وملف كل طالب", [["#stu360", "ملف الطالب"], ["#behavior", "السلوك"]]],
    ["#reports", "📊", "التقارير والمؤشرات", "تحليل التقارير ومؤشرات الأداء", [["#kpi", "المؤشرات"], ["#monthly", "التقرير الشهري"]]]
  ];
  function tile(t) {
    var head = '<span class="ic" aria-hidden="true">' + t[1] + "</span><b>" + t[2] + "</b><span class=\"d\">" + t[3] + "</span>";
    var main = t[0] === "records" ? '<button type="button" class="srx-tmain" data-srxgo="records">' + head + "</button>" : '<a class="srx-tmain" href="' + t[0] + '">' + head + "</a>";
    var subs = t[4] && t[4].length ? '<span class="srx-tsub">' + t[4].map(function (s) { return '<a href="' + s[0] + '">' + s[1] + "</a>"; }).join("") + "</span>" : "";
    return '<div class="srx-tile' + (t[5] ? " " + t[5] : "") + '">' + main + subs + "</div>";
  }
  function homeWorkspace() {
    if (location.hash && location.hash !== "#") return;
    var intro = document.querySelector("main#view > .wrap > .intro");
    if (!intro || document.getElementById("srxWs")) return;
    var fav = jget(FAV_KEY), rec = jget(REC_KEY);
    intro.insertAdjacentHTML("afterend",
      '<section class="srx-ws" id="srxWs" aria-label="مساحة عملي">' +
      '<div class="srx-wscol"><h2>⭐ المفضلة</h2>' + wsList(fav, "اضغط «☆ أضف إلى المفضلة» أعلى أي سجل أو أداة لتجده هنا دائمًا.") + "</div>" +
      '<div class="srx-wscol"><h2>🕘 أكمل من حيث توقفت</h2>' + wsList(rec, "ستظهر هنا آخر السجلات والأدوات التي فتحتها.", true) + "</div></section>" +
      '<section class="srx-bento" id="srxBento"><div class="srx-bhead"><h2>ماذا تريد أن تنجز اليوم؟</h2><a href="#tools">كل الخدمات ←</a></div>' +
      '<div class="srx-bgrid">' + TILES.map(tile).join("") + "</div></section>");
  }

  /* Task search: "أريد إعداد اجتماع" finds the meetings tools even when no page contains the whole phrase. */
  var TOOLS = [
    ["#minutes", "محاضر الاجتماعات", "اجتماع اجتماعات محضر محاضر جدول اعمال"], ["#cover", "جدول الانتظار وحصص الانتظار", "انتظار احتياط بديل حصه غياب معلم"],
    ["#duty", "جدول المناوبة والإشراف", "مناوبه اشراف فسحه"], ["#timetable", "الجدول المدرسي", "جدول حصص توزيع حصص نصاب"],
    ["#periods", "توقيت الحصص", "توقيت جرس وقت"], ["#certs", "شهادات الشكر والتقدير", "شكر تقدير شهاده تكريم"],
    ["#stucert", "شهادات تفوق الطلاب", "تفوق شهاده طالب طلاب"], ["#letters", "مولّد القرارات والخطابات", "قرار خطاب تكليف تعميم"],
    ["#attendance", "الحضور والغياب", "غياب حضور تاخر طلاب"], ["#staffatt", "حضور الموظفين وإجازاتهم", "غياب موظف موظفين اجازه معلمين"],
    ["#behavior", "المخالفات السلوكية", "سلوك مخالفه انضباط"], ["#points", "نقاط السلوك الإيجابي", "نقاط سلوك ايجابي تحفيز"],
    ["#exams", "لجان الاختبارات وأرقام الجلوس", "اختبار اختبارات لجان جلوس ارقام"], ["#examwork", "أعمال الاختبارات", "اختبار اختبارات اعمال ملاحظين"],
    ["#testgen", "مولّد الاختبارات وأوراق العمل", "اختبار اسئله ورقه عمل"], ["#grades", "سجل الدرجات", "درجات رصد درجه"],
    ["#messages", "التواصل مع أولياء الأمور", "ولي امر اولياء رساله تواصل واتساب"], ["#pmeet", "استدعاء ولي الأمر ولقاءاته", "استدعاء ولي امر لقاء"],
    ["#visitfile", "ملف الزيارة الإشرافية", "زياره مشرف اشرافيه"], ["#svisit", "الزيارات الإشرافية للمعلمين", "زياره صفيه معلم تقييم"],
    ["#portfolio", "ملف الإنجاز", "انجاز ملف شواهد"], ["#evidence", "مكتبة الشواهد", "شواهد شاهد صور"],
    ["#reports", "تحليل التقارير", "تقرير تقارير تحليل"], ["#kpi", "مؤشرات الأداء المدرسي", "مؤشر مؤشرات اداء"],
    ["#monthly", "التقرير الشهري التلقائي", "تقرير شهري"], ["#students", "الطلاب والفصول", "طلاب فصول استيراد نور"],
    ["#backup", "النسخة الاحتياطية", "نسخه احتياطيه حفظ استرجاع نقل انقل جهاز اخر جديد بيانات"], ["#committees", "اللجان والفرق", "لجنه لجان فريق تشكيل"],
    ["#weekprep", "تحضير الدروس", "تحضير درس دروس"], ["#radio", "مولّد الإذاعة المدرسية", "اذاعه"], ["#morning", "صباح المدير", "صباح يوم ملخص"],
    ["#calendar", "تقويم المهام المدرسية", "تقويم مهام خطه"], ["#newsletter", "النشرة الأسبوعية", "نشره"], ["#safety", "الأمن والسلامة المدرسية", "امن سلامه اخلاء"],
    ["#budget", "الميزانية التشغيلية", "ميزانيه صندوق مصروفات"], ["#permits", "سجل الاستئذان والزوار", "استئذان زوار"],
    ["#tasks", "التكليفات والمتابعة", "تكليف تكليفات مهام متابعه"], ["#help", "ابدأ هنا والأسئلة الشائعة", "مساعده شرح طريقه"],
    ["#school-info", "بيانات المدرسة", "بيانات مدرسه شعار مدير"], ["#plan", "متابعة الخطة التشغيلية", "خطه تشغيليه"],
    ["#remedial", "الخطط العلاجية", "علاجيه ضعف متعثر"], ["#risk", "الإنذار المبكر للطلاب المتعثرين", "متعثر انذار ضعف"],
    ["#counsel", "سجل الموجه الطلابي", "موجه مرشد توجيه ارشاد"], ["#yearend", "إغلاق العام الدراسي", "نهايه عام اغلاق"]
  ];
  var STOP = " اريد ابي ابغى ابغا ودي كيف ممكن احتاج لو سمحت انشاء انشئ اعداد اعد اسوي سوي عمل اعمل طباعه اطبع طبع تجهيز جهز كتابه اكتب اضافه اضف ابحث ابحث عن وين اين ملف نموذج صفحه جديد جديده في من على الى عن مع او و ";
  function stem(w) {
    w = w.replace(/[ً-ٰٟـ]/g, "").replace(/[أإآٱ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
    w = w.replace(/^(وال|بال|كال|فال|لل|ال)/, "");
    if (w.length > 4) w = w.replace(/(ي|ك|نا)$/, "");   /* بياناتي → بيانات */
    if (w.length > 4) w = w.replace(/(ات|ين|ون|يه|ها)$/, "");
    return w;
  }
  function taskMatches(q) {
    var words = String(q || "").split(/[\s،,.؟?!«»"]+/).map(function (w) { return w.replace(/[ً-ٟـ]/g, ""); })
      .filter(function (w) { return w && STOP.indexOf(" " + stem(w) + " ") < 0 && STOP.indexOf(" " + w + " ") < 0; }).map(stem).filter(function (w) { return w.length >= 3; });
    if (!words.length) return [];
    var scored = TOOLS.map(function (t) {
      var hay = (t[1] + " " + t[2]).split(/\s+/).map(stem), s = 0;
      words.forEach(function (w) { if (hay.some(function (h) { return h === w || (w.length >= 4 && (h.indexOf(w) === 0 || w.indexOf(h) === 0) && h.length >= 3); })) s++; });
      return [s, t];
    }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; });
    var best = scored.length ? scored[0][0] : 0;   /* when one service matches more words, show only the best matches */
    return scored.filter(function (x) { return best === 1 || x[0] === best; }).slice(0, 6).map(function (x) { return x[1]; });
  }
  function findSuggest() {
    if (!/^#find/.test(location.hash)) return;
    var v = document.querySelector("main#view > .wrap") || document.querySelector("main#view"), q = (document.getElementById("q") || {}).value || "";
    if (!v) return;
    var box = document.getElementById("srxTask");
    if (box && box.getAttribute("data-q") === q) return;
    if (box) box.remove();
    var m = taskMatches(q); if (!m.length) return;
    v.insertAdjacentHTML("afterbegin", '<section class="srx-task" id="srxTask" data-q="' + esc(q) + '"><h2>🎯 خدمات تناسب ما تبحث عنه</h2><div>' +
      m.map(function (t) { return '<a href="' + t[0] + '">' + esc(t[1]) + "</a>"; }).join("") + "</div></section>");
  }

  /* Phone tab bar: home, services, favourites, search. */
  function tabBar() {
    if (document.getElementById("srxTab")) return paintTab();
    document.body.insertAdjacentHTML("beforeend", '<nav class="srx-tab" id="srxTab" aria-label="التنقل السريع">' +
      '<a href="#" data-t="home"><span aria-hidden="true">🏠</span>الرئيسية</a><a href="#tools" data-t="tools"><span aria-hidden="true">🧰</span>الخدمات</a>' +
      '<button type="button" data-t="fav"><span aria-hidden="true">⭐</span>المفضلة</button><button type="button" data-t="find"><span aria-hidden="true">🔍</span>بحث</button></nav>');
    paintTab();
  }
  function paintTab() {
    var h = location.hash || "#", cur = h === "#" ? "home" : h === "#tools" ? "tools" : /^#find/.test(h) ? "find" : "";
    [].forEach.call(document.querySelectorAll("#srxTab [data-t]"), function (a) { a.classList.toggle("on", a.getAttribute("data-t") === cur); if (a.getAttribute("data-t") === cur) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  }
  function focusSearch() { var q = document.getElementById("q"); if (!q) return; scrollTo({ top: 0, behavior: "smooth" }); setTimeout(function () { q.focus(); q.select && q.select(); }, 250); }
  function openFavs() {
    var f = jget(FAV_KEY);
    modal('<h2>⭐ المفضلة</h2>' + (f.length ? '<ul class="srx-favlist">' + f.map(function (x) { return '<li><a href="' + esc(x.h) + '" data-close>' + (/^#r-/.test(x.h) ? "📄 " : "🧰 ") + esc(x.t) + "</a></li>"; }).join("") + "</ul>"
      : '<p class="srx-sub">لا يوجد شيء في المفضلة بعد. اضغط «☆ أضف إلى المفضلة» أعلى أي سجل أو أداة.</p>') + '<div class="srx-row"><button class="srx-btn" data-close>إغلاق</button></div>');
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("#srxFav")) { toggleFav(); return; }
    var t = e.target.closest("#srxTab [data-t]");
    if (t && t.getAttribute("data-t") === "fav") { openFavs(); return; }
    if (t && t.getAttribute("data-t") === "find") { focusSearch(); return; }
    if (e.target.closest('[data-srxgo="records"]')) {
      var f = document.querySelector("section.finder"); if (f) { f.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(function () { var i = document.getElementById("fq"); if (i) i.focus({ preventScroll: true }); }, 400); }
    }
  });
  addEventListener("keydown", function (e) {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && /^k$/i.test(e.key)) { e.preventDefault(); focusSearch(); }
  });
  function searchHint() {
    var q = document.getElementById("q"); if (!q || q.getAttribute("data-srxk")) return;
    q.setAttribute("data-srxk", "1");
    q.placeholder = "ابحث عن سجل أو أداة، أو اكتب ما تريد إنجازه… (" + (/Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K") + ")";
  }
  var recTimer;
  addEventListener("hashchange", function () { clearTimeout(recTimer); recTimer = setTimeout(trackRecent, 900); });
  setTimeout(trackRecent, 1500);
  function workspaceInject() { try { searchHint(); homeWorkspace(); favButton(); findSuggest(); tabBar(); } catch (e) {} }

  /* ---------- injection into the app's pages ---------- */
  var ICON = { update: "🔄", lic: "🔑", install: "💻", tree: "🌳", merge: "🔀", qr: "▦", voice: "🎤", cards: "🪪" };
  function toolCard(id, color, title, desc, extra) {
    return '<a class="tcard2" href="#tools" data-srx="' + id + '" style="--c:#0E5C55;--tc:' + color + '"><span class="ti" style="font-size:24px">' + ICON[id] +
      '</span><span class="tx"><b>' + title + "</b><span>" + desc + "</span>" + (extra || "") + "</span></a>";
  }
  function inject() {
    try { attDecorate(); homeCalm(); morningGreet(); } catch (e) {}
    workspaceInject();
    if (/^#weekprep/.test(location.hash)) { clearTimeout(prepTimer); prepTimer = setTimeout(prepHints, 200); }
    var first = document.querySelector(".panel-page .tsec");
    if (first && /^#tools$/.test(location.hash) && !document.getElementById("srxTools")) {
      var qrOn = opt("qr", "1") === "1", vOn = opt("voice", "1") === "1";
      first.insertAdjacentHTML("beforebegin", '<section class="tsec" id="srxTools" style="--c:#0E5C55"><h2 class="tsh"><span class="tse">✨</span>أدوات جديدة</h2><div class="tgrid2">' +
        '<a class="tcard2" href="#backup" style="--c:#0E5C55;--tc:#2f7a8c"><span class="ti" style="font-size:24px">👥</span><span class="tx"><b>العمل الجماعي بين المنسوبين</b><span>كل منسوب يرسل عمله، ويدمجه قائد المدرسة على جهازه، دون خادم ودون أن يطغى قديم على جديد.</span></span></a>' +
        (window.__srApp ? toolCard("update", "#2f7a8c", "تحديث البرنامج", "تحقّق من وجود إصدار أحدث. لا يتصل البرنامج بالإنترنت إلا عند ضغطك هنا.") : "") +
        toolCard("lic", "#a0712b", "الاشتراك والتفعيل", "تجربة مجانية ٣٠ يومًا، ثم اشتراك لكل مدرسة برمز واحد لكل أجهزتها.", '<span class="srx-sw" id="srxLicStat"></span>') +
        (isInstalled() ? "" : toolCard("install", "#0e5c55", "تثبيت البرنامج على الجهاز", "أيقونة على جهازك تفتح السجلات في نافذة مستقلة وتعمل دون إنترنت.")) +
        toolCard("cards", "#0e5c55", "بطاقات الطلاب وماسح التأخر", "اطبع بطاقة برمز لكل طالب، وامسح بطاقات المتأخرين بكاميرا الجوال فيُسجَّلون فورًا.") +
        toolCard("tree", "#2e9e5b", "شجرة الإنجاز", "صورة لإنجاز مدرستك: ورقة لكل سجل تخضرّ مع إنجازه، جاهزة للمشاركة.") +
        toolCard("merge", "#3d7eb9", "دمج نسختين احتياطيتين", "اجمع عمل أكثر من جهاز (القائد والوكيل مثلًا) في ملف واحد.") +
        toolCard("qr", "#15445a", "رمز QR في ملفات PDF", "رمز صغير أعلى كل صفحة في ملفات PDF للسجلات، يفتح السجل نفسه على الموقع عند مسحه بالجوال.", '<span class="srx-sw">' + (qrOn ? "● مفعّل — اضغط للإيقاف" : "○ متوقف — اضغط للتفعيل") + "</span>") +
        (Rec ? toolCard("voice", "#c1873a", "الكتابة بالصوت", "زر ميكروفون يظهر عند الكتابة في أي خانة، فيكتب ما تقوله بالعربية.", '<span class="srx-sw">' + (vOn ? "● مفعّل — اضغط للإيقاف" : "○ متوقف — اضغط للتفعيل") + "</span>") : "") + "</div></section>");
    }
    var tabs = document.querySelector(".panel-page .tabs2");
    if (tabs && /^#attendance$/.test(location.hash) && !document.getElementById("srxScanBtn")) {
      tabs.insertAdjacentHTML("beforebegin", '<div class="row-actions" style="margin-bottom:10px"><button type="button" class="btn primary" id="srxScanBtn">📷 مسح بطاقات المتأخرين</button><button type="button" class="btn" data-srx="cards">🪪 طباعة بطاقات الطلاب</button></div>');
    }
    var mhead = document.querySelector(".panel-page > header");
    if (TTS && mhead && /^#morning$/.test(location.hash) && !document.getElementById("srxListen")) {
      mhead.insertAdjacentHTML("beforeend", '<div class="row-actions srx-speakers"><button type="button" class="btn primary" id="srxListen">🔊 استمع إلى ملخص اليوم</button></div>');
    }
    var bhead = document.querySelector(".panel-page > header");
    if (bhead && /^#backup$/.test(location.hash) && !document.getElementById("srxTeam")) { bhead.insertAdjacentHTML("afterend", teamCard()); renderTeam(); }
    if (document.getElementById("srxLicStat") && !document.getElementById("srxLicStat").textContent) licPaint();
    if (!document.getElementById("srxLicBar") && (locked() || licState.mode === "trial")) licPaint();
    var rtools = document.querySelector(".paper .ph .tools");
    if (rtools && /^#r-/.test(location.hash) && !rtools.querySelector("#srxShare") && window.CompressionStream) {
      rtools.insertAdjacentHTML("beforeend", '<button class="btn" id="srxShare" type="button">🔗 مشاركة للاطلاع</button>');
    }
    var acts = document.querySelector(".panel-page .row-actions");
    if (acts && /^#visitfile$/.test(location.hash) && !acts.querySelector("#srxPres")) {
      acts.insertAdjacentHTML("afterbegin", '<button type="button" class="btn primary" id="srxPres">🖥️ عرض تقديمي للمشرف</button>');
    }
  }
  document.addEventListener("click", function (e) {
    var c = e.target.closest("[data-srx]");
    if (c) {
      e.preventDefault();
      var id = c.getAttribute("data-srx");
      if (id === "update") openUpdate();
      else if (id === "lic") openLicense();
      else if (id === "install") openInstall();
      else if (id === "cards") openCards();
      else if (id === "tree") openTree();
      else if (id === "merge") openMerge();
      else if (id === "qr" || id === "voice") {
        var on = opt(id, "1") === "1"; setOpt(id, on ? "0" : "1");
        c.querySelector(".srx-sw").textContent = on ? "○ متوقف — اضغط للتفعيل" : "● مفعّل — اضغط للإيقاف";
        if (id === "voice" && on) { var mc = document.getElementById("srxMic"); if (mc) mc.classList.remove("on"); }
        toast(id === "qr" ? (on ? "أُوقف رمز QR في ملفات PDF" : "فُعّل رمز QR في ملفات PDF") : (on ? "أُوقفت الكتابة بالصوت" : "فُعّلت الكتابة بالصوت"));
      }
      return;
    }
    if (e.target.closest("#srxPres")) openPresentation();
    if (e.target.closest("#srxScanBtn")) openScanner();
    if (e.target.closest("#srxShare")) openShare();
    if (e.target.closest("#srxListen")) speakMorning();
    if (e.target.closest("#srxSendWork")) sendWork();
    if (e.target.closest("#srxImportWork")) importWork();
    if (e.target.closest("#srxUndoMerge")) undoMerge();
  });
  new MutationObserver(inject).observe(document.body, { childList: true, subtree: true });
  addEventListener("hashchange", function () { setTimeout(inject, 50); setTimeout(inject, 400); setTimeout(inject, 1200); });
  setTimeout(inject, 400); setTimeout(inject, 1500);
  inject();
})();
